---
title: Find Home Assistant Entities in EspControl
description: Add the optional EspControl companion integration to search for your Home Assistant lights, switches and other devices from the panel editor.
---

# Find devices in the panel editor

The optional [EspControl companion integration](https://github.com/jtenniswood/espcontrol-integration) adds automatic panel discovery and lets the panel configurator search for Home Assistant entities. It requires Home Assistant 2026.8 or newer and panel firmware with native entity search support.

## Install the companion integration

[Open EspControl in Home Assistant](https://my.home-assistant.io/redirect/hacs_repository/?owner=jtenniswood&repository=espcontrol-integration&category=integration). Confirm adding the repository if prompted, then choose **Install** in Marketplace or **Download** in HACS.

To add the repository manually, use `https://github.com/jtenniswood/espcontrol-integration`.

- On Home Assistant **2026.11 and later**, open **Settings → Marketplace → Add from link** and connect GitHub if prompted.
- On Home Assistant **2026.8 through 2026.10**, open **HACS → ⋮ → Custom repositories** and add the repository as an **Integration**.

Restart Home Assistant after downloading with HACS, or if Marketplace prompts you.

## Set up live search

1. Keep the panel connected through ESPHome and [allow Home Assistant actions](/getting-started/home-assistant-actions).
2. In **Settings → Devices & services**, confirm the discovered EspControl display. Open **Visit** on its device page to launch the panel configurator.
3. Open an entity field in a card or the clock bar to browse compatible entities. For example, a light field lists lights. Scroll through the areas or type a name, entity ID, device or area to filter the list.
4. Select a result to fill the field. If two entities in the same area have the same name, use the entity ID beneath the name to tell them apart.

Home Assistant uses the area assigned to the entity, then the area of its device. **No area** groups suggestions without a known area. Hidden and disabled entities stay out of the live list.

The configurator uses the panel’s existing Home Assistant connection. You can also choose remembered entities or enter an ID such as `light.kitchen` manually. If live results are missing, check that the integration is loaded, the panel is connected to ESPHome and Home Assistant actions are enabled.

When Marketplace or HACS offers an update, you can check what changed in the [integration release notes](https://github.com/jtenniswood/espcontrol-integration/releases).

## Search by room {#find-more-entities-or-narrow-results-by-room}

On a panel with room-aware search, assign the panel's ESPHome device to an area in Home Assistant. The entity picker starts in **This room** and shows that area's name. You can choose **All rooms** to include other areas and entities without an area. If the ESPHome device has no area, the picker uses the EspControl device's area if one is assigned. The picker starts in **All rooms** when it cannot determine a room.

Choose a suggestion or select **More results** to see more matches. When two entities share a name, check their device, area or entity ID before selecting one. Entering an exact entity ID manually is also available. Older firmware or companion versions start in the all-rooms view.

You can still enter an entity ID manually, including when Home Assistant is offline.
