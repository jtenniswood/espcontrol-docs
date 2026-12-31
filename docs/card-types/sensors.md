---
title: "Home Assistant Sensor Cards"
description:
  How to display live readings, durations, text, or icon states from Home Assistant on EspControl.
---

# Sensor

Put a reading such as room temperature, humidity or battery level on your panel. For readings from the panel itself, use a [Local Sensor](/card-types/local-sensors).

![Sensor card showing 0 kph wind speed](/images/card-sensor.png)

To find power, energy, water or gas readings, [discover energy cards](/card-types/power#discover-energy-cards). For a live diagram of solar, grid, battery and home power, use the [Power card](/card-types/power).

## Set Up a Sensor Card

1. In **Layout**, choose an empty slot and select **Sensor**.
2. Keep **Source** on **Home Assistant** and choose **Numeric** for a reading. Select your sensor or enter its ID, such as `sensor.living_room_temperature`.
3. Save and select **Apply Configuration**. Check the reading on the panel.

Choose a different type for a duration, text or a status icon.

| Type | What it shows |
|---|---|
| **Numeric** | A live number, optional unit, and label. **Large Sensor Numbers** is available on Large cards. |
| **Time** | A compact duration such as `36m` or `1h 30m`. Leave **Incoming Value Unit** on Auto unless the entity does not report a usable unit. |
| **Text** | The live state beside a chosen icon. Supports Home Assistant `input_text` helpers. Advanced settings can replace up to two raw states with friendlier text. |
| **Icon** | A normal and optional active icon for a status-style sensor. |

Choose **Lit When Active** when an active status should use the on colour. It is not available for Time cards. Numeric cards treat values above zero as active; Text and Icon cards follow recognised Home Assistant active states.

## Show a trend graph

For a numeric Home Assistant sensor, open **Card Settings**, select **Line** or **Bars** under **Graph** and save the card. Leave **Graph** set to **Off** to show only the reading and label.

- **Time span** sets how much history fits on the card. Choose **1 hour** for one-minute samples, **6 hours** for five-minute samples, or **24 hours** for twenty-minute samples.
- **Graph colour** follows the reading colour automatically. Choose **Custom** to pick a different colour.
- **Graph scale** adjusts to the values by default. Choose **Fixed** and enter a minimum and maximum to compare readings against the same range over time. Values beyond the range appear at the edge of the graph. The number still shows the actual reading.

A small card shows a trend line or bars between the reading and its label. For scale and time labels, use a card at least two columns wide and two rows tall. The right edge is the latest reading. If the graph is missing, shorten a long label or turn off **Large Sensor Numbers** to free up space.

### Where the graph data comes from

The editor uses sample readings to show the selected graph style, scale and time span. On the display, the number and the rightmost point follow the live sensor.

With the matching **EspControl integration** installed alongside ESPHome, the panel requests past readings from Home Assistant History when it connects or the layout changes. Home Assistant sends up to 72 samples per graph over the existing ESPHome connection. The panel checks again about every five minutes. You do not need to enter a Home Assistant token on the display.

The integration also samples each requested sensor once a minute, even if the panel disconnects. It keeps up to 24 hours of readings in Home Assistant’s memory. This lets the panel recover recent readings on reconnect when History is delayed. If a value has stayed steady, the graph can show it back to the time Home Assistant says it last changed.

Sampling starts with the first graph request. It stops when no linked panel has requested that sensor for the selected time span. The integration can track 128 distinct sensors at once. Restarting Home Assistant clears these in-memory samples. Older gaps can only be filled if History later supplies the missing readings.

Keep the panel linked in both integrations and make sure the sensor has data in Home Assistant’s **History** view. Home Assistant must be able to reach its own History endpoint locally. For direct HTTPS installations, configure a trusted internal HTTPS URL. The panel clock needs to be synchronised.

The panel keeps collecting live readings while you view other pages. These fill any gaps in the integration’s response and work even without the companion. A new graph with no history starts with a dot and space for five intervals. Wait one interval for the first line segment. Gaps remain where neither source has a reading. Restarting the panel or reloading its configuration clears local samples and prompts another history request.

## Conditional Colours

Open **Background > Colour** on a Home Assistant Sensor card and select **Conditional**. Numeric cards offer a **Thresholds** mode. Enter a lower and upper threshold in the sensor's reported units and pick a colour for each range. Both boundaries belong to the middle range. For example, set 35 and 65 on a humidity sensor, with red outside that range and green within it. Select **Static** and save to use the card’s regular colours.

Choose **Advanced rules** to build up to eight ordered conditions on Numeric, Text, Time, or Icon cards. Leave **Colour entity** empty to use the displayed sensor, or choose a different Home Assistant entity to control the colour. The first matching rule sets the background. **Default colour** lets you use the card’s regular background, the current theme’s sensor background, or a separate custom colour when no rule matches.

Open **Test your conditions** in either mode to preview the card and see which range or rule matches your sample. The sample stays in the editor and leaves saved settings and Home Assistant states untouched.

| Example | Rules |
|---|---|
| Signed power | Below 0 → green. Above 0 → red. Zero uses the normal colour. |
| Battery charge and discharge | Show the battery percentage and choose the power-flow sensor as the **Colour entity**. Set below `-1000` to red, `-1000` through `-1` to yellow, and above 0 to green. With separate charge and discharge sensors, use a Home Assistant template sensor that reports positive flow when charging, negative flow when discharging, and zero when idle. |
| Dryer status | Set **State equals** to `running` and choose a highlight colour. Add a rule for each other state that counts as running. The rule reads the Home Assistant state even when the card displays a translated label. |
| Colour from Home Assistant | Choose a **Colour entity** and add **Use reported colour**. A template sensor can return a six-digit RGB colour such as `#FF0000`. |

Numeric rules use the live reading before display rounding or duration formatting. Use **Exactly** for a numerical match, **State equals** for an exact raw state, or **State equals (ignore case)** to ignore differences in capitalization and surrounding whitespace. Conditional colours take precedence over **Lit When Active**. Add an **Unavailable** rule if missing data needs its own colour. The new display modes, default colours, and matching options require updated panel firmware.

## Useful Details

- A Time card needs a value in days, hours, minutes, seconds, milliseconds, or microseconds. You can select the unit manually when Auto cannot identify it.
- Icon cards show a dimmed dash while waiting for a reading or when the entity is unknown or unavailable. Their chosen icons return when valid data arrives. Door/Window and Presence cards use the same treatment, so missing data never looks like a confirmed closed or clear state.
- Numeric and Time cards show a placeholder for unknown, unavailable, or invalid values.
- Text values wrap and preserve line breaks. Turn on **Interpret Escaped Line Breaks** if your Home Assistant value uses the literal sequence `\n` between lines. Use `\n\n` to leave a blank line between two paragraphs. Drag the card corner to make more space. Available sizes depend on the display grid and surrounding cards.
- Changes made in Home Assistant update the panel automatically.
- To show a device-local sensor, change **Source** to **Local Sensor** and follow the [Local Sensor](/card-types/local-sensors) setup.

| Example entity | Suggested type |
|---|---|
| `sensor.living_room_temperature` | Numeric |
| `sensor.ups_battery_runtime` | Time |
| `binary_sensor.laundry_running` | Icon |
| `text_sensor.washing_machine_status` | Text |
