---
title: "Home Assistant Climate Cards"
description:
  How to use climate cards on your EspControl panel to control Home Assistant climate entities.
---

# Climate

Tap a Climate card to open the controls for your thermostat, heat pump or air conditioner.

## Set up a climate card {#setting-up-a-climate-card}

1. In **Layout**, choose an empty slot and select **Climate**.
2. Under **Climate Entity**, choose your thermostat or enter its Home Assistant ID, such as `climate.living_room`.
3. Save the card and select **Apply Configuration**. Tap the card on the panel to adjust the target temperature.

![Climate card showing target temperature and current idle status](/images/card-climate.png)

::: details Change the temperature readout or label

- **Label** changes the name from the default, **Climate**.
- **Icon & Temperatures** chooses what appears at the top: **Actual** temperature, **Target** temperature or **Icon**. You can select separate on and off icons.
- **Supporting Information** chooses what appears below the name. **Auto** shows the target when the main number is the actual temperature. It shows the status when the main display is the target or an icon. You can also choose a temperature, status, fan mode, preset or **Off**.
- **Temperature Display** chooses whole numbers (**10**) or one decimal place (**10.2**).
- **Advanced** includes a temperature step of **1**, **0.5** or **0.1** degree. Home Assistant can require a larger step. You can also override the minimum and maximum, including negative temperatures.

:::

## How It Works on the Panel

The card can show either an icon or a large temperature. It lights up when Home Assistant reports that the climate entity is actively heating, cooling, drying, or running the fan. Idle and off states do not show as active. Off always takes priority over previously reported activity, while Auto can be either active or idle. An idle climate entity in an enabled mode keeps its On icon but does not light up the card.

Tapping the card opens a climate control popup. From there, you can:

- Change the target temperature.
- Adjust separate low and high targets when Home Assistant reports a target temperature range.
- Change HVAC mode, such as Off, Heat, Cool, Heat/Cool, Auto, Dry, or Fan.
- Change fan, vertical swing, horizontal swing, or preset modes when the entity exposes those options.

The card follows Home Assistant attributes such as current temperature, target temperature, min/max temperature, target step, HVAC mode, fan mode, vertical and horizontal swing modes, and preset mode.

### Low and High Targets

For climate entities with separate heating and cooling targets, the popup shows both temperatures together. The orange section and handle represent the low heating target; the blue section and handle represent the high cooling target. The neutral gap between them is the temperature range where neither target is active.

Tap either temperature, drag its handle, or tap near a handle on the arc to select it. The plus and minus buttons change the selected target, and the two targets always remain at least one configured temperature step apart.

- **Cool** and **Dry** select the high target when the popup opens or the mode changes.
- **Heat** selects the low target.
- **Auto**, **Heat/Cool**, and **Off** keep the target you selected previously.

Both targets remain visible in every mode, including Off. If Home Assistant reports range support before both target values are available, the missing value appears as `--` and adjustments remain disabled until the complete range arrives. Ordinary single-target thermostats keep the standard one-handle popup.

::: info Physical device testing
Automated checks verify the climate logic, documentation, and firmware builds, but they cannot confirm how a specific heating or cooling unit responds. Test target changes on the physical device before relying on the new controls.
:::

::: info Requires Home Assistant actions
Climate cards send Home Assistant climate actions from the panel. If controls do not respond, check [Enable Actions](/getting-started/home-assistant-actions).
:::
