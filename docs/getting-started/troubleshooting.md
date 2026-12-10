---
title: "Troubleshoot EspControl Installation and Home Assistant Controls"
description:
  Solutions for common issues when installing EspControl, connecting to WiFi, or adding the device to Home Assistant.
---

# Troubleshooting

Start with the symptom below. Have your screen model, hardware revision, and firmware version ready; use the matching [screen guide](/screens/) to confirm the installed firmware.

## Web Configuration Changes Won't Save

The web editor can load a compatible hosted update independently of the display's firmware. Reload the page to pick up a published fix; reflashing is usually unnecessary for a hosted editor problem.

If saving or importing a backup fails, try opening `http://YOUR-DISPLAY-IP/?espcontrol_fallback=1` to use the editor embedded in the firmware. Replace `YOUR-DISPLAY-IP` with the display's address. On builds with an embedded editor, this bypasses the hosted editor for that page load. Save one setting and reload to check that it persisted. Reopen the normal device address to return to the hosted editor.

## The Screen Doesn't Respond to Commands

- If the display shows your Home Assistant devices but nothing happens when you tap controls, such as turning lights on, Home Assistant actions probably need to be enabled for the display.
- Follow the [Enable Actions](/getting-started/home-assistant-actions) guide and make sure **Allow the device to perform Home Assistant actions** is turned on.

## The Install Button Doesn't Detect My Device

- Make sure you're using **Chrome or Edge** on a desktop computer. Mobile browsers and Safari/Firefox don't support the required browser feature (WebSerial).
- Try a **different USB-C cable**. Charge-only cables won't work.
- Try a **different USB port** on your computer.
- On Windows, you may need to install drivers — check Device Manager for an unrecognised device.

## The Display Is Stuck on the Loading Screen

- Give it up to 60 seconds after first boot. It needs time to connect to WiFi and download resources.
- If it stays on the loading screen, power-cycle it and check whether the WiFi hotspot appears. If it does, the display couldn't connect to your network — go through the WiFi setup again.
- If you need to report the problem, collect a startup log with the [USB log guide](/reference/collect-usb-logs) and include it in the GitHub issue.

## Home Assistant Doesn't Discover the Device

- Make sure the display and Home Assistant are on the **same WiFi network** (not a guest network or a different VLAN).
- In Home Assistant, go to **Settings > Devices & Services > Add Integration** and search for **ESPHome**. Enter the device's IP address manually.

## Home Assistant Reports a Missing ESPHome Link

If **Settings > System > Repairs** shows **Link [panel name] to ESPHome**, the companion integration reached the panel's configurator on repeated checks and could not find the matching ESPHome device.

Open **Settings > Devices & services** in Home Assistant and [add or reconnect the panel under ESPHome](/getting-started/install#add-to-home-assistant). Enter the panel's native API encryption key if prompted. Keep the same panel configured in EspControl. Home Assistant clears the repair as soon as it finds the matching ESPHome device.

The repair requires repeated checks of the panel's identity. A configurator sign-in prompt confirms web reachability. If the panel is already listed under ESPHome, use the connection checks below.

## The Screen Shows "Home Assistant disconnected"

On an already configured display, this warning appears after 60 seconds with a network connection but no Home Assistant connection. It stays visible at reduced brightness instead of entering the screensaver and clears automatically when Home Assistant reconnects.

Open **Settings > Devices & Services > ESPHome** in Home Assistant and check the display for an encryption key or connection alert. Complete any repair prompt shown there. The warning can also appear while Home Assistant is offline; it does not specifically diagnose an incorrect key. If the network drops, the usual network reconnect screen takes over.

## Home Assistant Says "Connection Requires Encryption"

- Update both Home Assistant and ESPHome Device Builder to 2026.8 or newer. These versions pass a display's unique API encryption key between Home Assistant and Device Builder when the display is adopted or rebuilt.
- If you already rebuilt the display and Home Assistant asks for a key, open its YAML in ESPHome Device Builder and use the existing `api.encryption.key` value in Home Assistant's reauthentication prompt. Do not generate a different key.
- Normal OTA updates retain the key stored on the display. Erasing the whole display during a USB install can remove it and may require pairing the display with Home Assistant again.
- See [Manual Setup](/getting-started/manual-esphome-setup) for more about automatic API encryption.

## A P4 Panel Has Unreliable WiFi

- P4 panels use a separate ESP32-C6 WiFi processor. Mismatched or outdated C6
  firmware can cause repeated disconnects, failed initial setup, or a panel that
  disappears from Home Assistant after restarting.
- If the panel stays reachable, check [WiFi firmware updates](/settings/system#esp32-c6-wifi-co-processor-updates) in **System > Firmware**.
- If it cannot stay connected, collect a [USB startup log](/reference/collect-usb-logs) and [open a GitHub issue](https://github.com/jtenniswood/espcontrol/issues/new) with the panel model, hardware revision, and firmware version.

## The Web Page Looks Broken or Unstyled

- The setup page loads hosted web resources through your **browser**. Check that the browser can reach them, even if the panel itself is on a restricted IoT network.
- The WiFi hotspot setup page works entirely offline. If it does not open automatically, browse to `http://192.168.4.1` while connected to the hotspot.
- Force-refresh the page or try a private window. If loading still fails, try the [embedded-editor fallback](#web-configuration-changes-won-t-save).

## WiFi Does Not Connect

- Use 2.4 GHz WiFi, check the password, and move closer to the access point during setup.
- If saved WiFi cannot reconnect, wait up to **90 seconds** for the `EspControl_XXXX` setup hotspot, then repeat [WiFi setup](/getting-started/install#connect-to-wifi).
- Ethernet-only custom builds have no WiFi hotspot. Check the wired connection and DHCP lease instead.
- For repeated P4 disconnections, use the [P4 WiFi checks](#a-p4-panel-has-unreliable-wifi).

## Stripes, Haze, or a Halo on the Screen

Confirm the firmware matches the exact panel revision and use a known-good power supply and cable that meet its specifications. If the fault remains, include photos, the power setup, model, and firmware version in a report. A hardware fault may need the seller's help.

## I Want to Start Over

- Save a backup, then use **System > Factory Reset**. Partial reset keeps WiFi and the Home Assistant encryption key; Complete reset clears those saved credentials too and keeps any WiFi networks compiled into the firmware disabled, so newly provisioned credentials remain selected after reboot.
- To complete a full reset, type **RESET** in the confirmation dialog. It explains that saved WiFi and the Home Assistant API key will be erased. Reconnect through the setup hotspot to save your network again.
- Both keep installed firmware and compiled defaults. A normal reflash is not a guaranteed reset. Follow [Reset the display](/settings/system#reset-the-display) for the full procedure and older-firmware limitations.

## I Need Help With a Bug

- Open a [GitHub issue](https://github.com/jtenniswood/espcontrol/issues/new) and describe the display model, firmware version, and what happened.
- For startup, WiFi, loading screen, or Home Assistant connection problems, include a USB log from the [Collect USB Logs](/reference/collect-usb-logs) guide.

Next: [Setup](/features/setup)

## Check a panel from Home Assistant

With a version of the EspControl companion integration that supports diagnostics, open **Settings > Devices & services > EspControl** and choose **Download diagnostics** from the panel's menu. The file reports whether Home Assistant could reach the configurator and whether it matched a native ESPHome device. A working configurator can still have a missing ESPHome connection. If entity search fails, also check that the panel may [perform Home Assistant actions](/getting-started/home-assistant-actions).

When available, the report includes the installed firmware versions and which panel actions Home Assistant has registered. An unknown action status means Home Assistant could not identify the panel's native action names. A registered action can still be temporarily unavailable.

The diagnostics report excludes the panel address, name, saved settings and credentials.

## Test entity search from Home Assistant

On a panel and companion integration that support entity search, open **Developer Tools > Actions** in Home Assistant. Run **EspControl: Test entity search** and select the panel. Home Assistant asks the selected panel to run a short search and checks that the same Home Assistant instance received it and the panel reports a valid response.

- **Verified** means the complete round trip worked.
- **Sign-in required** means the panel asked for its web credentials. Enter them in the panel's EspControl settings before retrying. Daily backups can stay off.
- **Different instance** means the selected panel returned a response, but this Home Assistant instance did not receive the test search. Check which instance is connected to the panel through ESPHome.
- For timeout or search errors, check the panel connection and [allow it to perform Home Assistant actions](/getting-started/home-assistant-actions). If the search endpoint is missing, also check the panel address and firmware version.

The test uses a unique query and returns only the result and the time of the check.
## Check Home Assistant entity IDs saved on a panel

With a compatible EspControl firmware and companion integration, open **Developer Tools > Actions** in Home Assistant. Run **EspControl: Check panel bindings** and select your panel. If the panel's web configurator requires sign-in, enter its web credentials in the panel's EspControl settings. You can leave daily backups off.

The response lists each affected entity ID and where it appears on the panel. On current firmware, the path shows the saved folder and card names, such as **Home → Kitchen → Temperature**. Unnamed cards and folders use their slot numbers. The report also checks state indicators on Action cards and Home Assistant items in the editable clock bar. Edit these fields in the panel configurator if the report suggests a replacement. Older supported firmware lists page and slot numbers.

- **Missing** means Home Assistant cannot find the saved ID. If Home Assistant saw the entity get renamed during this session, the response can suggest its current ID.
- **Disabled** means the entity is registered but has been disabled.
- **Unavailable** means Home Assistant knows the entity but has no usable state for it. Check the source device before changing the card.

Use **Visit** to open the panel configurator and edit the affected card or clock-bar item. Checking bindings leaves the panel layout unchanged.

### Review a replacement

If the report includes a `review_url`, open it in the panel configurator. The preview shows the card's location, the field, and both entity IDs. Choose **Apply replacement** to save that field, or close the preview to leave the layout as it is.

To choose a different replacement, run **EspControl: Prepare panel binding repair** in Home Assistant. Copy the card ID, field and saved entity ID from the report, then choose an enabled entity of the same type. Open the returned `review_url` to preview and apply it. If someone saves another layout edit before you apply the replacement, run the check again to get a current link.

The review link supports the main entity and sensor fields on home cards and cards inside folders. To change a clock-bar item, open the panel configurator and edit the item directly.
