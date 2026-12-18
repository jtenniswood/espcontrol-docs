---
title: "Home Assistant Fan Cards"
description:
  How to use fan cards on your EspControl panel to control Home Assistant fan entities.
---

# Fans

Start with **All Controls** for a fan you already control in Home Assistant. The panel shows the options that fan supports.

## Set up a fan card {#setting-up-a-fan-card}

1. In **Layout**, choose an empty slot and select **Fans**.
2. Leave **Type** on **All Controls** and select the **Fan Entity**, or enter an ID such as `fan.bedroom`.
3. Save and select **Apply Configuration**. Tap the card on the panel to try it.

Keep the default name and icon to start. Choose **Switch** for one-tap power or **Speed** for a slider you can drag straight on the card.

## Fan Types

| Type | What it does | Home Assistant support needed |
|---|---|---|
| **All Controls** | Opens a large modal with power, speed, preset, oscillation, direction, and an optional separate-light tab. Unsupported tabs are hidden automatically. | The relevant fan features exposed by the integration |
| **Switch** | Turns the fan on or off and shows active state. | Basic `fan.turn_on` and `fan.turn_off` support |
| **Speed** | Sets fan percentage from 0 to 100. | Percentage speed support |
| **Oscillation** | Toggles oscillation. | Oscillating support |
| **Direction** | Switches fan direction. | Direction support |
| **Preset** | Shows available preset modes and sends the selected preset. | `preset_modes` support |

## How It Works on the Panel

- **All Controls** keeps the configured label on the tile, or the Home Assistant friendly name when the label is blank. Tapping it opens a full-screen fan view with Power, Speed, Preset, Oscillation, Direction, and an optional Light tab. The panel hides tabs that the selected fan or configured light do not support.
- In **All Controls**, choose **Supporting Information → Speed**, **Preset**, or **Power state** below the card name. **Speed** is the default. Choose **Off** to hide the line.
- **Switch** behaves like a fan-specific Switch card with separate off and on icons.
- **Speed** shows the current percentage below the card name. The value follows the slider as you drag and updates when Home Assistant reports a change.
- **Oscillation** shows and toggles the current oscillation state.
- **Direction** sends the supported direction change for the fan integration.
- **Preset** shows the current preset below the card name and opens a picker with the modes Home Assistant reports.

Not every Home Assistant fan integration supports every feature. If a control does not appear to do anything, check the fan entity in Home Assistant and confirm the integration exposes that capability.

## All Controls Tabs

All Controls includes a **Visible Tabs** setting. Use it to reorder tabs or turn off controls you do not want on the device. The device still checks the fan entity at runtime, so unsupported tabs stay hidden even if they are enabled in the card settings.

If your fan has a separate light in Home Assistant, open **Optional Light** in the modal settings and select its `light.*` entity. The Light tab is added automatically, can be moved to any position in **Visible Tabs**, and can be turned off there without removing the saved entity. It provides on/off control only.

::: info Requires Home Assistant actions
Fan cards send Home Assistant fan actions from the panel. If tapping or dragging a card does nothing, check [Enable Actions](/getting-started/home-assistant-actions).
:::
