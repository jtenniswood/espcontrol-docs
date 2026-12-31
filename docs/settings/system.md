---
title: "System Settings"
description: Configure EspControl language, time, temperature units, device naming, backups, firmware, Home Assistant connections, and reset controls in one guide.
---

# System Settings

Open **System** on your [device setup page](/features/setup).

| Section | Controls |
| --- | --- |
| **General** | Device Name, Language, Time, Temperature, Media |
| **Services** | Home Assistant, MCP Server |
| **Device** | Firmware, Backup, Battery (on supported displays), Diagnostics, Factory Reset |

On older firmware, look for **Preferences** and **System** section headings.

Set your timezone first. Use **Apply Configuration** for changes that require a restart. Export a backup before resetting or changing firmware versions. Naming, firmware installation, and reset controls have their own restart steps; some controls require supported hardware or firmware.

<span id="preferences"></span>

## General

### Language

1. Open **System > General > Language** on your [device setup page](/features/setup).
2. Choose a language from the list included in your firmware.
3. Choose **Apply Configuration**, then check the panel's built-in labels.

This changes text built into the touchscreen. Entity names, custom labels, media titles, and other Home Assistant content keep their supplied text. The browser setup page remains in English.

The choice is saved on the device and included in backups. Home Assistant can also change it through **Screen: Language**.

For a missing language or incorrect translation, [open a GitHub issue](https://github.com/jtenniswood/espcontrol/issues/new).

### Time

Open **System > General > Time** on your [device setup page](/features/setup).

1. Set **Timezone** to **Auto (Home Assistant)** to follow Home Assistant, or choose a fixed timezone.
2. Choose **Clock Format > 12-hour** or **24-hour**. The 12-hour display has no AM/PM suffix; 24-hour is the default.
3. Leave **Custom NTP Servers** off unless you need your own time servers. If enabled, enter up to three server names or IP addresses.

The format applies to the top-bar clock, setup preview, and displayed sunrise/sunset times. The timezone also affects automatic brightness, automatic theme, schedules, and automatic temperature units.

#### If the Time Is Wrong

- Check the selected timezone first.
- The clock normally syncs from NTP, with Home Assistant time as a fallback. Ensure at least one source is reachable.
- With custom networking and no DNS, use IP addresses for NTP servers.
- Turning **Custom NTP Servers** off restores `0.pool.ntp.org`, `1.pool.ntp.org`, and `2.pool.ntp.org`.

Add or remove a **Clock** element in **Layout** to show or hide the time. On fixed-layout firmware, select the existing **Clock** item to show or hide it. [Clock Bar](/features/appearance#clock-bar)

### Temperature

Open **System > General > Temperature** on your [device setup page](/features/setup). Set **Temperature Unit** to **Auto**, **°C**, or **°F**. Auto selects °F for US and US-territory timezones, otherwise °C.

#### Forecast Order

In **System > General > Temperature**, find **Forecast Order** directly below **Temperature Unit**.

- **High/Low** is the default and shows the high first, for example **19°/10°**.
- **Low/High** shows the low first, for example **10°/19°**.

The order updates immediately in the Today, Tomorrow and Week cards, their setup previews, and the forecast details popup. Your choice is saved on the panel and included in backups. [Weather cards](/card-types/weather)

#### Choose the Clock-Bar Sensor

In **Layout**, add or edit a **Temperature** element in the clock bar and choose a Home Assistant temperature sensor. Set the displayed unit and precision to match the reading you want to show. You can add multiple temperature elements.

On fixed-layout firmware, edit the existing **Temperature** item to choose its sensor or toggle the degree symbol. [Clock Bar](/features/appearance#clock-bar)

<span id="system"></span>

## Wi-Fi

On a Wi-Fi display with supported firmware, open **System > Wi-Fi** while the display is reachable. The **Wi-Fi network** selector shows the configured network. Choose **Scan networks**, then open **Wi-Fi network** to select a result. The editor shows how many networks it found. If it finds none, it retries once and keeps the previous choices available. For a hidden network, select **Enter a network name…**. Leave the masked password untouched to keep it, type a replacement, or clear the field for an open network.

Choose **Save network** to save the settings and restart the display. Join the selected network on your phone or computer and reopen the display’s setup page. The display may receive a new IP address. Your layout stays on the display, and Wi-Fi credentials are excluded from configuration backups.

While the display is connecting to Wi-Fi, the touchscreen shows the connection status and the screensaver stays off. If the network is unavailable or the password is incorrect, the setup hotspot appears after about 90 seconds. Join the hotspot named on the touchscreen, open `http://192.168.4.1` if the setup page does not appear automatically, and save the correct network details. [Wi-Fi setup](/getting-started/install#connect-to-wifi)

## Device Name

1. Open **System > General > Device Name** and enter a name such as **Kitchen**.
2. Check the address preview, then choose **Save & Restart**.
3. Reopen the setup page using the new address or the current IP shown before restart.

The address includes a hardware suffix, for example `kitchen-b2c3.local`. Clearing the name restores the firmware's original name and address. Normal firmware updates keep the custom name.

Home Assistant entity IDs stay unchanged, and a name set manually in Home Assistant takes precedence. ESPHome action names include the hostname: update automations using actions such as `esphome.<old_name>_navigate`. Reload the ESPHome integration if it still lists the old action names. Update router-managed DNS entries separately if needed.

## MCP Server

Open **System > Services > MCP Server** and turn on **Allow AI layout access** to let your AI assistant read the layout and draft changes for this display. The switch is off by default and saves immediately. Turning it off also blocks review and approval of pending drafts. Open **Setup prompt** and select **Copy prompt** to paste it into your AI assistant. Open **Manual setup** for the server URL or use the **Setup guide** for client-specific steps.

## Backup

Open **System > Device > Backup** on your [device setup page](/features/setup).

### Save a Backup

Choose **Export** and keep the downloaded file somewhere safe. Export waits for the panel’s saved settings to finish loading; if they cannot be read, reconnect and retry. It includes cards, subpages, the editable clock bar layout, colours, brightness, schedules, display settings, artwork connections, and update preferences. Export before resetting or changing firmware versions.

Backups do not include Wi-Fi login details, the Home Assistant encryption key, or the touchscreen PIN. They can contain passwords from Wifi Sharing cards and private card settings, so keep the file private.

Use **Export** in the browser to save a ZIP with the layout and uploaded card images. The JSON files saved by Home Assistant or the backup API contain configuration only. Keep a recent ZIP if you need to restore pictures on another panel. If an image cannot be read, retry, cancel, or choose a configuration-only export. If you see an image-storage banner, follow [Enable Image Storage](/features/image-storage) to save your settings before reinstalling over USB.

### Daily backups in Home Assistant

With EspControl Assistant installed, Home Assistant can save each panel's configuration once per local calendar day. The panel needs firmware with the backup API and must be reachable from Home Assistant.

1. In Home Assistant, open **Settings > Devices & services > EspControl Assistant** and choose **Configure** for the panel.
2. Turn on **Save a daily panel backup**. If the panel's web configurator requires sign-in, enter its web username and password.
3. Save the settings. Home Assistant attempts the first backup immediately and checks hourly. If the panel is offline or busy, it retries while Home Assistant is running. After a restart it catches up for the current day.

The settings dialog shows this panel's folder under `espcontrol_backups/` in the Home Assistant configuration directory. On Home Assistant OS, find it under `/config/espcontrol_backups/` using your usual configuration file access. Each panel keeps its seven most recent successful daily files, named `YYYY-MM-DD.json`. To recover a layout, copy the dated file to your computer and select it under **System > Device > Backup > Import** on the panel. Keep these files private because card settings can contain passwords.

To stop scheduled backups, turn the option off for that panel. Existing files remain available. If today's file is missing, check **Settings > System > Logs** for the panel's backup error. HTTP 401 means its web credentials need attention. If Home Assistant reports an invalid native layout document, the export did not pass the saved-layout checks. The previous backup stays available. Check the panel's firmware and try **Back up panel now** again.

### Back up a panel now and check recent backups

Open **Developer Tools > Actions** in Home Assistant and choose **EspControl Assistant: Back up panel now**. Select a panel and run the action. This works with daily backups turned off. A successful run replaces today's dated copy and reports the filename, format version and SHA-256 checksum. An unsuccessful run leaves the previous file available.

The **Last panel backup** timestamp appears under **Diagnostics** on the panel's EspControl Assistant device page. You can use it to build a dashboard or alert when a backup is old. Run **EspControl Assistant: List panels** to compare firmware versions, connection status and backup times across your panels. Firmware details are shown when the linked ESPHome device reports them.

These files are part of the Home Assistant configuration directory. A [Home Assistant backup that includes settings](https://www.home-assistant.io/common-tasks/general/backups/) also includes the panel copies saved there. To apply one to a panel, use **Import** below.

### Verify a saved panel backup before restoring it

In Home Assistant, run **EspControl Assistant: Verify panel backup** under **Developer Tools > Actions**. Choose the panel and leave **Backup date** blank to check its latest saved file, or choose an earlier date within the retained backups.

- `verified` means the file matches the SHA-256 checksum recorded when Home Assistant saved it. The result shows the filename and configuration format versions.
- `mismatch` means the file's contents differ from the saved checksum. Use an earlier verified copy or take a new backup if the panel is reachable.
- `unrecorded` means there is no matching saved checksum for an older file. You can still open it in the panel's importer.

Home Assistant stores the checksum records in the panel backup folder's `integrity` subfolder and includes them in a Home Assistant backup that contains its configuration directory. Copy the dated configuration JSON to the panel's **Import** control.

### Automatic Backups

Firmware with the backup API supports `GET /api/v1/backup`. Download a JSON backup without opening the setup page:

```sh
curl --fail --show-error --output espcontrol-backup.json.tmp http://PANEL_ADDRESS/api/v1/backup &&
  mv espcontrol-backup.json.tmp espcontrol-backup.json
```

Replace `PANEL_ADDRESS` with your panel's hostname or IP address. If web authentication is enabled, add `--digest --user 'USERNAME:PASSWORD'`. A scheduler such as cron can run the command regularly; use dated filenames to retain older copies.

The file contains the saved cards, subpages, panel name and supported device settings, and can be restored using **Import** below. It has the same credential exclusions as a browser backup. Unsaved browser edits are excluded. The panel returns an error while configuration is starting or unavailable; the command above keeps the previous backup when a download fails. The export date is included once the panel's clock has synchronized.

Nested-page backups require firmware that supports those pages and must be restored to the same device profile. They use a newer backup format so older editors reject the file rather than discard nested pages. Saved inactive cards and pages remain in the native backup data.

### Restore a Backup

1. Choose **Import** and select your saved file.
2. Leave **Also restore panel name** off to keep the destination panel's name and address. Enable it only if you want to copy the saved name too.
3. Let the restore finish, then check the cards, sensors, screen behaviour, and artwork.
4. Set your touchscreen PIN again: importing clears the destination's PIN.

A backup from a compatible, different-sized panel can change the visible layout. Check it afterward. Restoring a name uses the destination panel's own hardware suffix and restarts it after the restore.

Image files are staged until the restored card settings are saved, then committed before other display settings and any panel-name restart. If a later setting fails, the saved layout keeps its images. If the connection drops during the layout save, check the display before retrying. Recovery keeps images referenced by the saved layout and cleans up unused staged files. Configuration-only backups can also be restored on panels without image storage.

### Compatibility Notes

Older backup files are recognized automatically; keep the file as exported, without manually converting it.

A backup can contain cards or subpages outside the destination's visible grid, or settings that need newer firmware. If **Import** asks you to update the destination, these compatibility checks stop the restore before writing cards or settings. Update that panel, then retry with the original backup.

Before installing older firmware, export a backup and check that the version supports your saved cards, settings and layout. Being able to read a backup file does not guarantee that older firmware can apply everything in it.

A backup must also fit the destination panel's saved-configuration storage. If Import reports a capacity limit, keep the original backup and export a smaller layout from the source panel.

## Firmware

Open **System > Device > Firmware** on your [device setup page](/features/setup). [Export a backup](/settings/system#backup) before changing versions.

### Update Your Panel

1. Compare **Current version** and **Available version**. Choose **Check for Update** to refresh the result.
2. Install the available update, or open **Auto updates** to enable **Auto Update** and choose its **Update Frequency**: Hourly, Daily, Weekly, or Monthly.
3. Keep power connected while the panel downloads, installs, and restarts. The screen may go dark during installation.
4. Reopen setup and confirm **Current version**. Check your cards and screen behaviour.

Updates preserve saved settings. An **Update available** badge on the collapsed Firmware section can refer to either panel firmware or Wi-Fi firmware.

### Stable Releases, Development Builds, and Custom Firmware

Check the [release list](https://github.com/jtenniswood/espcontrol/releases) and the matching assets for your panel. Documentation follows the current source, so a documented option may require firmware newer than your installed release.

Built-in updates install released binaries. For custom ESPHome YAML, turn **Auto Update** off and use [manual ESPHome updates](/getting-started/manual-esphome-setup). Ethernet builds with `disable_updates: "true"` also use ESPHome OTA or USB.

**JC1060P470 V3** also rejects browser OTA uploads; use its [native ESPHome OTA instructions](/screens/jc1060p470-v3).

**JC8012P4A1 V3** rejects browser OTA uploads; follow the [V3 native ESPHome OTA instructions](/screens/jc8012p4a1-v3).

### Try a Nightly Build

For early testing, look for **Nightly** on the [GitHub releases page](https://github.com/jtenniswood/espcontrol/releases?q=nightly). At 02:00 UTC each day, EspControl checks for new commits on `main` and builds a prerelease if there are changes. If the current `main` commit already has a published release, the previous Nightly stays available. Nightly release titles include the UTC publication date.

Nightlies are experimental prereleases. They stay separate from regular updates and Stable. To try one, export a backup, turn off **Auto Update**, and download the `.ota.bin` for your exact display model and hardware revision. Install the file with native ESPHome OTA. For a fresh USB installation, use the matching `.factory.bin` instead. Check **Current version** after the panel restarts.

### Choose a Firmware Release Channel

On firmware that supports release channels, open **System > Device > Firmware > Release channel**. The panel starts on **Stable**, which tracks the release selected for stability. **Standard** tracks regular public releases. **Nightly** tracks experimental builds from `main`.

Open **Firmware updates** to see the version offered by your selected channel. The **Current version** label identifies the installed firmware and the **Available version** label identifies the selected channel. Choose **Install Update** to install the offered version. If a channel has no published build for your model, it shows **Unavailable**. The Nightly offer shows the UTC publication date alongside the version ID when date information is available.

### Installing an Older Version

Open **Previous firmware**, choose a **Version**, and press **Install**. The panel offers up to four previous stable versions when available. Keep the setup page open during download and upload, then confirm the selected version after restart. If upload or confirmation fails, check Current version before retrying.

### ESP32-C6 WiFi Co-processor Updates

Supported P4 Wi-Fi panels have a separate **WiFi firmware** panel under Firmware. It updates the Wi-Fi chip independently of the main display firmware.

Automatic Wi-Fi firmware updates are on by default and checked daily. Open **WiFi firmware > Auto Update** to change this, or use **Check for Update** and **Update WiFi Firmware** manually. In Home Assistant, use the separate **WiFi Firmware: Auto Update** and diagnostic entities.

The **Auto Update** switch controls automatic installation of online updates. USB installs have a separate startup check. Both the factory and recovery images include C6 firmware **3.1.0**. If the panel detects an older C6 version or can’t read its version, it can update the chip before connecting to WiFi. It skips the write if the chip reports 3.1.0 or newer. Regular display OTA downloads don’t include the C6 image.

Ethernet-only builds with the Wi-Fi co-processor disabled do not expose these controls. If Wi-Fi is too unreliable for an online update, follow the [P4 WiFi troubleshooting checks](/getting-started/troubleshooting#a-p4-panel-has-unreliable-wifi).

### If a New Option Is Missing

Refresh the setup page and check firmware availability for your model. New card types and settings can require both an updated editor and updated panel firmware.

## Home Assistant {#home-assistant-settings}

Turn on [card tap events](/features/card-tap-events) to trigger Home Assistant automations from interactive cards across the panel. The switch is off by default.

Leave **System > Services > Home Assistant > Connection** on **Automatic** for normal local installations. The panel discovers a local Home Assistant image endpoint and shows its address, source, and health.

When you switch from **Manual** to **Automatic**, the panel immediately starts checking the connection and tries to download a small built-in Home Assistant image. A successful download replaces the endpoint details with a green **✓ Images received** banner. You can run this check without opening a camera or playing media.

When the Home Assistant card is collapsed, a green **Connected** badge appears after the automatic connection check succeeds or the panel receives an image. Open the card for the detailed status.

If controls work but images do not:

1. Check that the camera image or player artwork appears in Home Assistant.
2. Compare the panel's displayed endpoint with **Home Assistant > Settings > System > Network > Home Assistant URL > Local network**.
3. If needed, choose **Manual** and enter **Home Assistant Host**, **Home Assistant Protocol**, and **Home Assistant Port**. Leave Host blank to use the connected Home Assistant API address. Use Manual for a hostname-based proxy or a proxy on another host.
4. Retry the camera image or player artwork. **Connection checked** confirms Home Assistant responded. **Images received** confirms a successful image download, including the built-in test image. Check permissions for the camera or media player if its artwork still does not load.

Automatic discovery accepts an advertised local URL only on the connected Home Assistant server's IP. If it is unreachable, the panel checks advertised/configured protocol and port fallbacks; it does not scan ports. The separate Internet URL is not used. Image access errors do not trigger a server switch.

For HTTPS, use a host matching its certificate. A self-signed certificate must be trusted separately. **Access denied** needs an authentication or IP-ban check in Home Assistant; switching protocols will not fix it. See [Camera troubleshooting](/card-types/cameras#troubleshooting) or [missing artwork](/settings/sleep#track-details-work-but-artwork-is-missing).

## Battery

Some Guition JC8012P4A1 (10.1") units ship with an IP5306-based battery add-on board. EspControl can show a battery icon in the top bar for these units, but the wiring (GPIO52, post-divider voltage range) is based on community and third-party BSP reports and has **not** been confirmed by the firmware maintainer. It may not work, or may read incorrectly, on every unit.

Because of this, the feature is off by default and only appears in **System > Device > Battery** on JC8012P4A1 panels.

- **Enable battery support** - turns battery readings and the battery icon in the top bar on or off. While this setting is off, the "Battery" diagnostic entity in Home Assistant is unavailable. When enabled, its percentage is estimated from the raw ADC voltage using a linear approximation between an empty and full voltage.

If the icon shows the wrong level, or your unit does not have the battery add-on, leave this setting off. The "Battery Voltage Raw" and "Battery Voltage" diagnostic sensors in Home Assistant can help you verify or recalibrate the readings against a multimeter. There is currently no way to detect charging state from firmware alone, so the icon only ever shows a charge level, never a "charging" state.

## Diagnostics

Open **System > Device > Diagnostics** to save a screenshot of the physical display or download recent device logs. [Enable and use Diagnostics](/settings/diagnostics)

## Factory Reset {#reset-the-display}

Open **System > Device > Factory Reset**, choose **Save backup**, then select and confirm a reset:

| Option | What is removed | What is kept |
|---|---|---|
| **Partial reset** | Cards, layouts, subpages, actions, custom device name, and device preferences. | Saved Wi-Fi connection and Home Assistant encryption key. |
| **Complete reset** | The above, plus saved Wi-Fi credentials and the Home Assistant encryption key. | Installed firmware. |

After Partial reset, set up cards again. After Complete reset, follow first-time setup and reconnect Home Assistant if needed; Ethernet panels remain reachable over their wired connection. Home Assistant integration records and automations are not deleted.

Both resets keep defaults compiled into custom ESPHome YAML, including any compiled names or credentials. Install stock firmware to restore stock defaults. Reset clears operational settings; it is not secure erasure.

Factory Reset requires supported firmware. Reload other open setup pages after reset. If power fails during reset, cleanup resumes on startup. If startup stays paused with **Reset recovery** in serial logs, wait for cleanup to finish before importing a backup.

## Restart

In Home Assistant, open **Settings > Devices & services > ESPHome**, choose the panel, and press **Restart** under its configuration controls. Saved cards and settings are kept.

For an automation, select the panel's Restart entity with the `button.press` action. Replace this example ID with the actual entity:

```yaml
actions:
  - action: button.press
    target:
      entity_id: button.your_panel_restart
```

For automations triggered by Home Assistant startup, wait until that entity is available before pressing it. Use **Apply Configuration** in the web page after editing settings.
