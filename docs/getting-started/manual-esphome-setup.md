---
title: "Install EspControl with ESPHome Device Builder"
titleTemplate: :title
description:
  How to add EspControl to ESPHome manually, compile the firmware, and install it by USB or OTA.
---

# Manual ESPHome setup {#install-espcontrol-with-esphome-device-builder}

The normal [browser install](/getting-started/install) is the easiest route. Use this page if you prefer to manage EspControl from ESPHome, want to compile the firmware yourself, or need to install from the ESPHome Device Builder dashboard.

## What You Need

- A supported ESP32 panel.
- ESPHome Device Builder in Home Assistant or the ESPHome command line on your computer. [Check which ESPHome version to use](#esphome-version) before you build.
- A USB-C data cable for the first install.
- Your WiFi name and password, unless you are using an advanced wired Ethernet option.

::: tip First install or update?
Use USB for a blank screen or a screen that is not already running EspControl. Once EspControl is installed and connected to WiFi, later ESPHome installs can usually be done wirelessly with OTA. Before upgrading from ESPHome 2026.11 or earlier, [back up your panel configuration](/settings/system#backup). ESPHome 2026.12 changes how some device preferences are stored, so preferences changed after upgrading may return to their defaults if you downgrade. [ESPHome preference storage change](https://github.com/esphome/esphome/pull/22127)
:::

## Choose the Correct Package File

Each screen uses a different ESPHome package file. For the JC8012P4A1, confirm ESP32-P4 silicon first: V3 production silicon takes precedence over the case date. Pick the one that matches your panel:

| Panel | Package file |
| --- | --- |
| 10.1-inch JC8012P4A1 original panel, rear case `2627` or lower | `devices/guition-esp32-p4-jc8012p4a1/packages.yaml` |
| 10.1-inch JC8012P4A1 new panel, rear case `2628` or higher | `devices/guition-esp32-p4-jc8012p4a1-v2/packages.yaml` |
| 10.1-inch JC8012P4A1 V3, ESP32-P4 v3.x production silicon | `devices/guition-esp32-p4-jc8012p4a1-v3/packages.yaml` |
| 7-inch JC1060P470 V3, ESP32-P4 v3.1–v3.99 production silicon (v3.2 tested) | `devices/guition-esp32-p4-jc1060p470-v3/packages.yaml` |
| 7-inch JC1060P470 V1 / original panel, no version marking on case or board date code before `2622` | `devices/guition-esp32-p4-jc1060p470/packages.yaml` |
| 7-inch JC1060P470 V2 / new panel, case marked `V2` or board date code `2622` or higher | `devices/guition-esp32-p4-jc1060p470-v2/packages.yaml` |
| 4.3-inch JC4880P443 original | `devices/guition-esp32-p4-jc4880p443/packages.yaml` |
| [4.3-inch JC4880P443 V3](/screens/jc4880p443-v3) | `devices/guition-esp32-p4-jc4880p443-v3/packages.yaml` |
| [4-inch ESP32-P4 86 Panel V3](/screens/p4-86#identify), v3.1–v3.99 | `devices/esp32-p4-86-v3/packages.yaml` |
| 4-inch ESP32-P4 86 Panel original, v0.x or v1.x | `devices/esp32-p4-86/packages.yaml` |
| 4-inch 4848S040 | `devices/guition-esp32-s3-4848s040/packages.yaml` |

## ESPHome Device Builder

1. Open **Home Assistant > ESPHome Device Builder**.
2. Select **New Device**.
3. Enter a name, such as `espcontrol-kitchen`.
4. When ESPHome creates the starter YAML, replace it with the template below.
5. Change `name`, `friendly_name`, WiFi details, and the `file` line for your screen.
6. Click **Save**, then open the device menu and choose **Validate**.

```yaml
substitutions:
  name: "espcontrol-kitchen"
  friendly_name: "EspControl Kitchen"

wifi:
  ssid: !secret wifi_ssid
  password: !secret wifi_password

packages:
  api_encryption:
    url: https://github.com/jtenniswood/espcontrol/
    file: common/addon/api_encryption_dynamic.yaml
    refresh: 1sec
  setup:
    url: https://github.com/jtenniswood/espcontrol/
    file: devices/guition-esp32-p4-jc1060p470/packages.yaml
    refresh: 1sec
```

The `api_encryption` package lets Home Assistant create a unique encryption key for the display the first time it connects. Home Assistant stores that key and, with Home Assistant and ESPHome Device Builder 2026.8 or newer, passes the same key to Device Builder when you adopt or rebuild the display. You do not need to create or share a key yourself.

Wireless OTA updates preserve the key stored on the display. A full USB erase can remove it, so Home Assistant may ask you to pair the display again afterward. For the underlying behavior, see the [ESPHome native API documentation](https://esphome.io/components/api/), the [Home Assistant key-handoff fix](https://github.com/home-assistant/core/pull/178039), and the [Device Builder adoption fix](https://github.com/esphome/device-builder/pull/2496).

If you do not use ESPHome secrets, replace the two `!secret` lines with your WiFi details:

```yaml
wifi:
  ssid: "Your WiFi Name"
  password: "Your WiFi Password"
```

If you are still compiling P4 WiFi firmware with ESPHome 2026.10.1 or 2026.10.2, add this to your device YAML. Remove it when you update ESPHome.

```yaml
esp32_hosted:
  active_high: true
```

## Pin a release in Device Builder

Use this option to choose when a display upgrades. Device Builder needs internet access to download the release and build tools. The display only needs a local connection to the builder for a wireless install. This works on a VLAN with no internet access if the builder can reach the display.

::: important Using v2.19.2 or earlier?
Use the [older release instructions](#older-releases). With the WiFi or Ethernet template below, an older wrapper can pass **Validate** but still load packages from `main`.
:::

Before using the WiFi or Ethernet template below, open your panel's `esphome.yaml` at the tag you chose from [EspControl releases](https://github.com/jtenniswood/espcontrol/releases). Confirm that it defines `espcontrol_version`.

### Which ESPHome version should I use? {#esphome-version}

The `espcontrol_version` setting selects the EspControl source code. Device Builder updates ESPHome separately. For a repeatable build, use the ESPHome version listed in the [EspControl release notes](https://github.com/jtenniswood/espcontrol/releases). If the notes omit it, open `.github/esphome.env` at your EspControl tag and look for `ESPHOME_VERSION`.

- **A newer patch in the same month** can build with a warning on releases that include this compatibility check. For example, if EspControl was reviewed through ESPHome `2026.12.2`, you can try a stable `2026.12.3` build. After installation, check that the display keeps its name after a restart and that changing an entity in Home Assistant updates its card.
- **A new month**, such as `2027.1`, needs a separate compatibility review. If validation stops, choose an EspControl release that supports that month or build from the command line with the ESPHome version listed for your tag.

**Already pinned to v2.19.3?** That tag still requires an older patch. Use [ESPHome 2026.12.1](https://github.com/jtenniswood/espcontrol/blob/v2.19.3/.github/esphome.env) to rebuild it, or change `espcontrol_version` to a release that supports your installed ESPHome version. Updating Device Builder alone leaves the firmware already running on your panel unchanged.

### WiFi

Use the following configuration in place of the starter template. Keep your existing device name, friendly name and any custom settings. Use your panel's directory from the table above and change the filename from `packages.yaml` to `esphome.yaml`. Save your WiFi details as `wifi_ssid` and `wifi_password` in Device Builder's secrets.

Replace `vX.Y.Z` with the exact tag, including the leading `v`.

```yaml
substitutions:
  name: kitchen-display
  friendly_name: Kitchen Display
  espcontrol_version: "vX.Y.Z"

packages:
  espcontrol:
    url: https://github.com/jtenniswood/espcontrol
    ref: ${espcontrol_version}
    file: devices/guition-esp32-p4-jc8012p4a1-v3/esphome.yaml
    refresh: 1s
```

### Ethernet

On an [Ethernet-capable panel](#advanced-ethernet-options), use the matching directory and set the transport to Ethernet. This example uses the original 7-inch panel. Omit the WiFi block and credentials.

```yaml
substitutions:
  name: hallway-display
  friendly_name: Hallway Display
  espcontrol_version: "vX.Y.Z"
  network_transport: ethernet

packages:
  espcontrol:
    url: https://github.com/jtenniswood/espcontrol
    ref: ${espcontrol_version}
    file: devices/guition-esp32-p4-jc1060p470/esphome.yaml
    refresh: 1s
```

### Change or check the version

1. Select **Validate**, then **Install**. After restart, check **Current version** under [Firmware](/settings/system#firmware).
2. Check **Auto Update**. On a new pinned WiFi installation it defaults to off. Existing displays keep their saved setting. Turn it off to prevent a built-in update from replacing your custom build. Ethernet builds omit these controls. The separate WiFi chip firmware setting is unchanged.
3. To upgrade, change only `espcontrol_version` and install again. To follow development builds, set it to `"main"`. The display will show **Dev build**.

If validation cannot find a reference, check the exact release tag and whether the panel existed in that release. If a tagged build shows **Dev build**, check that the outer `ref` uses `${espcontrol_version}`. Adding a tag only to a GitHub shorthand URL does not pass the version to nested packages. Remove any old `firmware_version` or `espcontrol_component_ref` overrides unless you deliberately want a custom version label or component source.

### Older releases

This WiFi example loads the two packages directly for v2.19.2 on the 10.1-inch V3. Set `firmware_version` to your chosen tag and adapt the device path if needed. This selects the release for both packages and the components, but older releases can still fetch individual assets from `main`. Turn off **Auto Update** manually.

```yaml
substitutions:
  name: kitchen-display
  friendly_name: Kitchen Display
  firmware_version: "v2.19.2"
  espcontrol_component_ref: ${firmware_version}

wifi:
  ssid: !secret wifi_ssid
  password: !secret wifi_password

packages:
  espcontrol:
    url: https://github.com/jtenniswood/espcontrol
    ref: ${firmware_version}
    files:
      - common/addon/api_encryption_dynamic.yaml
      - devices/guition-esp32-p4-jc8012p4a1-v3/packages.yaml
```

## Advanced: Password-Protect the Web Page

EspControl's built-in web page can be protected with a username and password when you compile and install the firmware yourself. This is useful if other people can reach your local network and you do not want them opening the display setup page.

First, add these entries to your ESPHome `secrets.yaml` file:

```yaml
espcontrol_web_username: "admin"
espcontrol_web_password: "choose-a-strong-password"
```

Then point the EspControl web auth substitutions at those secrets and add the `web_server_auth` package to your EspControl device YAML:

```yaml
substitutions:
  espcontrol_web_username: !secret espcontrol_web_username
  espcontrol_web_password: !secret espcontrol_web_password

packages:
  api_encryption:
    url: https://github.com/jtenniswood/espcontrol/
    file: common/addon/api_encryption_dynamic.yaml
    refresh: 1sec
  setup:
    url: https://github.com/jtenniswood/espcontrol/
    file: devices/guition-esp32-p4-jc1060p470/packages.yaml
    refresh: 1sec
  web_server_auth:
    url: https://github.com/jtenniswood/espcontrol/
    file: common/addon/web_server_auth.yaml
    refresh: 1sec
```

After saving, validate the device and install the firmware again. The next time you open the display address in a browser, it will ask for the username and password. EspControl uses Digest authentication so the password is not sent directly across your network.

Safari may ask for the password repeatedly when loading card statistics or saving settings. Each protected request requires Digest authentication; the display does not use login cookies over its unencrypted HTTP connection.

If the username or password substitution is missing, ESPHome validation will fail instead of building firmware with placeholder credentials.

Use a different password for each display. For example, one display can point the substitutions at hallway secrets and another can point them at office secrets:

```yaml
substitutions:
  espcontrol_web_username: !secret espcontrol_hallway__web_username
  espcontrol_web_password: !secret espcontrol_hallway__web_password
```

This protects the local web page, but it is not a replacement for normal network security, so do not expose the display directly to the internet.

## Advanced GPIO Relay Cards

On a compatible panel, add `espcontrol.gpio_relay_pins` to your device YAML to reserve expansion pins for external relays. See the [GPIO Relay guide](/card-types/gpio-relays) for supported display models and setup.

## Advanced: Add Your Own Icons

The icon picker includes about 500 built-in icons. When you compile the firmware yourself, you can add any other icon from [Material Design Icons](https://pictogrammers.com/library/mdi/).

1. Find the icon ([Material Design Icons](https://pictogrammers.com/library/mdi/)) and open it. Note its codepoint, for example `F0EFA` for **home-flood**.
2. Add the icon to your display's YAML. The display's own icon font only contains the built-in icons, so the `extras` entry tells ESPHome to take the extra icons from the Material Design Icons font. YAML expects `\U` followed by exactly eight characters, so add zeros in front of the codepoint to make it eight long. Material Design Icons codepoints have five characters, so that means putting `\U000` in front:

   ```yaml
   font:
     - id: !extend font_icon_main
       extras:
         - file: "https://cdnjs.cloudflare.com/ajax/libs/MaterialDesign-Webfont/7.4.47/fonts/materialdesignicons-webfont.ttf"
           glyphs:
             - "\U000F0EFA"  # home-flood
             - "\U000F1234"  # beaker-remove-outline
             # - ... Any other additional icons
   ```

3. Flash the firmware onto your device
4. In the card's **Icon** field, type the codepoint (`F0EFA`) and choose **Custom icon mdi:F0EFA**.

The **Custom icon** option only appears for icons that are in that display's firmware, so it never offers an icon the screen can't show. It does not appear on the official prebuilt firmware.

Add the icon to every display where you want to use it. If a card uses a custom icon that isn't in that display's YAML, the web page preview still shows it, but the display shows an empty space where the icon should be.

The web page preview loads custom icons from the same Material Design Icons font online, so the computer or phone you open the web page on needs internet access to preview them. The display itself does not.

ESPHome stops with `Found duplicate glyph` if an icon is already built in. Remove that line and pick it from the normal icon list instead.

Each extra icon uses a little firmware space. This is rarely a concern on the P4 displays. On the 4-inch S3 display, keep the list short.

## Advanced: Ethernet Options

Some supported ESP32-P4 panels include wired Ethernet. ESPHome cannot run WiFi and Ethernet in the same firmware, so this option is Ethernet-only and is intended for manual installs.

Use this template for Ethernet-capable models. Do not add a `wifi:` block. Change the `file` line to match your screen:

| Panel | Ethernet package file |
| --- | --- |
| 7-inch JC1060P470 Ethernet model | `devices/guition-esp32-p4-jc1060p470/packages.yaml` |
| 7-inch JC1060P470 new panel Ethernet model | `devices/guition-esp32-p4-jc1060p470-v2/packages.yaml` |
| [ESP32-P4 86 Panel ETH-2RO V3](/screens/p4-86#identify), v3.1–v3.99 | `devices/esp32-p4-86-v3/packages.yaml` |
| ESP32-P4 86 Panel ETH-2RO original, v0.x or v1.x | `devices/esp32-p4-86/packages.yaml` |

For the ESP32-P4 86 Panel ETH-2RO, the package automatically detects the ST7703 or JD9365DA display controller with either network option.

```yaml
substitutions:
  name: "espcontrol-office"
  friendly_name: "EspControl Office"
  network_transport: ethernet
  disable_updates: "true"

packages:
  api_encryption:
    url: https://github.com/jtenniswood/espcontrol/
    file: common/addon/api_encryption_dynamic.yaml
    refresh: 1sec
  setup:
    url: https://github.com/jtenniswood/espcontrol/
    file: devices/guition-esp32-p4-jc1060p470/packages.yaml
    refresh: 1sec
```

If Ethernet is unplugged or your network does not give the display an IP address, the display will show an Ethernet setup message. It will not create a WiFi hotspot in this mode.

If you start from a copied device `esphome.yaml` starter file instead of the template above, set `network_transport: "ethernet"` in `substitutions`. Older copied starters may still contain a top-level `wifi:` block; remove that block before validating the Ethernet build.

The `disable_updates: "true"` substitution removes EspControl's built-in GitHub firmware update checker and update controls. ESPHome OTA stays enabled, so you can still install firmware manually once the display is online.

The Ethernet firmware is intentionally different from the normal WiFi firmware:

- It uses the panel's built-in wired Ethernet port instead of WiFi.
- It does not include WiFi, the captive portal, or the first-boot WiFi setup hotspot.
- It keeps the ESP32-C6 hosted WiFi/Bluetooth co-processor disabled because it is not needed for wired networking.
- It does not support Bluetooth proxy.
- It uses 20 kHz backlight PWM to avoid the visible shimmer that can appear when Ethernet is active.

When switching a display between WiFi firmware and Ethernet firmware, install the new firmware over USB. OTA updates can fail during this change because the currently running firmware and the new firmware use different network hardware.

To switch back to WiFi later, remove `network_transport: ethernet` from the manual Ethernet template, add your `wifi:` block again, then recompile and install the firmware over USB. If you are using the current JC1060P470 `esphome.yaml` starter file, set `network_transport: "wifi"` instead.

::: warning Keep the device name simple
Use lowercase letters, numbers, and hyphens for `name`. For example, `espcontrol-kitchen` is better than `Kitchen Touchscreen`.
:::

## Install by USB

Use this for the first install.

1. Plug the display into the computer running ESPHome, or into the Home Assistant machine if you are using the add-on.
2. In ESPHome Device Builder, open the device menu and choose **Install**.
3. Choose the USB serial option if it is available.
4. Wait for compiling and flashing to finish before unplugging the display.

If ESPHome cannot access the USB port directly, choose **Manual download** instead. For a blank screen, select the factory firmware option if ESPHome asks which format to use. Then open [ESPHome Web Tools](https://web.esphome.io/) in Chrome or Edge, connect to the display, and flash the downloaded file.

### Windows remote builder cannot find an LVGL header

If ESPHome reports `lv_conf_internal.h: No such file or directory` while building remotely on Windows, select the Home Assistant Device Builder as the build host and run the install again. The Windows build path can become too long once it includes all the LVGL subdirectories. Building on the Home Assistant host resolved the reported 4848S040 failure. [Install report](https://github.com/jtenniswood/espcontrol/issues/2542)

### GPIO19 and GPIO20 warnings on the 4848S040

The 4848S040 uses these pins for the display and touch hardware. Its USB-C port uses a separate serial bridge, so you can continue a normal USB install when ESPHome warns about native USB-Serial-JTAG on these pins.

## After the Display Boots

1. Wait for the display to join WiFi.
2. Add it to Home Assistant when the ESPHome integration discovers it.
3. Open the display address in a browser, for example `http://espcontrol.local`.
4. Configure cards, active colour, brightness, and other settings from the built-in web page.
5. Follow [Enable Actions](/getting-started/home-assistant-actions) so the display is allowed to control your Home Assistant devices.

## Updating Later

For [pinned releases](#pin-a-release-in-device-builder), change the selected tag before installing. For the standard template with `refresh: 1sec`, ESPHome checks GitHub for EspControl updates each time it compiles. To update manually, open ESPHome Device Builder and run **Install** again. If the display is online, use OTA so you do not need to reconnect USB.

Next: [Enable Actions](/getting-started/home-assistant-actions)
