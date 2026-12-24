---
title: "Appearance Settings"
description: Configure EspControl active colour, card style, theme, idle timeout, and clock bar in one guide.
---

# Appearance

Open **Screen > Appearance** on your [device setup page](/features/setup) to change card colours, corner styles, or the theme. Find [Idle](#idle) and [Clock Bar](#clock-bar) under **Screen > Display**.

Changes are saved on the panel and included in [backups](/settings/system#backup). Check the physical screen after making changes.

For one card's label or icon, open **Layout**, select the card, and choose **Edit** on your [device setup page](/features/setup). For brightness or orientation, open [Display](/settings/display).

## Active Colour

Open **Screen > Appearance > Active Colour** on your [device setup page](/features/setup).

Choose a preset under **Active Colour**, or use the eyedropper swatch for a custom colour. This is the highlight used when a card is active. The reset icon restores the default orange. Text and icons adjust their contrast automatically.

To change a single card, right-click it in **Layout** and open **Change Colour**, or edit its **Background > Colour**. You can also select several cards together or recolour a subpage's **Back** card. **Reset Colour** restores its default background.

The **Active state colour** setting in **Background > Colour** controls how the card looks when active.

| Choice | Result |
|---|---|
| **Matching** | The active state uses a lighter or darker shade of the card colour. A switch with a custom card colour shows a darker shade while you press it. Cards with the default background use the global active colour. |
| **Global** | Uses the colour from **Screen > Appearance > Active Colour**. |
| **Custom** | Lets you pick a separate active colour. |

Sensor, Door/Window, and Presence cards also need **Active Colour** enabled in their card settings. Artwork, full QR images, and status colours keep their own appearance.

Uploaded card backgrounds stay fully opaque, including when a card is pressed, active or unavailable. The web preview also shows these images at full opacity.

Text, values and units stay solid over an image, with shadows that follow live content changes, wrapping and resizing. Removing the image restores the card's normal text appearance.

## Image Library

Open **Screen > Appearance > Image Library**, below **Subpages**, to manage uploaded card backgrounds. The panel shows thumbnails, image names, and how many cards use each image.

Use **Upload** to add an image, **Rename** to change its name without changing card assignments, or **Delete image** to remove it. Deleting a used image asks for confirmation and clears its card backgrounds first. If image storage is unavailable, follow the [image-storage setup guide](/features/image-storage).

To [use a picture on one card](/features/setup#card-background-images), open **Layout**, edit the card and choose **Background > Image**. You can remove the picture from that card without deleting the file by choosing **Colour** and saving.

## Card Style

Open **Screen > Appearance > Card Style** on your [device setup page](/features/setup).

Choose **Card curve > Small**, **Medium**, or **Large**. Medium is the default. This changes the corners of home-screen and subpage cards, including **Back**, and the preview follows the panel.

## Theme

Open **Screen > Appearance > Theme** on your [device setup page](/features/setup).

Choose a mode:

- **Dark** or **Light** for a fixed appearance.
- **Automatic > Sunrise & Sunset** to switch using the panel's calculated solar times. Set the correct [timezone](/settings/system#time) first; no Home Assistant sun entity is needed.
- **Automatic > Manual** to set **Light from** and **Dark from** in 24-hour `HH:MM` format. The light period can cross midnight; equal times keep Dark active.

Automatic keeps the last appearance while time or solar data is unavailable, and starts in Dark after a fresh boot until that data is known. The clock screensaver keeps its black background and saved text colour.

## Subpages

In **Screen > Appearance > Subpages**, turn on **Show Subpage Chevron on Panel** to mark Subpage tiles in the bottom-right corner of the physical display. In the web editor, click a Subpage card’s chevron to open it. [Subpage cards](/features/subpages)

## Idle

If you navigate to a [subpage](/features/subpages) or leave a popup open and walk away, the panel can automatically return to the home screen after a set amount of time. This keeps the display on the main card grid so it's ready to use the next time you glance at it.

### Idle Settings

Configured in **Screen > Display > Idle** in [Setup](/features/setup).

**Return Home After** — how long the panel waits without a touch before switching back to the home screen. Choose from:

- **Disabled** — stay on whatever screen was last shown
- 10, 20, or 30 seconds
- **1 minute** (the default), 2 minutes, or 5 minutes

### How Idle Works

The idle timer restarts every time you touch the screen. If you're already on the home screen with no popup open, nothing changes. If a subpage or popup is active, the timer closes it and returns to the home screen.

The idle timer runs independently from the [screensaver](/settings/sleep#screensaver). Each uses its own timeout; the panel only returns home first if the idle timeout is shorter.

## Clock Bar

The clock bar is the status strip at the top of the panel. Turn it on under **Screen > Display > Clock Bar > Show Clock Bar**, then open **Layout** to arrange its elements.

On firmware with the fixed clock bar, temperature, time and connectivity stay in their default positions. Select those items in the preview to edit or show and hide them.

### Add and arrange elements

1. Hover over blank space in the clock bar and click **+** beside the **Left**, **Centre**, or **Right** group. You can also right-click blank space and choose **Add element**, or focus the bar and press **Shift+F10** to open the same menu.
2. Choose an element from the list, fill in any settings, and select **Add element**.
3. Drag an element to reorder it or move it to another group. A vertical line marks where it will land.

Select an element and choose **Edit** to change its settings. To use a different type, add that type from the picker. To select several elements, drag a box from blank clock bar space, use Ctrl-click or Command-click to toggle individual items, or Shift-click to select a range.

Right-click a selection to duplicate or delete it, or choose **Prominence > Subtle** to make its contents 40% transparent. **Normal** restores full opacity. Edits save to the panel immediately.

### Available elements

| Element | What it shows |
| --- | --- |
| **Temperature**, **Humidity**, **Power**, **Energy**, **Illuminance**, **Pressure**, **CO₂** | A numeric Home Assistant `sensor` reading. Set the displayed **Unit** and choose **10** for whole numbers or **10.2** for one decimal place. Use the sensor’s own unit so the suffix matches the reading. |
| **Battery level** | A charge icon based on a Home Assistant battery percentage sensor. |
| **Current Weather** | The current condition icon from a Home Assistant `weather` entity, such as `weather.home`. |
| **Clock** | The time in the panel's [time format and timezone](/settings/system#time). |
| **Date** | The date in the panel's [timezone](/settings/system#time), for example **18 Dec**. |
| **Settings** | A connectivity icon that opens Settings when tapped on the panel. |
| **Night mode** | A moon while the [Night Schedule](/settings/sleep#night-schedule) is active. |
| **Device battery status** | The panel's own battery level on supported hardware. |

To show the date beside the time, add **Date** to the same group as **Clock** and drag it into position. **Date** is available on firmware that supports the element and uses the panel clock automatically.

In the **Date** settings, use **Date details** to choose **Day**, **Month**, or **Year**. Drag a detail by its handle or use the up and down arrows to change the display order. The default is day and abbreviated month, such as **18 Dec**. You can also show just the year or arrange all three as **Dec 18 2026**.

The web editor uses live readings from the panel. Numeric sensors show dashes while waiting for a reading. Changing prominence or moving an item keeps its existing reading visible. The three groups share the available width, so items that run out of room can hide temporarily. On subpages and while a card control is open, the title temporarily takes the place of the left group.

### Copy elements and back up the bar

Use **Copy Code** in an element's menu, or **Copy … Elements as Code** for a selection. Right-click blank space and choose **Paste Config** to add the copied elements with their original settings and groups. A clock bar supports up to 12 elements, including duplicates.

The same clock bar layout applies across pages and is included in configuration backups. [Backup](/settings/system#backup)

### Open Device Information

Tap a **Settings** element on the physical panel to see the IP address, Wi-Fi quality on Wi-Fi builds, firmware build, and device name. Tap **Back** to return to your previous page. If you remove all **Settings** elements, add one back from the web editor to restore this shortcut.

If a PIN is saved, Settings also offers **Screen Lock**. Tap it to lock the current view, then touch the screen and enter the PIN to unlock. [PIN protection](/settings/sleep#pin-protection-after-wake)
