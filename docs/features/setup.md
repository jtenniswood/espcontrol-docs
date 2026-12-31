---
title: "Configure Your EspControl Device"
description: Open your EspControl device in a browser and use Layout, Screen, and System to set up cards, display behaviour, and device preferences.
---

# Set up your panel {#configure-your-device}

Add one control for a device you already use in Home Assistant. A light or switch is a good first card.

<span id="adding-a-card"></span>
<span id="active-switch-display"></span>
<span id="layout-settings"></span>

## Add your first card {#set-up-your-first-controls}

1. On your phone or computer, join the same network as the panel and open the address shown on its screen. On a panel that is already set up, tap the connectivity icon in the top bar to see the address.
2. In **Layout**, select an empty **+** slot. Scroll the **Choose a card** list to find **Lights** or **Switch**. For Lights, choose **Switch** for one-tap on/off or **All Controls** for dimming and colour where supported.
3. In **Entity**, select the device you want to control or paste its Home Assistant entity ID, such as `light.kitchen`. Leave the label and icon at their defaults to start.
4. Save the card and select **Apply Configuration**. Wait for the panel to restart, then tap the new card. Check that the real light or switch responds.

::: details Find an entity ID

In Home Assistant, open **Settings → Devices & services → Entities**. Search for your device, open the matching entity, then open its settings to copy its **Entity ID**. An entity ID has a type and name separated by a dot, such as `switch.garden_lights`. If you’d like to browse live results in the panel editor, you can [add entity search](/guides/entity-search) later.

:::

If you haven't paired the panel yet, follow [Install EspControl](/getting-started/install). If the card shows the device’s state but tapping it does nothing, [enable Home Assistant actions](/getting-started/home-assistant-actions).

<span id="choose-more-controls"></span>

## Make it yours

- **Add another control.** Browse [card types](/card-types/) for climate, blinds, music and more.
- **Group your controls.** Add a [subpage](/features/subpages) for a room or activity.
- **Change the look.** Open **Screen** for [appearance](/features/appearance), [brightness](/settings/display) or [sleep](/settings/sleep).
- **Back up your layout.** Open **System > Device > Backup** to [save a copy](/settings/system#backup).

### Card background images

Use a picture to make a button easier to recognise. For example, you can put an audiobook cover on an Action card that starts playback in Home Assistant.

1. In **Layout**, edit a supported card and open **Background > Image**.
2. Choose an image from the panel or select **Upload**. The browser crops the centre of the picture to a square. Keep the subject near the centre, especially for wide or tall cards.
3. Check the preview and choose **Save**. If the upload is still running, Save waits for it to finish.

For sharp lettering, start with an original at least 256 pixels wide and tall. Larger displays save a 256 × 256 JPEG. A 480 × 480 display or a smaller source picture uses 200 × 200. The browser adjusts compression to keep the upload within 45 KiB. Existing pictures keep their original quality. To improve an older picture, upload the original again and select the new copy.

To remove the background from one card, choose **No image** or switch to **Colour** and save. The file stays in the [Image Library](/features/appearance#image-library). Closing the editor without saving keeps the original assignment. To change the colour of a card with a picture, use **Background > Colour** in the editor. The right-click colour shortcut is hidden for these cards.

Each supported position on a page can have its own picture. The 4.3-inch panel has 6 slots, the 4-inch and P4-86 panels have 9, the 7-inch panels have 15 and the 10.1-inch panels have 20. You can reuse an image on several cards and pages.

If you see an image-storage warning, [back up your panel before reinstalling over USB](/features/image-storage). The rest of the editor works without image storage.

<span id="add-or-edit-a-card"></span>

## Edit a card

In **Layout**, select a card and choose **Edit**. Change the device, label or icon and save. A blank label uses the Home Assistant name where available. Browse the [icon gallery](/reference/icons) if you want a different icon.

Choose **None** in the icon picker to hide the icon. On a **Sensor** card in **Text** mode, this gives a long reading more room to wrap. If the card has separate icons for two states, choose **None** for both to keep the icon hidden as the state changes. Choose **Auto** to restore the default icon behavior.

::: details About the entity picker

Suggestions are grouped by area and show the Home Assistant entity name and its parent device. The card saves the exact entity ID you select. [Find Home Assistant entities in EspControl](/guides/entity-search).

To choose a different type before saving a new card, close its settings and start again from the empty slot. Clock, Screen Lock and Internal Switches can work without a Home Assistant entity. See the [card directory](/card-types/) for what each card uses.

:::

<span id="moving-cards"></span>
<span id="card-sizes"></span>

## Arrange and resize

Drag a card to move it. On a computer, hover over a card and drag its bottom-right handle to resize it.

::: details More editing shortcuts

| Task | What to do |
|---|---|
| Rename a card | Click its title, type a name, and press **Enter**. Press **Escape** or click away to cancel. |
| Select several cards | On Home or a subpage, drag a box from the page margin on either side of the preview or a gap between cards. Cards touched by the box highlight as you drag. Hold **Shift** to add cards, **Command** or **Ctrl** to toggle cards, or press **Escape** to cancel. Release, then right-click a selected card for group actions. |
| Delete cards | Select one or more cards and press **Delete** (**Backspace** also works). |
| Duplicate cards | Right-click a selected card and choose **Duplicate** or **Duplicate N Cards**. The copies appear in available spaces on the same page. |
| Change its colour | Right-click the card and open **Change Colour**, or edit **Background > Colour**. |
| Copy between pages | Right-click and choose **Cut** or **Copy**, then **Paste** in an empty slot on the destination page. |
| Copy to another panel | Use **Copy Code** and **Paste Code**; follow the [transfer steps](/features/subpages#copying-cards-between-controllers). |

Sizes depend on the card type, panel, and orientation. The handle snaps to supported sizes that fit. If nearby cards cannot move to make room, the size change is not applied. Live text such as dates and sensor readings cannot be renamed directly.

An occupied card moves to the next available slot when you drag another card onto it. Press **Escape** to cancel resizing.

:::

To draft moves or resizes with a local AI assistant, see [Arrange an EspControl Dashboard with AI](/guides/ai-layout-setup).

## Supporting Information

Some cards show a live value or status below the card name on the home screen and subpages. In **Layout**, select a card and choose **Edit**. Open the **Supporting Information** dropdown under **Card Settings**. **Off** is the first option and hides the supporting line. The other options depend on the card and mode.

::: details See options by card type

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

:::

On a **1×1** card, supporting information uses one line below a one-line title. The panel clips long text to keep it clear of the icon or main reading. With **Off** selected, the title can wrap onto additional lines within the available space. Larger cards can also fit more title lines.

## Organise controls into subpages

Add a **Subpage** card, then choose **Edit Subpage** to add its controls. Tap **Back** on the panel to return home. Subpages have one level. See the [Subpages guide](/features/subpages) for copying cards and other options.

## Edit the clock bar

In **Layout**, hover over a blank space in the clock bar and click **+**. Choose an item to add, or drag an existing item between the left, centre and right groups. See [Clock Bar](/features/appearance#clock-bar) for available items and older layouts.

## Apply Configuration

Choose **Apply Configuration** at the bottom of any tab. Wait for the panel to restart and reconnect. Colours and brightness can also update while you edit.

<span id="choose-the-right-tab"></span>

## Device settings

- **Layout** is for [cards](#set-up-your-first-controls) and [subpages](/features/subpages).
- **Screen** is for [appearance](/features/appearance), [display](/settings/display) and [sleep](/settings/sleep).
- **System** is for [language, time, backups and updates](/settings/system). Options depend on your model and [firmware version](/settings/system#firmware).

<span id="naming-your-panel"></span>
<span id="home-assistant-settings"></span>
<span id="restart-from-home-assistant"></span>

See System settings to [rename your panel](/settings/system#device-name), [connect camera images or media artwork](/settings/system#home-assistant-settings), or [restart it from Home Assistant](/settings/system#restart).
