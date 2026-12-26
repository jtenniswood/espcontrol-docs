---
title: Send a message to a card from Home Assistant
description: Show a temporary note below a card title, clear it early or use a Home Assistant template to display live information.
---

# Send a message to a card

Show **Turning off in 5 min** below a kitchen light's title without creating a helper. If the brightness changes from 80% to 65% while the message is showing, the card returns to **65%** when the message ends.

## Find the card and test the action

1. Open the [panel editor](/features/setup) and edit the card on the main page or inside a subpage.
2. Expand **Advanced**. If **Send test message** is disabled, save the card and reopen it.
3. Wake and unlock the display, close any popups and open the page containing the card. Choose **Send test message** in the editor. **Test message** appears for 10 seconds, then the usual card details return. If the screen sleeps during the test, the timer keeps running. This check works without Home Assistant and leaves existing messages in place.
4. Choose **Copy action YAML** for a 30-second example with the display and card names. **Copy** gives you just the Card ID.
5. In Home Assistant, open **Developer tools → Actions**, switch to YAML, paste the action and run it. You can also paste it into an automation action.

Use the name and ID from your own display in place of these examples.

```yaml
action: esphome.kitchen_display_set_card_sublabel
data:
  card_id: card_a8f24c91e7b34d02
  message: "Turning off in 5 min"
  duration: 300
```

The action only changes the text. Your automation handles switching off the light. Sending messages works with tap events disabled and with **Supporting Information** off.

## Find a card by name in Home Assistant

In **Developer tools → Actions**, choose your display’s **List message cards** action and run it with **cursor** set to 0.

```yaml
action: esphome.kitchen_display_list_message_cards
data:
  cursor: 0
```

Find the path you want, such as **Home / Kitchen / Lights [slot 2]**, and copy the matching `card_id` into **Set card sublabel**. If `next_cursor` has a number, use it as the cursor for the next group. Only saved cards with IDs and a message line appear. Save the layout if a card is missing. The ID keeps working after you rename or move the card.

## Replace or clear a message

Send another message to the same ID to replace the text and restart the timer. Set **duration** to a whole number of seconds from 1 to 86400, or use 0 to keep the message until you replace it, clear it or restart the display.

To clear it early, send an empty string.

```yaml
action: esphome.kitchen_display_set_card_sublabel
data:
  card_id: card_a8f24c91e7b34d02
  message: ""
  duration: 0
```

For a washing machine, use a template in your automation. Home Assistant evaluates it when the action runs. Run it again when the sensor changes to update the text.

```yaml
action: esphome.kitchen_display_set_card_sublabel
data:
  card_id: card_8ef12a4b0c39d651
  message: "{{ states('sensor.washing_time_remaining') }} mins left"
  duration: 60
```

## Show a heating boost after a tap

If your firmware supports outgoing card tap events, enable them for this example. Replace the display name, both copies of the ID and the script with your own. The script should start a timed boost and return immediately.

```yaml
alias: Show heating boost
triggers:
  - trigger: event
    event_type: esphome.card_tapped
    event_data:
      display: kitchen-display
      card_id: card_a8f24c91e7b34d02
actions:
  - action: script.start_heating_boost
  - action: esphome.kitchen_display_set_card_sublabel
    data:
      card_id: card_a8f24c91e7b34d02
      message: "Heating boost · 30 min"
      duration: 1800
```

## Which cards can receive messages?

Look for **Copy action YAML** on switches, lights, fans, thermostats, covers, locks, alarms, actions, triggers, sensors, weather readings, media controls, timers, subpage launchers and camera or image cards. Images show the message once the picture is ready. Full forecasts, Now Playing, cover art, clocks, calendars, flights, full QR tiles, system navigation and empty spaces have no message line. Messages stay on cards outside popups.

- A message takes one line and up to 64 UTF-8 bytes. Accented letters and other characters can use several bytes. Long lines end in dots if space runs out.
- Each display holds up to eight active messages, including hidden pages. Timers start on receipt and continue offline. Messages never open a page, wake the display or unlock it.
- Moving, resizing, renaming or restoring a saved card keeps its ID. Copies have new IDs, including the cards inside copied subpages. Deleting a card discards its message.
- If you request a response, check **status**. A successful call returns `ok`. For `unknown_card`, check the display and copy the saved ID again. For `storage_full`, clear another message or wait for one to expire. Invalid text or durations leave the previous message in place.
