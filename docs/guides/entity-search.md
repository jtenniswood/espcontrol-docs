---
title: Find Home Assistant Entities in EspControl
description: Add the optional EspControl Assistant integration to search for your Home Assistant lights, switches and other devices from the panel editor.
---

# Find devices in the panel editor

[EspControl Assistant](https://github.com/jtenniswood/espcontrol-assistant) adds automatic panel discovery and lets the panel configurator search for Home Assistant entities. Live search requires panel firmware with native entity search support.

## Install EspControl Assistant {#install-the-companion-integration}

The [Home Assistant Marketplace](https://www.home-assistant.io/integrations/marketplace/) is available in Home Assistant **2026.11 and later**.

[Open EspControl Assistant in the Marketplace](https://my.home-assistant.io/redirect/marketplace_repository/?owner=jtenniswood&repository=espcontrol-assistant&category=integration). You can also open **Settings → Marketplace → Add from link** and enter `jtenniswood/espcontrol-assistant`. Connect GitHub if prompted, then open the repository and select **Install**.

Restart Home Assistant if the Marketplace prompts you.

## Set up live search

1. Keep the panel connected through ESPHome and [allow Home Assistant actions](/getting-started/home-assistant-actions).
2. In **Settings → Devices & services**, confirm the discovered EspControl display. If it doesn't appear, choose **Add integration → EspControl Assistant** and enter the display's device ID and network address. Open the display under **EspControl Assistant** and select **Visit** to open the panel configurator.
3. Open an entity field in a card or the clock bar to browse compatible entities. For example, a light field lists lights. Scroll through the areas or type a name, entity ID, device or area to filter the list.
4. Select a result to fill the field. If two entities in the same area have the same name, use the entity ID beneath the name to tell them apart.

Home Assistant uses the area assigned to the entity, then the area of its device. **No area** groups suggestions without a known area. Hidden and disabled entities stay out of the live list.

The configurator uses the panel’s existing Home Assistant connection. You can also choose remembered entities or enter an ID such as `light.kitchen` manually. If live results are missing, check that the integration is loaded, the panel is connected to ESPHome and Home Assistant actions are enabled.

If you use legacy firmware that asks for a catalog pairing token, sign in to Home Assistant as an administrator to pair the display or issue a new token.

Marketplace updates appear under **Settings → Updates**. See what changed in the [EspControl Assistant release notes](https://github.com/jtenniswood/espcontrol-assistant/releases).

## Browse entities across rooms {#find-more-entities-or-narrow-results-by-room}

The entity picker lists compatible entities from every Home Assistant area, including entities without an area. Type an area name to find matches in that room.

Choose a suggestion or select **More results** to see more matches. When two entities share a name, check their device, area or entity ID before selecting one. Entering an exact entity ID manually is also available.

You can still enter an entity ID manually, including when Home Assistant is offline.
