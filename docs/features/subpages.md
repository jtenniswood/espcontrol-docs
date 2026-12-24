---
title: Subpage Cards
description:
  How to use Subpage cards on your EspControl panel to organise cards into folders.
---

# Subpage

![Devices subpage on the 4848S040 showing Back, blind, temperature, and media cards](/images/4848s040-subpage.jpg)

A Subpage card works like a folder. Tapping it on the panel opens a new page with its own set of cards. This is useful for grouping related controls together, such as all the lights in one room, without filling up the home screen.

Pages and control popups open as soon as your finger touches their card. Back and popup Close buttons also respond on touch-down. Hold or lift your finger without activating anything on the destination screen.

Opening a named subpage shows its label in place of the clock bar’s left group on the panel and in the web editor. Returning home restores the group. [Clock Bar](/features/appearance#clock-bar)

A subpage has one fewer usable slot than the home screen because it includes a **Back** card. Click the chevron in the bottom-right corner of a Subpage card in the web editor to open it. Turn on **Show Subpage Chevron on Panel** under **Screen > Appearance > Subpages** to show the same marker on the physical display. The setting applies to all Subpage tiles on that panel. It starts off on a new installation and on the first upgrade that adds the panel chevron. Later changes survive reboots.

## Setting Up a Subpage

1. Select a card on the home screen and change its type to **Subpage**.
2. Choose a subpage **Type**. **Generic** is a normal folder. The other presets make the home-screen Subpage tile look and behave like the thing it represents, such as **Lights**, **Switch**, **Alarm**, **Cover**, **Garage Door**, **Lock**, **Vacuum**, **Lawn Mower**, **Weather**, **Sensor**, or **Camera / Image**, before opening the detailed subpage.
3. Set a **Label** and **Icon** if you want them.
4. Click the card’s chevron in the preview to open the subpage. You can also choose **Edit Subpage** in the card settings or the right-click menu.
5. The preview switches to the subpage. Add and arrange cards here the same way you would on the home screen.
6. Click the **Back** card to return to the previous level.

To customise the **Back** card, select it in the web preview and click **Edit**. You can change its label and choose a preset or custom background under **Custom Colours**. Use the reset button beside **Custom Colours** to restore the theme default. Each subpage can have its own Back card colour.

You can also right-click an empty space on the home screen and choose **Create Subpage**.

Subpages can contain Switch, Lights, Action, Local Action, Option Select, Webhook, Trigger, Sensor, Local Sensor, Doors & Windows, Presence, Slider, Fans, Vacuum, Lawn Mower, Cover, Garage Door, Lock, Alarm, Date & Time, Clock, World Clock, Weather, Camera, Media, Climate, Internal Switches, and Screen Lock cards.

## Add a Second-Level Subpage

To group your upstairs lights together, create a **Lighting** subpage on Home, then add **Upstairs** inside it.

1. In the web editor, click the chevron on **Lighting**.
2. Select an empty slot, choose **Subpage** as the card type, set the **Label** to **Upstairs**, and click **Save**.
3. Click the chevron on **Upstairs** and add the light controls.

On the panel or in the editor preview, **Back** takes you from **Upstairs** to **Lighting**. Press **Back** again to reach Home. You can add controls inside **Upstairs**, but you cannot add another subpage there.

If **Subpage** is missing from the card types inside **Lighting**, update the panel firmware. Versions such as v2.17.0 and v2.17.1 can open and back up a nested layout but cannot save changes to it. Existing dashboards carry over when you update. See [backup compatibility](/settings/system#compatibility-notes) when moving a nested layout to another panel.

## Automate Panel Navigation and Controls

Home Assistant actions let an automation put the panel on the page or controls
that matter at that moment—for example, show a room's light controls when someone
arrives, or return the panel to its home screen after a task. Find them in
**Developer Tools > Actions** after the panel firmware registers them. Replace
`hall_panel` below with your ESPHome device name.

| Action | Why use it | Data |
| --- | --- | --- |
| `navigate` | Simulate tapping a home-screen card, or return home. Useful for jumping to a card from a routine or dashboard button. Available on P4 and S3. | `target`: card label, `slot:3`, or `home` |
| `open_modal` | Show an entity's existing control popup without toggling it or running a command. Useful for surfacing controls at the right time. Available on P4 and S3. | `entity_id`: entity on a supported control card |
| `close_modal` | Dismiss the popup and reveal the page underneath. | None |
| `open_subpage` | Open a labeled Subpage without activating another card. Useful when an automation should show a group of related controls safely. | `label`: Subpage card label |
| `close_subpage` | Return to the home screen; also closes a popup on that subpage. | None |

Example action to show the office light controls from an automation, such as one
triggered by presence:

```yaml
action: esphome.hall_panel_open_modal
data:
  entity_id: light.office_ceiling
```

`navigate` behaves like a tap: targeting an Action, toggle, webhook, lock, or
other command card can run its configured action. Use `open_subpage` when you
only want to open a Subpage. For `open_modal`, the entity must have a supported
control card configured on the panel; this action displays its controls but does
not operate the entity. Labels are case-insensitive; if duplicates exist, the
first matching card opens. Opening actions wake the panel. Screen Lock and an
active alarm display takeover prevent remote opens.

These are actions, not entities. If a newly installed action is missing from
**Developer Tools > Actions**, update the panel firmware and reload the ESPHome
integration. When you use the original per-device ESPHome actions, check the
panel logs for rejected requests.

### Choose the panel in the automation editor

With a version of EspControl Assistant that includes panel actions, add **EspControl Assistant: Open subpage**, **EspControl Assistant: Open entity control** or **EspControl Assistant: Return home** to an automation. Choose the EspControl panel in the panel selector. Keep the same physical panel configured in ESPHome so Home Assistant can find its native actions.

With compatible firmware, these actions can return a result to your automation. **Accepted** means the panel accepted the request for display. It may still be finishing a screen transition. The panel can also report a locked screen, an active alarm, a missing page or a missing entity control. If you omit the response variable, a rejected request stops the action and appears in the automation trace.

To branch on the result, give the action a response variable.

```yaml
- action: espcontrol.open_subpage
  data:
    device_id: "YOUR_ESPCONTROL_DEVICE_ID"
    label: Entrance
  response_variable: entrance_navigation
```

Use `entrance_navigation.status` in a condition. For example, continue on `accepted` or handle `unknown_page` separately. Older firmware returns `dispatched`, which means the command was sent without a panel result.

For a doorbell automation, choose your doorbell as the trigger. Add **Open subpage**, select the kitchen panel and enter the label of its **Entrance** card. If you use the native action instead, this is the equivalent automation action:

```yaml
action: esphome.kitchen_panel_open_subpage
data:
  label: Entrance
```

If the native action is missing, check that the device and action appear under ESPHome. Use the companion action above if your automation needs the panel's result.

### Choose an exact folder

When several folders share a name, open **Developer Tools > Actions** in Home Assistant and run **EspControl Assistant: List panel pages** on the target panel. The response shows each folder's full path and its matching key. If it gives you a `next_cursor`, run the action again with that value to see more folders.

Copy the key for your chosen folder and paste it into **Exact page key** in **EspControl Assistant: Open subpage**. Leave the label field blank. A key stays valid through unrelated edits. If you rename or move its folder, list the panel's pages again and copy the new key. Older firmware can still open folders by their label.

## Track the Current Page in Home Assistant

Find **Current page** on the panel's ESPHome device in **Settings > Devices & services**. If you use EspControl Assistant, the same sensor is also available on the device page it provides. Use either copy in an automation or dashboard.

The sensor reports `Home` or the full folder path, such as `Home / Heating / Upstairs`. It updates within about a second when someone taps a folder or an automation opens a page. It keeps the last dashboard page while the panel is locked, asleep, or showing a temporary screen.

For example, open the **Entrance** folder after a doorbell press, then wait for **Current page** to become `Home / Entrance` before running the next action. Compare full paths for folders in different branches. Same-named folders on the same page include their slot numbers.

## Show State

Select **Climate** to show an actual temperature or setpoint on the folder tile. Use **Icon & Temperatures** to choose the main reading and **Label Display** to choose the supporting information.

Select **Sensor** to show a live Home Assistant reading on the folder tile. Choose **Numeric**, **Time**, **Text**, or **Icon** under **Value Display**. These modes use the same settings as a [Sensor card](/card-types/sensors). Existing Sensor subpages keep their configured entity after updating.

Choose the preset that matches the information you want on the home screen. Tapping any of these tiles opens its subpage.

| Type | What the tile shows |
| --- | --- |
| Alarm | The alarm panel state and the same state icon as the [Alarm card](/card-types/alarms), such as a shield with a lock for **Armed Away**. On the panel, the configured icon appears until the alarm reports its state or arming mode. |
| Cover | Choose **State** for the entity’s state, such as **Open** or **Closed**. Choose **Position (%)** for a cover’s current position or the value of a numeric percentage sensor. A missing position appears as **--**. |
| Lawn Mower | The mower’s reported state, such as **Mowing** or **Docked**. You can also select a binary or numeric sensor to show its state. |
| Weather | The current condition and its weather icon. |
| Camera/Image | A picture from the selected camera or image entity. A binary state entity can still serve as a motion indicator. |

With the **Generic** type, turn on **Show State** and choose how the tile displays state.

- **Icon** uses the card's **Icon** as the off icon and shows an **On Icon** when active. Enter a **State Entity** to track a specific Home Assistant entity, or leave it blank to keep the existing automatic behavior where the Subpage card lights up if any active-capable card inside it is on, open, playing, unlocked, or otherwise active.
- **Numeric** shows a Home Assistant sensor value in the large number style used by Sensor cards. Choose a **Sensor Entity**, **Unit**, and **Unit Precision**.
- **Text** shows a Home Assistant sensor state where the card label normally appears. Choose a **Sensor Entity**.

Read-only cards such as Sensor, Date, Clock, World Clock, and Weather do not affect Icon mode. Numeric and Text modes use the sensor entity you enter on the Subpage card. They do not automatically count the cards inside the subpage; use a Home Assistant helper or template sensor for that.

## Moving Cards Between Pages

You can cut, copy, and paste cards between the home screen and subpages. Right-click a card, choose **Cut** or **Copy**, then right-click an empty space on the destination page and choose **Paste**. Moving a Subpage card moves its contents too. Choose a destination that keeps every subpage within two levels of Home.

## Copying Cards Between Controllers

To copy a card to another EspControl panel:

1. Right-click the card and choose **Copy Code**. If you selected several cards, choose **Copy Cards as Code**.
2. The code is copied to your clipboard and a confirmation appears.
3. Open the setup page for the other controller, right-click an empty position, and choose **Paste Code**.
4. Paste the code into the box and choose **Paste**.

Card codes include the card size and any attached subpage. When the destination screen is a different size, EspControl finds suitable empty positions and may reduce a large card to a single tile. The complete group is checked before anything is saved, so a multi-card transfer is not partly applied when there is insufficient room.

Cards that use an internal relay, local action, or local sensor may need to be edited for the destination controller. Card codes can also contain private webhook URLs or headers, so keep them private and do not post them publicly.
