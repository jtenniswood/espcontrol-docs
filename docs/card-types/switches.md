---
title: "Home Assistant Switch Cards"
description:
  How to use switch cards on your EspControl panel to control Home Assistant entities.
---

# Switch

Tap once to turn a device or helper on or off. Use this for a light, fan, smart plug or other device you can toggle in Home Assistant.

## Set up a switch card {#setting-up-a-switch-card}

1. In **Layout**, choose an empty slot and select **Switch**.
2. Choose the device in **Entity** or paste its Home Assistant ID, such as `switch.garden_lights`.
3. Save the card and select **Apply Configuration**. When the panel comes back, tap the card to check it works.

The card uses the name from Home Assistant and picks an icon for you. Edit the **Label**, **Off Icon** or **On Icon** to customise it. For dimming or colour controls, choose a [Lights card](/card-types/lights).

![Switch card showing a Heater icon](/images/card-toggle.png)

## How It Works on the Panel

- The panel sends the toggle command to Home Assistant as soon as you touch the card. Holding your finger down or lifting it won't toggle the switch again. Sliding away won't cancel the command.
- With **Confirmation Required** enabled, the panel waits until you lift your finger. It asks for confirmation when turning the device on, off or both, depending on your settings.
- The card lights up when Home Assistant reports an active state such as `on`, `open`, `opening`, `closing`, `playing`, `home`, or `unlocked`.
- If the entity is changed somewhere else, such as in Home Assistant or by an automation, the card updates to match.

## Toggle Confirmation

Use **Confirmation Required** for important devices such as 3D printers, heaters, pumps, or anything you do not want to change with an accidental tap.

When enabled, the card shows three extra fields:

- **When** - choose whether the popup appears when turning the entity off, on, or both.
- **Message** - the text shown in the confirmation popup.
- **Confirm Button** - the button that allows the change.
- **Cancel Button** - the button that leaves the entity unchanged.

The **When** field defaults to **Off**, so the popup appears when turning an active device off.

## Active State Display

Switch cards always have separate **Off Icon** and **On Icon** settings. The on icon is used while Home Assistant reports the entity as active.

Switch cards can also show an active display while the entity is active:

- **Numeric** - show a live sensor value instead of the icon. You can set the sensor entity, unit, and decimal precision.
- **Text** - show a live text state instead of the card label, capitalising each word and preserving line breaks.

When the entity is not active, the card goes back to its normal off icon and label.

::: info Requires Home Assistant actions
Switch cards send Home Assistant actions from the panel. If tapping a card does nothing, check [Enable Actions](/getting-started/home-assistant-actions).
:::
