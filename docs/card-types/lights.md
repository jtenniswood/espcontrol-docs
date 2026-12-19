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

In **Layout**, edit a **Lights** card and set **Type** to **All Controls**. Under **Tap action**, choose how to use the card.

- **Open controls** (default) opens the light controls when you tap the card.
- **Toggle light** switches the light on or off when you release a quick tap. Hold the card for about half a second to open the controls without switching the light.

With **Toggle light** selected, choose a **Long press action**. **Open all controls** opens the first visible tab. To go straight to a specific tab, choose **Power**, **Brightness**, **Colour Temperature** or **Colour Presets**. For example, choose **Brightness** to use a tap for power and a hold for dimming. The other tabs are still available.

Only tabs enabled in **Modal Settings** appear in the list. If you hide the selected tab, the long press returns to **Open all controls**. Save the card and select **Apply Configuration**.

::: details Change the label below the card name or choose icons

Under **Card Settings → Supporting Information**, choose **Brightness** (the default), **Colour Temperature**, **Power state** or **Off**. Colour temperature appears when the light reports a Kelvin reading in that mode.

Use separate **Off Icon** and **On Icon** values, or leave them on **Auto** for the default bulb icons. The card lights up while Home Assistant reports the light is on.

:::

## Switch

In **Switch** mode, the panel sends the on/off command as soon as you touch the card. Sliding away won't cancel it. The card lights up when Home Assistant reports that the light is on.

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
