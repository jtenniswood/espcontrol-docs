---
title: "Allow EspControl to Control Home Assistant Devices"
titleTemplate: :title
description:
  How to allow your EspControl touchscreen to perform Home Assistant actions so it can control lights, switches, and other devices.
---

# Enable actions {#allow-espcontrol-to-control-home-assistant-devices}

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
2. Add `jtenniswood/espcontrol-integration` to HACS as a custom **Integration** repository. Install the latest numbered release of **EspControl Integration** and restart Home Assistant.
3. In **Settings → Devices & services**, confirm the discovered EspControl display. Open **Visit** on its device page to launch the panel configurator.
4. Open an entity field in a card or the clock bar to browse compatible entities. For example, a light field lists lights. Scroll through the areas or type a name, entity ID, device or area to filter the list.
5. Select a result to fill the field. If two entities in the same area have the same name, use the entity ID beneath the name to tell them apart.

Home Assistant uses the area assigned to the entity, then the area of its device. **No area** groups suggestions without a known area. Hidden and disabled entities stay out of the live list.

The configurator uses the panel's existing Home Assistant connection, so you do not need a Home Assistant token. Without the companion integration, you can still choose remembered entities or enter an ID such as `light.kitchen` manually. If live results are missing, check that the integration is loaded, the panel is connected to ESPHome and Home Assistant actions are enabled.

When HACS offers an update, you can check what changed in the [integration release notes](https://github.com/jtenniswood/espcontrol-integration/releases).

## What If I Skip This?

You won't be able to control any devices, it will be in a read-only state, and entities such as lights, switches, fans, scenes, scripts, helpers, covers, locks, media players, and climate devices won't do anything when tapped. Weather cards set to **Today's Forecast**, **Tomorrow's Forecast**, or **Daily Forecast** also won't be able to fetch the daily forecast.

## Device Not Showing Up?

If you don't see your EspControl device in the ESPHome integration, it may not have been added to Home Assistant yet. Head back to the [Install](/getting-started/install#add-to-home-assistant) guide to add it first.

### Find more entities or narrow results by room

On a panel with room-aware search, assign the panel's ESPHome device to an area in Home Assistant. The entity picker starts in **This room** and shows that area's name. You can choose **All rooms** to include other areas and entities without an area. If the ESPHome device has no area, the picker uses the EspControl device's area if one is assigned. The picker starts in **All rooms** when it cannot determine a room.

Choose a suggestion as soon as it appears, or select **More results** to see additional matches. When two entities share a name, check their device, area or entity ID before selecting one. Entering an exact entity ID manually is also available. Older firmware or companion versions start in the all-rooms view.

You can still enter an entity ID manually, including when Home Assistant is offline.
