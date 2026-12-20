// Check the exact flashing dependency resolved from ESP Web Tools. No USB writes.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createRequire } = require('node:module');
const { buildSync } = require('esbuild');

const root = path.resolve(__dirname, '..');
const installerRequire = createRequire(require.resolve('esp-web-tools'));
const p4Path = installerRequire.resolve('esptool-js/lib/targets/esp32p4.js');
const compiled = buildSync({ entryPoints: [p4Path], bundle: true, platform: 'node', format: 'cjs', write: false });
const loaded = { exports: {} };
new Function('module', 'exports', 'require', compiled.outputFiles[0].text)(loaded, loaded.exports, require);
const { ESP32P4ROM } = loaded.exports;

async function checkP486Selection() {
  const { p486Firmware, readP486Revision } = await import('../docs/.vitepress/theme/p486-revision.mjs');
  for (const value of [0, 1, 100, 199]) assert.equal(p486Firmware(value), 'esp32-p4-86');
  for (const value of [301, 302, 399]) assert.equal(p486Firmware(value), 'esp32-p4-86-v3');
  for (const value of [null, -1, 200, 300, 400, '302']) assert.equal(p486Firmware(value), '');

  const events = [];
  const loader = {
    detectChip: async () => events.push('detect'),
    chip: { CHIP_NAME: 'ESP32-P4', getChipRevision: async () => 302 },
    after: async mode => events.push(mode),
    transport: { disconnect: async () => events.push('close') },
  };
  assert.equal(await readP486Revision(loader), 302);
  assert.deepEqual(events.splice(0), ['detect', 'hard_reset', 'close']);
  loader.chip.getChipRevision = async () => { throw new Error('USB error'); };
  await assert.rejects(readP486Revision(loader), /USB error/);
  assert.deepEqual(events.splice(0), ['detect', 'hard_reset', 'close']);
  loader.chip.CHIP_NAME = 'ESP32-S3';
  assert.equal(await readP486Revision(loader), null);
  assert.deepEqual(events, ['detect', 'hard_reset', 'close']);
}

async function checkFlashPower(revision, romPowered = false) {
  const chip = new ESP32P4ROM();
  chip.getChipRevision = async () => revision;
  chip.usesUsbOtg = async () => false;
  chip.disableWatchdogs = async () => {};
  const registers = new Map([
    [chip.EFUSE_RD_REPEAT_DATA1_REG, romPowered ? chip.EFUSE_DOWNLOAD_MODE_XPD_ON_MASK : 0],
    [chip.PMU_DATE_REG, 0x103],
  ]);
  const writes = [];
  await chip.postConnect({
    usesUsbOtg: async () => false,
    IS_STUB: false,
    secureDownloadMode: false,
    readReg: async address => registers.get(address) || 0,
    writeReg: async (address, value) => { writes.push([address, value]); registers.set(address, value); },
  });
  if (revision < 301) {
    assert.equal(writes.length, 0, 'Older P4 chips must not use the new flash power sequence');
  } else if (romPowered) {
    assert.deepEqual(writes, [[chip.PMU_DATE_REG, 0x100]], 'ECO7 must release ROM flash force-on without powering up twice');
  } else {
    assert(writes.some(([address, value]) => address === chip.LP_SYSTEM_REG_ANA_XPD_PAD_GROUP_REG && value === 1),
      `P4 revision ${revision}: postConnect must power on flash before attachment (esptool-js#268)`);
  }
}

async function checkPostFlashReset() {
  const { usbInstallerReset } = await import('../docs/.vitepress/usb-installer-reset.mjs');
  const flashPath = path.join(path.dirname(require.resolve('esp-web-tools')), 'flash.js');
  const source = fs.readFileSync(flashPath, 'utf8');
  const installer = usbInstallerReset();
  const flashSource = installer.transform(source, flashPath);
  assert.equal(installer.transform(source, flashPath + '?v=dev'), flashSource);
  const runFlash = new Function('Transport', 'ESPLoader', 'window', 'location', 'console', flashSource
    .replace(/^import .*;$/gm, '')
    .replace('export const flash', 'const sleep = async () => {}; const flash') + '\nreturn flash;');

  const v3 = 'guition-esp32-p4-jc1060p470-v3';
  for (const scenario of [
    { label: 'V3 manually booted over native USB', expected: 'watchdog' },
    { label: 'V3 booted into download mode by USB', straps: 0x8, expected: 'normal' },
    { label: 'V3 on a USB-to-UART adapter', nativeUsb: false, expected: 'normal' },
    { label: 'V2 manually booted over native USB', slug: 'guition-esp32-p4-jc1060p470-v2', expected: 'normal' },
    { label: 'V3 with a failed write', writeFails: true, expected: 'normal' },
  ]) {
    const calls = [];
    const chip = new ESP32P4ROM();
    chip.usesUsbJtagSerial = async () => scenario.nativeUsb !== false;
    chip.watchdogReset = async () => calls.push('watchdog');
    class Transport {
      async setRTS() { calls.push('RTS'); }
      async disconnect() { calls.push('disconnect'); }
    }
    class Loader {
      chip = chip;
      async main() {}
      async flashId() {}
      async readReg(address) {
        assert.equal(address, chip.GPIO_STRAP_REG);
        return scenario.straps ?? 0;
      }
      async writeFlash() {
        calls.push('write');
        if (scenario.writeFails) throw new Error('Write failed');
      }
      async after() { calls.push('normal'); }
    }
    const location = new URL('https://example.com/getting-started/install');
    const flash = runFlash(Transport, Loader, {}, location, { log() {} });
    const manifest = { builds: [{ chipFamily: 'ESP32-P4', parts: [] }] };
    const events = [];
    await flash(event => events.push(event), { getInfo: () => ({}) },
      `https://jtenniswood.github.io/espcontrol/firmware/${scenario.slug ?? v3}/manifest.json`, manifest, false);
    assert.deepEqual(calls, ['write', ...(scenario.expected === 'normal' ? ['RTS'] : []),
      scenario.expected, 'disconnect'], scenario.label);
    assert.equal(events.at(-1).state, scenario.writeFails ? 'error' : 'finished', scenario.label);
    if (!scenario.writeFails) {
      assert.equal(events.at(-1).restartedWithWatchdog, scenario.expected === 'watchdog', scenario.label);
    }
  }
  console.log('7-inch V3 post-flash reset checks passed.');

  const dialogPath = path.join(path.dirname(flashPath), 'install-dialog.js');
  const dialogSource = installer.transform(fs.readFileSync(dialogPath, 'utf8'), dialogPath + '?v=dev');
  const confirmInstall = dialogSource.match(/    async _confirmInstall\(\) \{([\s\S]+?)\n    \}/)[1];
  for (const { restartedWithWatchdog, improvWait, shouldReopen } of [
    { restartedWithWatchdog: true, improvWait: 0, shouldReopen: false },
    { restartedWithWatchdog: true, improvWait: 10, shouldReopen: true },
    { restartedWithWatchdog: false, improvWait: 0, shouldReopen: true },
  ]) {
    const calls = [];
    const wakeLockCalls = [];
    const state = { state: 'finished', restartedWithWatchdog };
    let reopen;
    const runConfirmInstall = new Function('flash', 'sleep', `return async function () {${confirmInstall}}`)(
      async onEvent => onEvent(state), () => new Promise(resolve => { reopen = resolve; }));
    const dialog = {
      _manifest: { new_install_improv_wait_time: improvWait },
      _wakeLock: {
        async acquire() { wakeLockCalls.push('acquire'); },
        async release() { wakeLockCalls.push('release'); },
      },
      port: {
        async close() { calls.push('close'); },
        async open() { calls.push('reopen'); },
      },
      async _initialize(justInstalled) { assert.equal(justInstalled, true); calls.push('initialize'); },
      requestUpdate() { calls.push('update'); },
    };
    await runConfirmInstall.call(dialog);
    assert.deepEqual(wakeLockCalls, ['acquire', 'release']);
    assert.equal(dialog._installState, state);
    assert.equal(Boolean(reopen), shouldReopen);
    if (shouldReopen) {
      reopen();
      await new Promise(resolve => setImmediate(resolve));
      assert.deepEqual(calls, ['close', 'reopen', 'initialize', 'update']);
    } else {
      assert.deepEqual(calls, ['close']);
      assert.equal(dialog._client, null, 'Show completion without checking for serial Wi-Fi setup');
    }
  }
  console.log('7-inch V3 installer completion checks passed.');
}

// Exercise the installed esptool-js code against a simulated ROM. Only sync,
// chip identification and register reads are allowed during a revision check.
async function simulateP486Port(page, revisionWord) {
  await page.evaluate(word => {
    window.chipCommands = [];
    window.chipPortClosed = false;
    navigator.serial.requestPort = async () => {
      let input;
      return {
        getInfo: () => ({ usbVendorId: 0x10c4, usbProductId: 0xea60 }),
        setSignals: async () => {},
        open: async () => {},
        close: async () => { window.chipPortClosed = true; },
        readable: new ReadableStream({ start(controller) { input = controller; } }),
        writable: new WritableStream({
          write(frame) {
            const command = frame[2];
            window.chipCommands.push(command);
            if (![0x08, 0x14, 0x0a].includes(command)) throw new Error('Unexpected ROM command');
            const payload = new Uint8Array(command === 0x14 ? 22 : 4);
            if (command === 0x14) payload[12] = 18; // ESP32-P4
            const value = command === 0x0a ? word : 1;
            const packet = [0xc0, 1, command, payload.length, 0, value, 0, 0, 0, ...payload, 0xc0];
            const count = command === 0x08 ? 8 : 1;
            for (let i = 0; i < count; i++) input.enqueue(Uint8Array.from(packet));
          },
        }),
      };
    };
  }, revisionWord);
}

async function checkBrowser() {
  const { chromium } = require('playwright');
  const { createServer } = require('node:http');
  const dist = path.join(root, 'docs/.vitepress/dist');
  const server = createServer((request, response) => {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const relative = pathname.endsWith('/') ? pathname.slice(1) + 'index.html' : pathname.slice(1);
    let file = path.resolve(dist, relative);
    if (!file.startsWith(dist + path.sep)) { response.writeHead(404).end(); return; }
    if (!path.extname(file)) file += '.html';
    if (!fs.existsSync(file)) { response.writeHead(404).end(); return; }
    response.setHeader('Content-Type', ({ '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' })[path.extname(file)] || 'application/octet-stream');
    fs.createReadStream(file).pipe(response);
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  let browser;
  try {
    browser = await chromium.launch();
    const page = await browser.newPage();
    const errors = [];
    const externalScripts = [];
    const manifests = [];
    let manifestStatus = 200;
    page.on('pageerror', error => errors.push(error.message));
    await page.route('**/*', route => {
      const request = route.request();
      if (request.url().startsWith('https://jtenniswood.github.io/espcontrol/firmware/')) {
        manifests.push(request.url());
        return route.fulfill({ status: manifestStatus, json: { name: 'Espcontrol', version: 'test', builds: [] } });
      }
      if (request.url() === 'https://api.github.com/repos/jtenniswood/espcontrol') {
        return route.fulfill({ json: { stargazers_count: 321 } });
      }
      if (!request.url().startsWith(base)) {
        if (request.resourceType() === 'script') externalScripts.push(request.url());
        return route.abort();
      }
      return route.continue();
    });
    await page.addInitScript(() => {
      // A cancelled port selection loads the real dialog without touching hardware.
      Object.defineProperty(navigator, 'serial', { value: { requestPort: async () => undefined } });
    });
    await page.goto(`${base}/getting-started/install`);
    await page.waitForLoadState('networkidle');
    assert.equal(await page.locator('esp-web-install-button').count(), 0);
    assert.equal(manifests.length, 0, 'No panel firmware should be chosen on page load');
    const ten = page.locator('#guition-esp32-p4-jc8012p4a1-version');
    assert.deepEqual(await page.locator('.device-version select').evaluateAll(selects => selects.map(select => select.value)), [
      'guition-esp32-p4-jc8012p4a1-v3',
      'guition-esp32-p4-jc1060p470-v3',
      'guition-esp32-p4-jc4880p443-v3',
      'esp32-p4-86-v3',
    ]);
    assert.equal(await page.locator('.device-revision').count(), 0);
    assert.deepEqual(await ten.locator('option:enabled').allTextContents(), ['V3', 'V2', 'V1']);
    await page.locator('.device-choice').filter({ hasText: '10.1 inch' }).click();
    await page.waitForFunction(() => !!customElements.get('esp-web-install-button'));
    const install = page.locator('esp-web-install-button');
    await install.waitFor();
    assert.equal(await install.getAttribute('manifest'), 'https://jtenniswood.github.io/espcontrol/firmware/guition-esp32-p4-jc8012p4a1-v3/manifest.json');
    await install.locator('button[slot="activate"]').click();
    await page.waitForFunction(() => !!customElements.get('ewt-install-dialog'));
    await page.locator('.device-choice').filter({ hasText: '4.3 inch' }).click();
    await install.waitFor();
    assert.equal(await install.getAttribute('manifest'), 'https://jtenniswood.github.io/espcontrol/firmware/guition-esp32-p4-jc4880p443-v3/manifest.json');
    await page.locator('#guition-esp32-p4-jc4880p443-version').selectOption('guition-esp32-p4-jc4880p443');
    await install.waitFor();
    assert.equal(await install.getAttribute('manifest'), 'https://jtenniswood.github.io/espcontrol/firmware/guition-esp32-p4-jc4880p443/manifest.json');
    const square = page.locator('#esp32-p4-86-version');
    const squareManifest = 'https://jtenniswood.github.io/espcontrol/firmware/esp32-p4-86';
    await page.locator('.device-choice').filter({ hasText: '4 inch P4' }).click();
    assert.equal(await square.inputValue(), 'esp32-p4-86-v3');
    assert.equal(await square.locator('option:checked').innerText(), 'V3 (Dec 2026 or later)');
    await install.waitFor();
    assert.equal(await install.getAttribute('manifest'), squareManifest + '-v3/manifest.json');
    await page.getByRole('button', { name: 'Check chip over USB' }).click();
    assert.equal(await square.inputValue(), 'esp32-p4-86-v3', 'Cancelling the USB prompt preserves the selection');
    await square.selectOption('esp32-p4-86');
    assert.equal(await square.locator('option:checked').innerText(), 'V1');
    await install.waitFor();
    assert.equal(await install.getAttribute('manifest'), squareManifest + '/manifest.json');
    for (const [word, revision, slug] of [
      [0x32, '3.2', 'esp32-p4-86-v3'],
      [0x10, '1.0', 'esp32-p4-86'],
      [0x30, '3.0', ''],
    ]) {
      await simulateP486Port(page, word);
      await page.getByRole('button', { name: 'Check chip over USB' }).click();
      const message = page.locator('.chip-check [role=status]');
      await message.waitFor();
      assert.ok((await message.textContent()).startsWith('ESP32-P4 v' + revision + ' detected.'));
      assert.equal(await square.inputValue(), slug);
      assert.equal(await page.evaluate(() => window.chipPortClosed), true);
      assert.deepEqual(await page.evaluate(() => window.chipCommands), [0x08, 0x14, 0x0a, 0x0a]);
      if (slug) {
        await install.waitFor();
        assert.ok((await install.getAttribute('manifest')).endsWith('/' + slug + '/manifest.json'));
      } else {
        assert.equal(await install.count(), 0);
      }
    }
    await page.locator('.device-choice').filter({ hasText: '7 inch' }).click();
    await install.waitFor();
    assert.equal(await install.getAttribute('manifest'), 'https://jtenniswood.github.io/espcontrol/firmware/guition-esp32-p4-jc1060p470-v3/manifest.json');
    // Leave a check pending while switching panels. Only the new choice may enable installation.
    const slowManifest = '**/guition-esp32-p4-jc1060p470-v2/manifest.json';
    let pending;
    await page.route(slowManifest, route => { pending = route; });
    const started = page.waitForRequest(slowManifest);
    await page.locator('#guition-esp32-p4-jc1060p470-version').selectOption('guition-esp32-p4-jc1060p470-v2');
    await started;
    await page.getByText('Checking the latest firmware...').waitFor();
    const cancelled = page.waitForEvent('requestfailed', request => request.url().endsWith('/guition-esp32-p4-jc1060p470-v2/manifest.json'));
    await page.locator('.device-choice').filter({ hasText: '4 inch S3' }).click();
    await install.waitFor();
    assert.equal(await install.getAttribute('manifest'), 'https://jtenniswood.github.io/espcontrol/firmware/guition-esp32-s3-4848s040/manifest.json');
    await cancelled;
    await pending.abort();
    await page.unroute(slowManifest);

    for (const [pagePath, manifest] of [
      ['screens/p4-86', squareManifest + '-v3/manifest.json'],
      ['screens/jc1060p470-v3', 'https://jtenniswood.github.io/espcontrol/firmware/guition-esp32-p4-jc1060p470-v3/manifest.json'],
      ['screens/jc4880p443-v3', 'https://jtenniswood.github.io/espcontrol/firmware/guition-esp32-p4-jc4880p443-v3/manifest.json'],
      ['screens/jc8012p4a1-v3', 'https://jtenniswood.github.io/espcontrol/firmware/guition-esp32-p4-jc8012p4a1-v3/manifest.json'],
    ]) {
      await page.goto(`${base}/${pagePath}`);
      await page.waitForFunction(() => !!customElements.get('esp-web-install-button'));
      await install.waitFor();
      assert.equal(await install.getAttribute('manifest'), manifest);
    }
    const unpublished = page.getByText('WebInstall firmware for this panel has not been published yet.', { exact: false });
    manifestStatus = 404;
    await page.goto(`${base}/screens/p4-86`);
    await unpublished.waitFor();
    assert.equal(await install.count(), 0, 'A missing V3 manifest must never fall back to the original panel');
    await page.goto(`${base}/screens/jc1060p470-v3`);
    await unpublished.waitFor();
    assert.equal(await install.count(), 0, 'Unpublished firmware must hide the direct install button');

    await page.goto(`${base}/getting-started/install`);
    // The help text is rendered before hydration, so let the client mount before choosing a panel.
    await page.waitForLoadState('networkidle');
    await page.locator('.device-choice').filter({ hasText: '10.1 inch' }).click();
    await unpublished.waitFor();
    assert.equal(await install.count(), 0, 'Unpublished firmware must hide the selector install button');

    manifestStatus = 503;
    await page.goto(`${base}/screens/jc1060p470-v3`);
    await page.getByText('Could not check for WebInstall firmware (HTTP 503).').waitFor();
    manifestStatus = 200;
    await page.getByRole('button', { name: 'Try again' }).click();
    await install.waitFor();

    const original = '/images/weather-device-mockup.webp';
    const originalBytes = fs.statSync(path.join(dist, original)).size;
    for (const width of [390, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(`${base}/card-types/weather`);
      const weather = page.locator(`img[src="${original}"]`);
      await weather.evaluate(image => image.decode());
      const chosen = new URL(await weather.evaluate(image => image.currentSrc));
      const bytes = fs.statSync(path.join(dist, chosen.pathname)).size;
      assert(bytes < originalBytes, 'Use a smaller image on the weather guide');
      const resources = await page.evaluate(() => performance.getEntriesByType('resource').map(entry => entry.name));
      assert(!resources.includes(base + original), 'Avoid downloading the original alongside a resized image');
      assert(!resources.some(url => /EspInstall(Button|Selector)\./.test(url)), 'Guides should not load installer controls');
      console.log(`Weather image at ${width}px: ${bytes} bytes (original ${originalBytes}).`);
    }

    const repoUrl = 'https://github.com/jtenniswood/espcontrol';
    await page.locator('.github-stars__count').getByText('321', { exact: true }).waitFor();
    assert.equal(await page.locator('.github-stars').getAttribute('href'), repoUrl);

    async function headerSizes(row, brand) {
      const sizes = [];
      for (const width of [320, 390, 768, 1280, 1920]) {
        await page.setViewportSize({ width, height: 800 });
        await page.evaluate(() => document.fonts.ready);
        const frame = await page.locator(row).boundingBox();
        const logo = await page.locator(brand + ' img').boundingBox();
        const wordmark = await page.locator(brand).boundingBox();
        sizes.push({ width, frame, logo, brandWidth: wordmark.width });
      }
      return sizes;
    }

    await page.goto(`${base}/card-types/lights`);
    const docsHeader = await headerSizes('.VPNavBar .wrapper > .container', '.VPNavBarTitle .title');
    const heading = page.locator('.doc-chapter h1');
    assert.equal(await heading.getAttribute('id'), 'control-home-assistant-lights-with-espcontrol');
    assert.equal(await page.locator('.doc-chapter nav a').last().getAttribute('href'), '/card-types/');
    await page.locator('.doc-outline summary').click();
    await page.locator('.doc-outline a[href="#brightness"]').click();
    await page.waitForURL('**/card-types/lights#brightness');
    assert.equal(await page.locator('.doc-outline').evaluate(el => el.open), false);

    await page.setViewportSize({ width: 1600, height: 1024 });
    await page.goto(`${base}/card-types/`);
    const firstGroup = page.locator('#VPSidebarNav .level-0 > .item').first();
    assert(await firstGroup.evaluate(item => {
      const { left, top, width } = item.getBoundingClientRect();
      return item.contains(document.elementFromPoint(left + width / 2, top + 4));
    }), 'The header must leave the top of the first sidebar item clickable');

    await page.setViewportSize({ width: 320, height: 720 });
    const directory = page.locator('.card-directory');
    const filter = directory.getByRole('searchbox');
    const guides = directory.getByRole('link').filter({ has: page.locator('strong') });
    const allGuides = await guides.count();
    assert(allGuides >= 31, 'Keep the existing card guides in the directory');
    await filter.fill('brightness');
    assert.deepEqual(await guides.locator('strong').allTextContents(), ['Lights', 'Slider']);
    await filter.fill('media_player.living_room');
    assert.equal(await guides.count(), 1);
    assert.equal(await guides.getAttribute('href'), '/card-types/media');
    await directory.getByRole('switch', { name: 'Show entities' }).check();
    await guides.getByText('media_player', { exact: true }).waitFor();
    await filter.fill('nonexistent');
    await directory.getByRole('button', { name: 'Show all cards' }).click();
    assert.equal(await guides.count(), allGuides);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Fit card details on phones');

    await page.goto(`${base}/getting-started/manual-esphome-setup`);
    assert.equal(await page.locator('.doc-outline').isVisible(), false);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Keep code examples within the page');
    await page.locator('.VPLocalNav .menu').click();
    await page.locator('.VPSidebar.open .is-active a[href="/getting-started/manual-esphome-setup"]').waitFor();

    await page.goto(`${base}/`);
    const homeStars = page.getByRole('link', { name: 'EspControl on GitHub, 321 stars', exact: true });
    await homeStars.getByText('321', { exact: true }).waitFor();
    assert.equal(await homeStars.getAttribute('href'), repoUrl);
    const homeHeader = await headerSizes('.esp-home header', 'header .brand');
    assert.deepEqual(docsHeader, homeHeader, 'Keep the header and branding aligned across pages');
    assert.deepEqual(errors, []);
    assert.deepEqual(externalScripts, [], 'USB installer must work without third-party scripts');
    console.log('Built-site installer checks passed (mocked Web Serial, no physical flashing).');
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
}

(async () => {
  await checkP486Selection();
  for (const revision of [100, 300, 301, 302]) await checkFlashPower(revision);
  await checkFlashPower(302, true);
  console.log('P4 flash-power regression checks passed for the resolved installer dependency.');
  await checkPostFlashReset();
  if (process.argv.includes('--browser')) await checkBrowser();
})().catch(error => { console.error(error); process.exitCode = 1; });
