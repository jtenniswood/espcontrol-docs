---
title: "Home Assistant Cover Cards"
description:
  How to use cover cards on your EspControl panel to control blinds, shutters, and other cover entities from Home Assistant.
---

# Cover

Open or close blinds, shutters and shades from your panel. Start with **All Controls** to put the supported options in one place.

## Set up a cover {#setting-up-a-cover}

1. In **Layout**, choose an empty slot and select **Cover**.
2. Choose **All Controls** and select your cover in **Entity**, or enter an ID such as `cover.office_blind`.
3. Save and select **Apply Configuration**. Tap the card on the panel to try the cover controls.

![Cover card showing a blinds icon with a position fill bar](/images/card-cover.png)

::: details Choose a slider, shortcut or custom appearance

- **Slider: Position** or **Slider: Tilt** puts that control directly on the card. Tilt needs support from your cover.
- **Toggle** opens or closes with a tap. **Open**, **Close**, **Stop** and **Set Position** run one command. For tilt-only covers, the commands use tilt where supported.
- **Supporting Information** can show position, tilt or status as supported by the chosen mode. Choose **Off** to hide it. **All Controls** defaults to Position.
- Leave **Label** blank to use the Home Assistant name. Sliders and Toggle use **Closed Icon** and **Open Icon**. One-tap commands use one **Icon**.

:::

## How It Works on the Panel

### All Controls Interaction

- **Tap** the card to open the full-screen cover controls.
- The card fill shows how far the cover is closed. The default supporting line shows the percentage open from Home Assistant, or **--** when that position is unavailable.
- The **Simple Controls** tab shows the supported actions: **Up**, **Stop**, and **Down**. For tilt-only covers, these use Home Assistant's tilt commands.
- The **Position** tab lets you drag the cover position from 0 to 100 percent, and is hidden when the entity does not support position control.
- The **Tilt** tab appears only when the Home Assistant cover entity supports tilt, and lets you drag the cover tilt from 0 to 100 percent.
- The **Presets** tab appears when position control is supported and provides one-tap positions at 0, 25, 50, 75, and 100 percent.
- Position and tilt update when Home Assistant reports `current_position` and `current_tilt_position`.

### Slider Interaction

- With **Supporting Information** on, the open or tilt percentage follows your finger below the card name while dragging.
- **Drag** the slider to set the selected cover value from 0 to 100.
- In **Position** mode, releasing the slider sends the new position to Home Assistant via `cover.set_cover_position`.
- In **Tilt** mode, releasing the slider sends the new tilt value to Home Assistant via `cover.set_cover_tilt_position`.
- The **fill bar** is always vertical and represents how much the cover is closed — a fully closed cover shows a full bar, and a fully open cover shows an empty bar. The solid area extends down from the top, including in the web preview, matching blinds or shutters blocking a window.
- The fill bar updates in real time as the cover moves, tracking `current_position` in **Position** mode and `current_tilt_position` in **Tilt** mode.

### Toggle Interaction

- **Tap** the card to toggle the cover through Home Assistant.
- The card lights up while the cover is closed or closing.
- When the cover state changes, the label temporarily shows the Home Assistant state, such as **Open**, **Closed**, **Opening**, or **Closing**.
- After the state settles, the card changes back to showing the configured label.

### Command Interactions

- **Open** sends `cover.open_cover`, or `cover.open_cover_tilt` for tilt-only covers.
- **Close** sends `cover.close_cover`, or `cover.close_cover_tilt` for tilt-only covers.
- **Stop** sends `cover.stop_cover`, or `cover.stop_cover_tilt` for tilt-only covers.
- **Set Position** sends `cover.set_cover_position`, or `cover.set_cover_tilt_position` for tilt-only covers, with the configured value from 0 to 100.
- Command cards briefly flash when tapped. They do not stay highlighted based on the live cover state.

## Cover Icons

Slider and Toggle cover cards use two icons: one for the closed state and one for the open or partially open state. Command cover cards use one icon.
