---
title: Card tap events
description: Run a Home Assistant automation when you tap an interactive card on an EspControl panel.
---

# Card tap events

A tap on a kitchen light can toggle the light and start a timer in Home Assistant. The card keeps its usual action. Home Assistant can listen for the tap even when the action only opens controls or a subpage.

## Turn on events for one panel

1. [Allow Home Assistant actions](/getting-started/home-assistant-actions) for the panel.
2. Open the panel’s [setup page](/features/setup) and go to **System > Services > Home Assistant**.
3. Turn on **Send card tap events to Home Assistant**. This switch starts off and covers all interactive cards on the panel, including subpage launchers and controls inside subpages.
4. In **Layout**, edit the card you want to use and choose **Copy card ID**. Save new cards before using their IDs in automations.

## Check the event

In Home Assistant, open **Developer Tools > Events**. Under **Listen to events**, enter `esphome.card_tapped` and choose **Start listening**. Tap the card on the physical panel.

For example, a switch card controlling a kitchen light might send the following event.

```yaml
event_type: esphome.card_tapped
data:
  display: kitchen-display
  card_id: card_3123456789abcdef
  card_type: switch
  label: Kitchen
  entity_id: light.kitchen
  page: Main
  slot: "1"
```

Filter on **card_id**. The ID stays with the card when you rename, move or resize it, turn events off and on, or restore a backup. Copies get new IDs. If two panels share a restored layout, include **display** to choose one panel. Use the value from the event.

The label, page and slot help identify the card. A slot is local to its page. Cards without a Home Assistant entity omit `entity_id`.

## Start a timer from a tap

Create a Timer helper called **Kitchen light** in Home Assistant, or use an existing timer. In **Settings > Automations & scenes**, create an automation and choose **Event** as its trigger. Enter `esphome.card_tapped` as the event type. In the event data, enter `card_id: card_3123456789abcdef` with your own ID. Add the **Timer: Start** action and choose your timer.

The equivalent YAML starts a five-minute timer on every tap of that card. Replace both the card ID and timer entity with yours. Starting the timer alone does not turn the light off when it finishes.

```yaml
alias: Start kitchen timer on tap
triggers:
  - trigger: event
    event_type: esphome.card_tapped
    event_data:
      card_id: card_3123456789abcdef
actions:
  - action: timer.start
    target:
      entity_id: timer.kitchen_light
    data:
      duration: "00:05:00"
```

## Which taps count?

- Tapping a control, opening its details or entering a subpage sends one event. For actions that ask for confirmation, cancelling sends nothing.
- Informational cards such as sensors and forecasts never send tap events. Adjusting a slider, using controls inside a popup, swiping, waking the panel or changing an entity from Home Assistant also sends nothing.
- [Trigger cards](/card-types/buttons) still send `esphome.push_button_pressed` independently. With tap events enabled they send both event types. Listen for just one to avoid running an automation twice.

If you see no events, check the switch and the panel’s Home Assistant connection and action permission. Test a switch card on the physical display. Taps while disconnected are discarded. If events arrive but an automation stays idle, compare its event data with the actual ID, especially after duplicating or recreating a card.
