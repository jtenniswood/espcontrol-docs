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

## Send a notification to the panel

On a display with notification support, open **Developer Tools > Actions** in Home Assistant and search for the display’s ESPHome actions. Choose the action, fill in its fields, and select **Perform action**. The same actions are available when editing an automation in the Home Assistant UI.

Set the display’s default duration and image fit under [Screen > Display > Notifications](/settings/display#notifications). To try the default duration, choose the action ending in `send_notification`. Here is the same action in YAML, using `hall_panel` as the example ESPHome device name.

```yaml
action: esphome.hall_panel_send_notification
data:
  title: "Laundry"
  message: "The washing machine has finished."
  message_id: "laundry-done"
```

### Notification actions

| Action suffix | Fields |
| --- | --- |
| `send_notification` | `title`, `message`, `message_id` |
| `send_expiring_notification` | `title`, `message`, `message_id`, `timeout` |
| `send_image_entity_notification` | `entity_id` |
| `send_image_entity_notification_with_title` | `entity_id`, `title` |
| `send_image_entity_notification_with_caption` | `entity_id`, `title`, `message` |
| `send_image_url_notification` | `image_url`, `title`, `message` |
| `send_image_notification` | `image_url`, `title`, `message`, `image_sizing`, `message_id` |
| `send_expiring_image_notification` | `image_url`, `title`, `message`, `image_sizing`, `message_id`, `timeout` |

- Use `timeout` in seconds to override the display’s default for one notification. For example, `5` shows it for five seconds and `0` keeps it visible until dismissed.
- For an image or camera entity, enter its ID, such as `image.front_door` or `camera.front_door`. Use the title-only action if you only want a heading. Images are sized automatically. JPEGs from an entity can show a small preview before sharpening.
- For an image URL, use an HTTP or HTTPS URL the display can reach, or a path on the configured Home Assistant artwork server such as `/local/front-door.jpg`. For a protected camera URL, use the current `entity_picture` path with its token.
- The entity actions and `send_image_url_notification` use the display’s saved **Image fit**. For an action with `image_sizing`, enter `fit` to show the whole image or `fill` to fill the frame. Use an empty string (`""`) for an unused title, message, or message ID when the action asks for one.

The panel prepares URL images and entity previews within 640 × 360 pixels in landscape or 360 × 640 in portrait. Use a smaller JPEG to shorten the download. The title and message appear at the bottom left and can scroll when needed. You can dismiss the popup while its image is loading.

If an alarm is open, the notification waits for the alarm controls to close before its timeout starts. Sending a new notification replaces the current popup and cancels any image still loading.

Tap the popup or **Back** on the display to dismiss a notification. When the panel has permission to perform Home Assistant actions, manual dismissal emits `esphome.notification_acknowledged` and auto-dismissal emits `esphome.notification_expired`. Each event includes `device_name` and `message_id`.

## Device Not Showing Up?

If you don't see your EspControl device in the ESPHome integration, it may not have been added to Home Assistant yet. Head back to the [Install](/getting-started/install#add-to-home-assistant) guide to add it first.
