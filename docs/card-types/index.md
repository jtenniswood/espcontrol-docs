---
title: "Home Assistant Card Types"
description:
  Quick reference for choosing the right EspControl card type for Home Assistant controls, sensors, local panel actions, and subpages.
---

<script setup>
import CardDirectory from '../.vitepress/theme/components/CardDirectory.vue'
</script>

# Card types

Cards are the tiles on your panel. Pick one to see how to set it up.

<CardDirectory>

## Choose a card

</CardDirectory>

To show a live value below a card name or wrap a long title, see [Supporting information](/features/setup#supporting-information).

## Which cards need an entity? {#entity-based-and-local-cards}

Most cards need a Home Assistant entity ID, such as `light.kitchen` or `media_player.living_room`. Select **Show entities** above to see what each card uses.

- **Trigger** sends an event to Home Assistant. **Webhook** sends an HTTP request directly to a URL.
- **Local Sensor** and **Local Action** use a sensor or callback on the panel. **Internal Switches** controls built-in relays on supported panels.
- **Date & Time**, **World Clock**, **Screen Lock**, **Screensaver** and **Subpage** can work without an entity. **Wifi Sharing** uses guest network details stored on the panel.

## Card modes {#grouped-card-types}

Some cards offer several modes. Choose a card on the setup page, then select the mode you need.

| Card | Modes |
|---|---|
| **Lights** | All Controls, Switch, Brightness, Colour Temperature |
| **Fans** | All Controls, Switch, Speed, Oscillation, Direction, Preset |
| **Action** | Scene, Script, Automation, Button, Input Button, Toggle Helper, Set Number, Set Number Helper, Option Select, Local Action |
| **Vacuum** | Status, Start / Stop, Dock, Pause / Resume, Spot Clean, Locate, Clean Area |
| **Lawn Mower** | Status, Start Mowing, Dock, Pause / Resume |
| **Alarm** | All Controls, Arm Away, Arm Home, Arm Night, Arm Vacation, Disarm |
| **Date & Time** | Clock, Date, Time & Date, World Clock |
| **Media** | All Controls, Speaker Group, Play/Pause, Previous, Next, Volume, Track Position, Now Playing, Cover Art, Media Content |
| **Cover** | All Controls, Position, Tilt, Toggle, Open, Close, Stop, Set Position |
| **Subpage** | Generic, Switch, Lights, Climate, Presence, Media, Alarm, Cover, Garage Door, Gate, Lock, Vacuum, Lawn Mower, Weather, Sensor, Camera / Image |

Older configurations may also show **Weather Forecast**. It is kept for compatibility and is now set up as a **Weather** card with **Tomorrow's Forecast** selected.

## Permissions

Cards that control Home Assistant need the panel to be allowed to perform Home Assistant actions. If a control card displays correctly but tapping it does nothing, check [Enable Actions](/getting-started/home-assistant-actions).

Read-only display cards such as Sensor, Presence, Date & Time, and current Weather state can still show information without sending control actions. Weather forecast modes also need Home Assistant actions permission because the panel asks Home Assistant for forecast data.
