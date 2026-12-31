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

## What If I Skip This?

You won't be able to control any devices, it will be in a read-only state, and entities such as lights, switches, fans, scenes, scripts, helpers, covers, locks, media players, and climate devices won't do anything when tapped. Weather cards set to **Today's Forecast**, **Tomorrow's Forecast**, or **Daily Forecast** also won't be able to fetch the daily forecast.

## Device Not Showing Up?

If you don't see your EspControl device in the ESPHome integration, it may not have been added to Home Assistant yet. Head back to the [Install](/getting-started/install#add-to-home-assistant) guide to add it first.

## Send a quiet notification

With compatible P4 firmware and the EspControl companion integration, choose **Send a notification message** in Home Assistant and select the panel's notification entity. Short text appears on an awake, unlocked panel for eight seconds. A sleeping, locked, or busy panel skips the notice. For an explicit wake, expiry, or acknowledgement, use a panel reminder.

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

For a reminder that should survive a restart, turn on **Keep until dismissed or expired** in the action. Home Assistant keeps up to six retained reminders per panel and presents one at a time. Sending the same key updates the saved reminder. On reconnect, Home Assistant retries pending reminders with their original expiry. Acknowledged and expired reminders are removed. One-off reminders aren't replayed.

Retained reminders are saved in Home Assistant's private configuration storage. Removing the EspControl panel integration entry deletes its queue. Use reminders for household tasks such as laundry or low supplies.
