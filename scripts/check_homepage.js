// Run after the production docs build with Playwright Chromium installed.
const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const path = require('node:path')
const fs = require('node:fs')

async function check() {
  const dist = path.resolve(__dirname, '../docs/.vitepress/dist')
  const origin = 'https://espcontrol.app'
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage({ reducedMotion: 'reduce' })
    const errors = []
    page.setDefaultTimeout(5000)
    page.on('pageerror', (e) => {
      console.error(e)
      errors.push(e.message)
    })
    await page.route('**/*', (route) => {
      const url = new URL(route.request().url())
      if (url.href === 'https://api.github.com/repos/jtenniswood/espcontrol')
        return route.fulfill({ json: { stargazers_count: 1234 } })
      if (url.origin !== origin) return route.abort()
      const file = path.join(
        dist,
        url.pathname.endsWith('/')
          ? url.pathname + 'index.html'
          : path.extname(url.pathname)
            ? url.pathname
            : url.pathname + '.html',
      )
      if (!file.startsWith(dist + path.sep) || !fs.existsSync(file)) return route.fulfill({ status: 404 })
      return route.fulfill({ path: file })
    })
    await page.goto(origin)
    const ready = () => page.waitForSelector('.scene.ready')
    const click = (s) => page.locator(s).first().click()
    const card = (name) => click('.card[data-type="' + name + '"]')
    const tab = (name) => click('.device-tabs [aria-label="' + name + '"]')
    const back = () => click('.device-back')
    await ready()
    await page.waitForFunction(() => document.querySelector('.repo-stars')?.textContent.includes('1,234'))
    assert.equal(await page.locator('.trail [aria-pressed=true]').textContent(), 'Living room')
    for (const width of [1440, 390, 320]) {
      await page.setViewportSize({ width, height: 900 })
      await page.evaluate(() => document.fonts.ready)
      for (let i = 0; i < 6; i++) {
        await page.locator('.trail button').nth(i).click()
        await ready()
        assert.equal(await page.locator('.card').count(), [6, 6, 11, 6, 6, 15][i])
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
        await click('.card')
        await page.waitForSelector('#inspector')
        await back()
      }
      await card('light')
      await tab('Colours')
      const swatches = page.locator('.color-matrix button')
      assert.equal(await swatches.count(), 16)
      assert.equal((await swatches.allTextContents()).join(''), '')
      await swatches.nth(10).click()
      assert.equal(await swatches.nth(10).getAttribute('aria-pressed'), 'true')
      await back()
      await card('heat')
      await click('[aria-label="Warmer"]')
      assert.equal(await page.locator('.stat output').textContent(), '21°C')
      await back()
      await card('sound')
      await tab('Progress')
      await page.locator('.seek').fill('50')
      assert.equal(await page.locator('.elapsed').textContent(), '0:11')
      await back()
    }
    await page.setViewportSize({ width: 1440, height: 900 })
    await click('header a[href="/screens/"]')
    await page.waitForSelector('.VPDoc')
    await page.goBack()
    await ready()
    assert.deepEqual(errors, [])
    console.log('Interactive homepage checks passed.')
  } finally {
    await browser.close()
  }
}
check().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
