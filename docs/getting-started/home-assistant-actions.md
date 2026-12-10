---
title: "Allow EspControl to Control Home Assistant Devices"
titleTemplate: :title
description:
  How to allow your EspControl touchscreen to perform Home Assistant actions so it can control lights, switches, and other devices.
---

# Allow EspControl to Control Home Assistant Devices

EspControl needs permission to call Home Assistant actions (like toggling lights, running scripts, changing media volume, or adjusting climate targets) on your behalf. Without this, the touchscreen can display read-only information but **cards won't be able to control your devices or request forecast data**.

Your display will prompt you to do this during first-time setup. Follow the steps below.

## Enable Actions

1. **Open Home Assistant** and go to **Settings > Devices & Services** and add the discovered device (if the device wasn't discovered, find its IP address and add it as an ESPHome device).

![Home Assistant discovering the EspControl device](/images/ha-actions-step-1.png)

2. **Find the ESPHome integration** and click on the top half (ESPHome > ), if you click on the number of devices, you'll end up on a different view.

![ESPHome integration showing connected devices](/images/ha-actions-step-2.png)

3. **Find your EspControl device** in the list. Click the **Configure** button (gear icon) next to it.

![EspControl device entry with configure button](/images/ha-actions-step-3.png)

4. **Check "Allow the device to perform Home Assistant actions"** and click **Submit**.

![Options dialog with the actions checkbox enabled](/images/ha-actions-step-4.png)

5. **Go back to your display** and tap **Done** on the setup screen. Your cards will now be able to control Home Assistant devices.

::: tip One-time setup
You only need to do this once per device. The setting persists across firmware updates and device restarts.
:::

## Search for Home Assistant entities

The optional [EspControl companion integration](https://github.com/jtenniswood/espcontrol-integration) adds automatic panel discovery and lets the panel configurator search for Home Assistant entities. It requires Home Assistant 2026.8 or newer and panel firmware with native entity search support.

1. Keep the panel connected through ESPHome in Home Assistant and enable actions using the steps above.
2. Add `jtenniswood/espcontrol-integration` to HACS as a custom **Integration** repository. Install **EspControl Integration** and restart Home Assistant.
3. In **Settings → Devices & services**, confirm the discovered EspControl display. Open **Visit** on its device page to launch the panel configurator.
4. Start typing an entity name when setting up a card or adding a clock bar sensor or weather item. Select the matching entity from the suggestions.

The configurator uses the panel's existing Home Assistant connection, so you do not need to paste a Home Assistant token. You can still enter an entity ID manually. If search fails, check that the companion integration is loaded, the panel is connected to ESPHome, and Home Assistant actions are enabled for that panel.

## What If I Skip This?

You won't be able to control any devices, it will be in a read-only state, and entities such as lights, switches, fans, scenes, scripts, helpers, covers, locks, media players, and climate devices won't do anything when tapped. Weather cards set to **Today's Forecast**, **Tomorrow's Forecast**, or **Daily Forecast** also won't be able to fetch the daily forecast.

## Device Not Showing Up?

If you don't see your EspControl device in the ESPHome integration, it may not have been added to Home Assistant yet. Head back to the [Install](/getting-started/install#add-to-home-assistant) guide to add it first.

## Send a tracked panel reminder

On compatible EspControl firmware, use **EspControl: Send panel reminder** in a Home Assistant automation. Select the panel, add a short message, set an expiry and give it a key such as `laundry`. The panel stays asleep unless you choose **Wake the display**. Scheduled screen-off, screen lock, setup, and higher-priority display activity can prevent presentation.

The panel must be allowed to perform Home Assistant actions so it can report receipt events. If you send another reminder with the same key to that panel, the newer display replaces the old reminder. To use the result in another automation, listen for the Home Assistant event `espcontrol_notification` and filter its data by the panel's `device_id` and your `message_key`. The status is one of:

| Status | Meaning |
| --- | --- |
| `sent` | Home Assistant passed the request to ESPHome. |
| `displayed` | The panel reported presenting the message. |
| `acknowledged` | Someone dismissed the message on the panel. |
| `expired` | The panel reported that the message's time elapsed. |
| `blocked` | The panel could not show or keep showing the message. |
| `superseded` | Another message replaced it. |
| `timed_out` | Home Assistant stopped waiting for a final event. |

Tracked reminders expire and aren't replayed after a restart. Use them for household reminders such as laundry or low supplies.
