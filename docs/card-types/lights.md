---
title: "Control Home Assistant Lights with EspControl"
titleTemplate: :title
description:
  How to use light cards on your EspControl panel for light switching, brightness, colour temperature, and colour presets.
---

# Lights {#control-home-assistant-lights-with-espcontrol}

Switch a light on or off, adjust brightness and colour temperature, or pick a colour from your panel.

## Set up a light card {#setting-up-a-light-card}

1. In **Layout**, choose an empty slot and select **Lights**.
2. Choose **Switch** for one-tap on/off or **All Controls** for dimming and colour options your light supports.
3. Select your light or enter its Home Assistant entity ID, such as `light.living_room`.
4. Save the card, select **Apply Configuration**, then try it on the panel.

Leave the label blank to use the name from Home Assistant. If the card shows the state but won’t control the light, check [Home Assistant actions](/getting-started/home-assistant-actions).

## All Controls

Tap the card to open the first visible tab. In **Layout**, choose a **Long press action** to change what happens when you hold the card for 0.4 seconds.

- **None** (default) keeps the normal tap behaviour with no separate shortcut.
- **Toggle light** switches the light on or off once without opening the controls.
- **Open all controls** opens the first visible tab.
- **Power**, **Brightness**, **Colour Temperature** and **Colour Presets** open the chosen tab directly.

Only tabs enabled in **Modal Settings** appear in the list. Hiding the selected tab resets the long press to **None**. Save the card and select **Apply Configuration**.

::: details Change the label below the card name or choose icons

Under **Card Settings → Supporting Information**, choose **Brightness** (the default), **Colour Temperature**, **Power state** or **Off**. Colour temperature appears when the light reports a Kelvin reading in that mode.

Use separate **Off Icon** and **On Icon** values, or leave them on **Auto** for the default bulb icons. The card lights up while Home Assistant reports the light is on.

:::

## Switch

Tap a **Switch** card to turn the light on or off. With **Long press action** set to **None** (the default), the panel sends the command as soon as you touch the card.

To dim the same light without adding another card, choose **Brightness** under **Long press action**, save the card and select **Apply Configuration**. A quick tap now switches the light when you lift your finger. Hold for 0.4 seconds to open the dimmer without switching the light. You can also choose **Open all controls**, **Power**, **Colour Temperature** or **Colour Presets**.

On both **Switch** and **All Controls**, a line along the bottom of the card shows how long to hold. Slide off the card before the line fills to cancel a configured shortcut.

## Brightness

![Light brightness card showing a lightbulb icon and dimmer fill bar](/images/card-light-brightness.png)

Brightness mode gives the card a vertical fill bar and shows the current percentage below the card name.

- Drag the fill bar to set brightness from 0 to 100 percent.
- Dragging to 0 turns the light off.
- The fill bar follows brightness changes made elsewhere in Home Assistant.

Use this when you want direct dimmer-style control from the panel.

## Colour Temperature

Colour Temperature mode controls the white temperature of a light and shows the current value in kelvin below the card name.

- Drag the fill bar to move between the configured minimum and maximum Kelvin values.
- The default range is **2000 K** to **6500 K**.
- The bottom of the slider is warmer; the top is cooler.

This mode needs a Home Assistant light that supports colour temperature. If a light only supports on/off or brightness, use **Switch**, **Brightness**, or **All Controls** without relying on the colour temperature tab.

## Lights vs Slider

Use **Lights** for light-specific controls. Use [Slider](/card-types/sliders) when you want a generic slider for a light or fan, especially fan speed control.
