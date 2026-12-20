---
title: Install EspControl on a Home Assistant Touchscreen
titleTemplate: :title
description:
  How to flash EspControl firmware to a supported ESP32 touchscreen, connect it to WiFi, and add it to Home Assistant.
---

# Install EspControl {#install-espcontrol-on-a-home-assistant-touchscreen}

Install from your browser, connect your panel to Home Assistant and try your first control. No coding needed.

## Before you start {#before-you-start}

- A [supported screen](/screens/) with a known model and hardware version.
- Chrome or Edge on a computer and a USB-C cable that carries **data**.
- Your 2.4 GHz WiFi password and a light or switch you already control in Home Assistant on the same network.

## 1. Install from your browser {#flash-the-firmware}

Plug in the screen and select your model below. Displays with a **Hardware version** menu default to **V3**. Check your [model guide](/screens/#identify-the-hardware-revision-before-installing) and choose the version that matches your display before installing.

For the **4-inch P4 86 Panel ETH-2RO**, V3 is preselected. Choose **Check chip over USB** if you’re unsure. The [panel guide](/screens/p4-86#identify) also shows how to check the startup log.

<EspInstallSelector />

<span id="step-by-step"></span>

Click **Install EspControl** and choose the USB port that appeared when you plugged in the panel. Keep the cable connected until the installer finishes and the screen restarts.

**Installing a P4 WiFi panel?** The USB installer includes firmware for its ESP32-C6 WiFi chip. The screen can update the chip before it connects to WiFi. If it restarts a second time, keep it plugged in until the setup screen appears.

Can’t see a port? [Check the cable and browser](/getting-started/troubleshooting#the-install-button-doesn-t-detect-my-device).

## 2. Connect to WiFi {#connect-to-wifi}

1. On your phone or computer, join the `EspControl_XXXX` WiFi network shown on the panel. It can take up to 90 seconds to appear.
2. The setup page should open. If it doesn’t, open `http://192.168.4.1` while connected to the panel’s network.
3. Choose your home WiFi, enter its password and select **Save**.
4. When you see **WiFi details saved**, reconnect your phone or computer to your home WiFi. The panel should show its setup instructions.

If the panel is already connected to your home WiFi, continue to the next step. If it can’t connect, [check your WiFi setup](/getting-started/troubleshooting#wifi-does-not-connect).

## 3. Add the panel to Home Assistant {#add-to-home-assistant}

1. In Home Assistant, open **Settings → Devices & services** and find the newly discovered **ESPHome** device.
2. Select **Configure** and follow the prompts.
3. [Allow Home Assistant actions](/getting-started/home-assistant-actions) so the panel can control your devices. Then tap **Done** on the panel when it prompts you.

If it doesn’t appear, [add the panel by address](/getting-started/troubleshooting#home-assistant-doesn-t-discover-the-device).

## 4. Try your first control {#configure-your-panel}

<span id="confirm-it-works"></span>

Open the address shown on your panel in a browser. [Add one light or switch](/features/setup#set-up-your-first-controls), then tap the new card to check that the device responds.

## Other installation options

<span id="having-unreliable-wifi-on-a-p4-panel"></span>

- [Recover a panel that keeps losing WiFi](/getting-started/troubleshooting#a-p4-panel-has-unreliable-wifi).
- [Install with ESPHome Device Builder](/getting-started/manual-esphome-setup) for custom firmware or a supported Ethernet-only build.

<span id="updating-from-firmware-older-than-v2-15-0"></span>

**Updating a panel older than v2.15.0?** Save a backup under **System → Backup**. Install v2.15.0 first and let it start once with your saved layout. This imports the layout before you [update to a newer release](/settings/system#update-your-panel).
