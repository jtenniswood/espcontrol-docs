---
title: "Home Assistant Alarm Cards"
description:
  How to use alarm cards on your EspControl panel to arm, disarm, and monitor Home Assistant alarm_control_panel entities.
---

# Alarm

An Alarm card controls a Home Assistant `alarm_control_panel` entity. It can provide **All Controls**, or a one-tap card for **Arm Away**, **Arm Home**, **Arm Night**, **Arm Vacation**, or **Disarm**.

Use Alarm cards for house alarms, zone alarms, and Home Assistant alarm integrations that expose an `alarm_control_panel` entity.

## Setting Up an Alarm Card

1. Select a card and change its type to **Alarm**.
2. Choose the alarm **Type**:
   - **All Controls** opens an alarm control screen with the visible actions you choose.
   - **Arm Away** sends the arm-away action.
   - **Arm Home** sends the arm-home action.
   - **Arm Night** sends the arm-night action.
   - **Arm Vacation** sends the arm-vacation action.
   - **Disarm** sends the disarm action.
3. Enter the **Alarm Entity**, for example `alarm_control_panel.house`.
4. For **All Controls**, choose the visible actions for this panel.
5. For **All Controls**, choose whether the card label shows the alarm name or the current alarm status.
6. For **All Controls**, choose whether the icon is static or follows the current alarm status.
7. Set the PIN requirements in your Home Assistant alarm integration.

## All Controls

All Controls is the most complete alarm card mode. Tapping the card opens an alarm screen on the panel, where the available actions can include **Arm Away**, **Arm Home**, **Arm Night**, **Arm Vacation**, and **Disarm**.

The setup page lets you choose up to three actions to appear. This is useful when a panel should allow arming but not disarming, or when you only use certain arming modes such as Night and Away.

The card can show:

- **Name** - the label or Home Assistant friendly name.
- **Status** - the current alarm state, such as Disarmed, Armed Away, Armed Home, Armed Night, Armed Vacation, Pending, Triggered, or Unavailable.
- **Static icon** - the icon you choose.
- **Status icon** - an icon that changes with the alarm state.

## One-Tap Alarm Actions

The one-tap modes create a simpler card for one specific action.

| Mode | Home Assistant action |
|---|---|
| **Arm Away** | `alarm_control_panel.alarm_arm_away` |
| **Arm Home** | `alarm_control_panel.alarm_arm_home` |
| **Arm Night** | `alarm_control_panel.alarm_arm_night` |
| **Arm Vacation** | `alarm_control_panel.alarm_arm_vacation` |
| **Disarm** | `alarm_control_panel.alarm_disarm` |

These modes still track the alarm state so the card can react to the selected alarm entity. If a PIN is required for the selected action, the panel asks for it before sending the command.

## PIN Handling

EspControl follows the PIN requirements reported by your alarm entity in Home Assistant. With Alarmo, set **Require code for arming**, **Require code for disarming**, and **Require code for switching mode** in Alarmo’s **Codes** settings. When the panel prompts for a PIN, enter the code for an Alarmo user allowed to perform that action.

For example, if Alarmo requires a code only for disarming, the panel sends an arm command immediately and opens the keypad when you choose **Disarm**.

If Home Assistant has not reported whether an action needs a PIN, EspControl prompts for one. Older card PIN toggles no longer affect this decision.

After you submit a PIN, the keypad stays open until Home Assistant reports the requested alarm state change. When Home Assistant reports an arming delay, the keypad gives way to the countdown screen. If the alarm does not respond, the panel clears the entry and lets you try again on the same keypad.

**Scramble PIN keypad** is available in **Modal Settings** for All Controls cards and in the settings for one-tap cards. It shuffles the digits each time the keypad opens.

## How It Works on the Panel

- The card subscribes to the alarm entity state in Home Assistant.
- All Controls opens the alarm control screen when tapped.
- One-tap modes send only their selected arm or disarm action.
- The card can be used on the home screen or inside subpages.
- If Home Assistant reports the alarm as unavailable, the card shows that state instead of pretending the action succeeded.

::: info Requires Home Assistant actions
Alarm cards send Home Assistant alarm actions from the panel. If arming or disarming does nothing, check [Enable Actions](/getting-started/home-assistant-actions).
:::
