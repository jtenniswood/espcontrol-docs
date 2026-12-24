---
title: "Power Dashboard"
description: Follow live home consumption, solar generation, grid exchange and battery activity on an EspControl panel.
---

# Power

Use **Power** to see how much electricity your home is using right now. Tap the card to see where the power is coming from and where it is going. The view is read-only.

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

For example, if solar produces 1,500 W, the house uses 1,000 W and the battery charges at 500 W, the diagram shows two arrows from Solar. The grid is idle. The battery percentage is independent of the power calculation.

Arrows are estimates from the live readings. Where more than one route is possible, the diagram assigns solar to the house first, then to charging and finally to export. Flows of 1 W or less are treated as idle. On wider five-column panels, a second set of readings appears beside the diagram. Use **Back** to return.

| What you see | What to check |
|---|---|
| A dash | A reading is missing, unavailable or in an unsupported unit. Zero watts is shown as a number. |
| Readings only | An installed component has no meter. The panel leaves out the arrows. |
| Inconsistent readings | The readings do not balance within 10 W or 2% of the larger total, whichever is greater. Wait for the meters to update together, then check the signs and sensor choices. |
| Unavailable | Check the Home Assistant connection, entity IDs and units. Other valid readings remain visible. |
