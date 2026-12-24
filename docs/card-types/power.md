---
title: "Power Dashboard"
description: Follow live home consumption, solar generation, grid exchange and battery activity on an EspControl panel.
---

# Power

Use **Power** to see how much electricity your home is using right now. Tap the card to see where the power is coming from and where it is going. The view is read-only.

## Discover energy cards

With [live search](/guides/entity-search) connected, open **Layout**, choose an empty slot and select **Discover energy cards**. The editor looks for available Home Assistant sensors. You can still set up a Power or Sensor card manually from **All cards**.

![Energy cards window with suggested home, solar, grid and battery sensors above the individual sensor list](/images/energy-card-picker.png)

Select **Review Power card** for a combined diagram. The editor suggests meters based on their names, entity IDs and units. If several meters match a role, choose the right one in the editor. Check the direction of your grid and battery meters there too.

For one reading, use **Individual sensors**. Filter by measurement or search by name, area, ID or unit. Select a sensor to review its label and unit, then save and select **Apply Configuration**. Repeat for each tile you want.

| Filter | Examples |
|---|---|
| Power | Home demand or solar production in W or kW |
| Energy | Solar production today, separate grid import and export totals, battery charge and discharge, or low-carbon energy in Wh or kWh |
| Utilities | Water in litres or gas in cubic metres |
| Levels | Battery charge or the percentage of electricity from a particular source |

Only filters with matches appear. A sensor keeps its own reporting period. For example, to see today's water use, choose a daily water sensor. The picker cannot calculate it from a lifetime meter. It shows sensor names and units while you choose. Live values appear on the panel after you apply the configuration.

## Set up the card

1. In **Layout**, choose an empty slot on the dashboard or a subpage and select **Power**.
2. Choose **Home power** and give the card a short label such as **Home**. A single slot works. Widen the card for longer labels and activity text.
3. Under **Card Settings**, switch off any equipment you do not have. For installed equipment without a meter, leave its sensor blank and keep the equipment enabled.
4. Choose the other sensors, save the card and select **Apply Configuration**.

| Field | Reading to choose |
|---|---|
| Home power | Total household demand, positive when consuming |
| Solar power | Total solar production, positive when generating |
| Grid power | Net grid exchange, positive for import and negative for export |
| Battery power | Net battery exchange, positive for discharge and negative for charge |
| Battery SOC | Optional battery level from 0 to 100% |

Use live **W** or **kW** sensors. The panel shows whole watts. Use a [Sensor card](/card-types/sensors) for an energy total in Wh or kWh.

If your grid or battery direction looks reversed, enable its **Invert** setting. If you have two one-way meters, create a Home Assistant template sensor for the difference in the same units. Subtract export from import for the grid, or charge from discharge for the battery. Keep the result unavailable if either input is missing.

## Read the diagram

Follow the arrows from each source. The battery percentage shows how full the battery is. It does not affect the power calculation.

With a **solar surplus**, the panels produce 3,280 W. The home uses 1,620 W, the battery charges at 500 W and 1,160 W goes to the grid.

![Solar power flows to the home, battery and grid in the dark theme](/images/power-export.png)

In this **grid import** example, the home needs 1,860 W. The grid supplies 1,100 W and the battery supplies the remaining 760 W.

![The grid and battery supply the home in the light theme](/images/power-import.png)

These software previews use sample readings and a simulated compact panel. The arrangement varies with the display.

Arrows are estimates from the live readings. Where more than one route is possible, the diagram assigns solar to the house first, then to charging and finally to export. Flows of 1 W or less are treated as idle. On wider five-column panels, a second set of readings appears beside the diagram. Use **Back** to return.

| What you see | What to check |
|---|---|
| A dash | A reading is missing, unavailable or in an unsupported unit. Zero watts is shown as a number. |
| Readings only | An installed component has no meter. The panel leaves out the arrows. |
| Inconsistent readings | The readings do not balance within 10 W or 2% of the larger total, whichever is greater. Wait for the meters to update together, then check the signs and sensor choices. |
| Unavailable | Check the Home Assistant connection, entity IDs and units. Other valid readings remain visible. |
