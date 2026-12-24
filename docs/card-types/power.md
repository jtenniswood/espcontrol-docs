---
title: "Power Dashboard"
description: Choose energy summaries for your EspControl dashboard and follow live power and today’s energy use and costs.
---

# Power

A Power card shows one reading. Tap any of your Power cards to open the same read-only dashboard when they share a source. Use **Home** and **Grid** to see how much power the house needs and whether you're buying or exporting electricity. Add other cards for the readings you check most often.

## Discover energy cards

1. Connect [live search](/guides/entity-search). In **Layout**, choose an empty space on the dashboard or a subpage. Select **Discover energy cards**.
2. If EspControl Assistant can read your Home Assistant Energy dashboard, the picker shows summaries with your current readings. Choose one or more cards. Each check mark shows a selection. Select a card again to remove the check mark.
3. Choose **Add cards**. The editor places the cards in empty spaces, starting where you opened the picker. If you run out of room, select fewer cards. Use **All cards** to go back without adding anything.
4. Check the layout and select **Apply Configuration**. Tap any of the new cards on the panel to open the dashboard.

![The Energy picker with sample Home Assistant readings and two cards selected](/images/energy-summaries.png)

New cards follow the display theme. To [choose colours](#choose-colours) for a card, edit it and open **Custom Colours**.

Only summaries with usable readings appear. For a missing summary, check the meters in Home Assistant and allow time for statistics to arrive. You can also choose **Power** from **All cards** to set up a summary manually.

### Browse individual meters

Select **Browse individual meters** for a single Home Assistant sensor. This list opens directly when the Energy dashboard is unavailable or your integration only supports live search.

![Suggested home, solar, grid and battery meters and the individual sensor list](/images/energy-card-picker.png)

Choose **Review Power card** to start with suggested live meters. The editor looks at names, entity IDs and units. If several meters match, choose the right one in the editor. Check both power directions before saving.

For a separate [Sensor card](/card-types/sensors), filter **Individual sensors** by Power, Energy, Utilities or Levels. Search by name, area, ID or unit. Select a reading to review its label and unit, then save and apply the configuration. These cards keep the sensor's own reporting period. For today's water use, choose a daily sensor.

## Use your Home Assistant Energy dashboard

1. Set up the meters you use in [Home Assistant Energy](https://www.home-assistant.io/docs/energy/). Add live power sensors if you want to see the flow diagram.
2. Connect [EspControl Assistant](/guides/entity-search). Use a version that provides the **Energy dashboard** sensor on your panel's device.
3. In **Layout**, choose an empty space on the home screen or a subpage. Select **Power** and choose your panel's **Energy dashboard** sensor.
4. Under **Show on card**, choose a reading. Check the label, save and select **Apply Configuration**. A single space works. Widen the card for longer captions.

| Summary | What the card shows |
|---|---|
| Home | Household power and current activity |
| Solar | Power generated now and today's production in kWh |
| Grid | Power and the direction of exchange |
| Battery | Charge level and activity, or power if no level sensor is configured |
| Energy cost | Today's import cost minus export credit, with yesterday's net cost for comparison |
| Self-sufficiency | The share of today's household use left after subtracting grid imports |
| Low-carbon | Grid electricity from non-fossil sources today, in kWh |
| Water | Litres used today |
| Gas | Cubic metres used today |

![Nine example Power cards on a simulated compact screen](/images/power-summaries.png)

A single-width card uses shorter captions. **Self-supply** means self-sufficiency, and **500 W in** means the battery is charging at 500 W. Widen the battery card to see the full activity label.

If live power is missing, the first four summaries can show today's consumption, generation, imports or charging instead. Look for **kWh** and the daily caption. The panel keeps missing readings separate from measured zeroes.

## Read the diagram

When the clock bar is on, the title appears to the left of the time. On smaller displays it may shorten to **Power**. Closing the dashboard restores the previous label. With the bar off, the diagram uses the extra space.

With an Energy dashboard sensor, tap the lightning bolt for **Live** or the calendar for **Today**. A filled circle marks the selected view.

**Live** shows solar generation at the top, the house on the right, the grid on the left and the battery at the bottom. Follow the moving dots to see where power is going. Motion stops when you leave Live or power stops flowing.

- Dots moving away from the grid mean you’re importing electricity. Dots moving towards it mean you’re exporting.
- Dots moving towards the battery mean it’s charging. Dots moving away mean it’s discharging. The battery ring and percentage show the charge level. If the level is unavailable, the circle shows battery power in W or kW instead.

The ring and icon of each source supplying power use the screen’s **Active Colour**. Its lines and moving dots use the same colour. When the flow reverses, the highlight moves to the new source. A circle turns grey when its power rounds to **0 W**.

With a **solar surplus**, the panels produce 3.28 kW. The home uses 1.62 kW and 1.16 kW goes to the grid. The rest charges the battery, currently at 72%.

<video controls muted loop playsinline preload="none" width="480" height="480" poster="/images/power-export.png" aria-label="Solar power flows to the home, battery and grid in the dark theme">
  <source src="/images/power-solar-charging.mp4" type="video/mp4">
  <a href="/images/power-solar-charging.mp4">Watch the solar charging example</a>
</video>

In this **grid import** example, the home needs 1.86 kW. The grid supplies 1.1 kW and the battery supplies the rest. The grey sun shows that solar panels are producing 0 W.

![The grid and battery supply the home in the light theme with the clock bar off](/images/power-import.png)

These software previews use sample readings and a simulated compact panel. On wider five-column panels, extra readings sit beside the diagram. Use **Back** to return.

The diagram estimates how power moves between meters. When more than one route is possible, it assigns solar to the house first, then to charging and finally to export. Flows of 1 W or less count as idle.

## Check today’s totals

Tap the calendar to see up to four readings. With all four available, you can check how much electricity you used, how much your panels generated, how much of your demand you covered yourself and what you spent.

![Home use, solar production, self-supply and net electricity cost for today](/images/power-today.png)

**Self-supply** shows the share of household use left after subtracting grid imports. Charging a battery from the grid can reduce this figure. **Net cost** subtracts export credit from import cost. A negative amount means you earned more from exports than you spent on imports.

If a reading is missing, the panel can show grid, battery, low-carbon, water or gas totals in its place. Fewer readings get more space. For a reading you always want to see, add its own Power card. Open Home Assistant Energy for history and the full breakdown.

Daily totals use completed hours and can lag behind Live. They may be unavailable just after midnight. If only daily readings are available, the dashboard opens on **Today**.

Low-carbon readings need hourly data from a single Electricity Maps region. Gas readings need a volume meter.

## Choose colours

Choose the default flow colour under [Screen > Appearance > Active Colour](/features/appearance#active-colour). In **Live**, only sources supplying power use this colour. Other circles and summary cards follow the neutral theme.

To set a colour for one part, edit a Power card and open **Custom Colours**.

1. Under **Colour for**, choose **Home**, **Solar**, **Grid** or **Battery**. With an Energy dashboard sensor you can also choose **Energy cost**, **Self-sufficiency**, **Low-carbon**, **Water** or **Gas**.
2. Pick a swatch or use the eyedropper to choose a custom colour. Repeat for any other readings you want to highlight.
3. Save the card and select **Apply Configuration**.

![Custom Colours with Solar selected and the orange swatch checked](/images/power-colours.png)

Each card saves its own choices. A circle uses its custom colour when supplying or receiving power. At 0 W it turns grey until power returns. The custom colour also applies to outgoing flow, the matching unit on the card and the reading on **Today**. The display may lighten or darken a colour to keep it readable.

Here, only **Grid** has a custom colour. Grid power flows in blue while the battery supplies power in the screen’s orange Active Colour.

![Blue grid power and orange battery power flow to the home](/images/power-custom.png)

Choose **Default** to reset just the selected part. The reset arrow next to **Custom Colours** restores all colours on this card, including the background.

## Set up live meters manually

Leave **Energy dashboard** empty to use separate sensors. Select **Home**, **Solar**, **Grid** or **Battery** under **Show on card**. Choose **Home power**, then open **Card Settings**. Switch off equipment you do not have. Leave an installed component enabled if it is missing a meter.

| Field | Reading to choose |
|---|---|
| Home power | Total household demand, positive when consuming |
| Solar power | Total solar production, positive when generating |
| Grid power | Net grid exchange, positive for import and negative for export |
| Battery power | Net battery exchange, positive for discharge and negative for charge |
| Battery SOC | Optional battery level from 0 to 100% |

Use W or kW sensors. If a direction looks reversed, enable that meter's **Invert** setting. For separate meters, subtract export from import or charge from discharge in a Home Assistant template sensor. Keep the result unavailable if either input is missing.

Manual cards show the live diagram only. Use a [Sensor card](/card-types/sensors) to display a separate total in Wh or kWh.

## Troubleshooting

| What you see | What to check |
|---|---|
| A dash | A reading is missing, unavailable or in an unsupported unit. Zero watts is shown as a number. |
| Readings only | An installed component has no meter. The panel shows readings without flow lines. |
| Inconsistent readings | The readings do not balance within 10 W or 2% of the larger total, whichever is greater. Wait for the meters to update together, then check the signs and sensor choices. |
| Unavailable | Check the Home Assistant connection, entity IDs and units. Other valid readings remain visible. |
| Missing totals | Check Energy and Recorder in Home Assistant. Allow a complete hour for the first statistics. |
