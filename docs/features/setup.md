---
title: "Configure Your EspControl Device"
description: Open your EspControl device in a browser and use Layout, Screen, and System to set up cards, display behaviour, and device preferences.
---

# Configure Your Device

Your panel has a built-in setup page. Open its IP address or `.local` address in a browser on your phone or computer connected to the same network.

Find the address on the panel's first-time setup screen, in your router's device list, or in Home Assistant under **Settings > Devices & services > ESPHome**. On a configured panel, tap the connectivity icon in the top bar to see its IP address and firmware version.

## Choose the Right Tab

The documentation follows the tabs on your device:

| Tab | Use it to | Start here |
|---|---|---|
| **Layout** | Add, arrange, resize, and edit cards and subpages. | [First controls](#set-up-your-first-controls) |
| **Screen** | Change appearance, brightness, rotation, and sleep behaviour. | [Appearance](/features/appearance), [Display](/settings/display), [Sleep & Schedule](/settings/sleep) |
| **System** | Set language and time, rename the panel, back up, and update firmware. | [System settings](/settings/system) |

<span id="adding-a-card"></span>
<span id="active-switch-display"></span>
<span id="layout-settings"></span>

## Set Up Your First Controls

1. [Install EspControl](/getting-started/install) and add the panel to Home Assistant.
2. [Enable Home Assistant actions](/getting-started/home-assistant-actions) so the panel can control devices.
3. Open **Layout**, select an empty **+** slot, and choose **Lights** or **Switch**.
4. Enter your Home Assistant entity ID, such as `light.kitchen`, and choose a label and icon. Browse the [Icon Gallery](/reference/icons) for the available choices.
5. Choose **Apply Configuration**, wait for the panel to reconnect, then tap the card on the physical screen to check it works.

Use the [card guide](/card-types/) to choose other controls, or [Subpages](/features/subpages) to group them into rooms and pages.

<span id="add-or-edit-a-card"></span>

## Edit a Card

Select an existing card and choose **Edit** to change its entity, label, icon, or available controls. Find entity IDs under **Settings > Devices & services** in Home Assistant; some cards use a specific field such as **Sensor Entity** or **Weather Entity**. A blank label uses the Home Assistant friendly name where available.

The entity picker labels verified duplicates as **EspControl mirror of** followed by the original ESPHome entity ID. Both entries are selectable. Selecting a result uses that entry's exact Home Assistant entity ID.

To choose another type for a new card, close its settings and start again from the empty slot. Local cards such as Clock, Screen Lock, and Internal Switches do not need a Home Assistant entity; check the [card guide](/card-types/) for requirements.

## Supporting Information

Some cards show a live value or status below the card name on the home screen and subpages. In **Layout**, select a card and choose **Edit**. Open the **Supporting Information** dropdown under **Card Settings**. **Off** is the first option and hides the supporting line. The other options depend on the card and mode.

- [Climate](/card-types/climate) labels **Auto** with the reading it will show. You can also explicitly choose status, a temperature that differs from the top reading, fan mode, or preset.
- [Cover](/card-types/covers) shows the open percentage in **All Controls** and **Slider: Position**, or the tilt percentage in **Slider: Tilt**. Choose **Supporting Information → Off** to hide the line.
- [Lights](/card-types/lights) and [Fans](/card-types/fans) offer live readings in **All Controls**. [Timer](/card-types/timers) and [Media All Controls](/card-types/media) can show status. The defaults are **Brightness**, **Speed**, **Status**, and **Playback State**, respectively. Choose **Off** to hide the line.
- [Doors & Windows](/card-types/doors-windows) and [Presence](/card-types/presence) have a **Show Status** toggle. One-tap [Garage Door](/card-types/garage-doors) and [Gate](/card-types/gates) cards offer **Supporting Information → Status**.
- [Sliders](/card-types/sliders), [Option Select](/card-types/option-select), and [Fan Preset](/card-types/fans#how-it-works-on-the-panel) show the current value or selection below the name.

| Card or mode | Additional options |
|---|---|
| **Switch**, **Action**, **Subpage**, **Sensor**, and **Local Sensor** | **Active reading** uses the Switch card’s **Active Display** sensor while the switch is active. **State entity reading** uses the entity configured on an Action or Subpage. **Sensor reading** and **Local reading** show the value from the selected sensor below the name. |
| **Cover** | **All Controls** offers **Position**, **Tilt**, and **Status**. **Toggle** and one-tap commands can show the cover's reported status or position. |
| **Climate** | **Fan Mode** and **Preset** show the mode reported by the climate entity. |
| **Fan Switch**, **Direction**, **Oscillation**, **Light Switch**, and **Internal Relay Switch** | Switches can show **Power state**. Fan **Direction** and **Oscillation** cards can show their current values below the name. |
| **Lock** and **Alarm** one-tap commands | **Status** shows the state reported by Home Assistant. |
| [Vacuum](/card-types/vacuum) and [Lawn Mower](/card-types/lawn-mower) | **Status** shows the robot state. **Battery** uses the optional Home Assistant battery sensor or the robot’s legacy battery reading. |
| [Media](/card-types/media) | **Speaker Group** offers **Speaker Count**. **Play/Pause** and **Track Position** offer **Playback State**. **Track Position** also offers **Track title**. Track, Album, and Playlist shortcuts offer **Source**, **Destination Player**, and **Media Type**. |
| [Weather → Current Conditions](/card-types/weather) | **Temperature**, **Feels like**, and **Humidity** use readings available from the weather entity. |
| [Camera / Image](/card-types/cameras) | **Last loaded** measures time since the panel loaded the picture. **Image age** uses the provider timestamp for the picture shown from an `image.*` entity. |
| **Timer** | **Status** is the default. **Finishes at** shows the local finish time while the timer runs. |
| **Screen Lock** | **Show Status** adds the local lock state below the name. |

Brightness and colour temperature sliders, fan speed and preset cards, generic sliders, and Option Select can hide their existing supporting line with **Off**.

On a **1×1** card, supporting information uses one line below a one-line title. The panel clips long text to keep it clear of the icon or main reading. With **Off** selected, the title can wrap onto additional lines within the available space. Larger cards can also fit more title lines.

<span id="moving-cards"></span>
<span id="card-sizes"></span>

## Arrange and Resize

| Task | What to do |
|---|---|
| Move a card | Drag it to another position. An occupied card moves to the next available slot. |
| Resize a card | Hover over it and drag the bottom-right handle. Release to save, or press **Escape** to cancel. |
| Rename a card | Click its title, type a name, and press **Enter**. Press **Escape** or click away to cancel. |
| Select several cards | On Home or a subpage, drag a box from the page margin on either side of the preview or a gap between cards. Cards touched by the box highlight as you drag. Hold **Shift** to add cards, **Command** or **Ctrl** to toggle cards, or press **Escape** to cancel. Release, then right-click a selected card for group actions. |
| Delete cards | Select one or more cards and press **Delete** (**Backspace** also works). |
| Duplicate cards | Right-click a selected card and choose **Duplicate** or **Duplicate N Cards**. The copies appear in available spaces on the same page. |
| Change its colour | Right-click the card and open **Change Colour**, or edit **Custom Colours**. |
| Copy between pages | Right-click and choose **Cut** or **Copy**, then **Paste** in an empty slot on the destination page. |
| Copy to another panel | Use **Copy Code** and **Paste Code**; follow the [transfer steps](/features/subpages#copying-cards-between-controllers). |

Sizes depend on the card type, panel, and orientation. The handle snaps to supported sizes that fit. If nearby cards cannot move to make room, the size change is not applied. Live text such as dates and sensor readings cannot be renamed directly.

To draft moves or resizes with a local AI assistant, see [Arrange an EspControl Dashboard with AI](/guides/ai-layout-setup).

## Organise Controls into Subpages

Add a **Subpage** card for a room or group of devices, then choose **Edit Subpage** to add its controls. Use **Back** to return home. Subpages cannot contain other subpages. See [Subpages](/features/subpages) for state indicators, copying, and navigation automations.

## Edit the Clock Bar

In **Layout**, hover over blank space in the clock bar and click **+** to choose an element. Select an existing item to edit it, or drag it between the left, centre, and right groups. See [Clock Bar](/features/appearance#clock-bar) for the available elements, bulk actions, and fixed-layout controls on older firmware.

<span id="choose-more-controls"></span>

For multi-room audio, follow [Speaker Groups](/features/speaker-groups). If a card shows a value but cannot control its device, check [Home Assistant action permissions](/getting-started/home-assistant-actions).

## Apply Configuration

After editing, choose **Apply Configuration** at the bottom of any tab. This restarts the panel and loads the saved settings. Wait for it to reconnect before making further changes. Some settings, such as colours and brightness, also update immediately while you edit.

## Device Settings

For **Screen**, follow [Appearance](/features/appearance), [Display](/settings/display), or [Sleep & Schedule](/settings/sleep). For **System**, follow [System settings](/settings/system). Model-specific controls appear only on supported panels; missing controls may also need newer [firmware](/settings/system#firmware).

## Naming Your Panel

Use **System > Device Name > Save & Restart**. Follow [Rename your panel](/settings/system#device-name), including the notes about its new address and Home Assistant automations.

## Home Assistant Settings

Use **System > Services > Home Assistant** if camera images or media artwork fail to load. Follow [Connect images and artwork](/settings/system#home-assistant-settings).

## Restart From Home Assistant

Open your EspControl device in Home Assistant and press **Restart** under its configuration controls. This keeps your saved settings. See [Restart your panel](/settings/system#restart) for automation use.
