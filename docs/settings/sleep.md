---
title: "Sleep & Schedule Settings"
description: Choose when your EspControl screen sleeps, what it shows while idle and how it wakes. Set overnight hours, media cover art and an optional wake PIN.
---

# Sleep & Schedule

To turn the screen off when nobody is using it, open **Screen > Sleep & Schedule** on the [panel’s setup page](/features/setup) and start with **Screensaver**. Use **Night Schedule** if you want different behaviour overnight.

## Screensaver

<span id="choose-when-it-starts"></span>

1. Choose **Timer** and set how long the panel waits after the last touch (10 seconds to 1 hour). To use room occupancy instead, choose **Sensor** and enter a **Presence Entity** such as `binary_sensor.hallway_presence`. Presence keeps the panel awake or wakes it, and the screensaver starts when the room clears.
2. Under **Then**, choose **Display Off** to switch off the backlight, or pick another action below.
3. Select **Apply Configuration**. After the panel reconnects, let the timer expire or clear the sensor, then touch the screen to wake it.

**Disabled** is the default and leaves automatic sleep off.

### Choose what it shows {#choose-what-it-shows}

<span id="show-a-sensor-value"></span>

| Action | What you’ll see |
|---|---|
| **Display Off** | The screen goes dark until it wakes. |
| **Screen Dimmed** | Your cards stay visible at the brightness you choose. The first tap wakes the screen. Automatic and Timed [backlight modes](/settings/display#backlight) let you set separate day and night levels. |
| **Clock** | A drifting clock with an optional date. Set its day and night brightness. |
| **Sensor value** | A live reading, such as an EV battery level. Choose a `sensor.*` entity and optionally enter a label and unit. It uses the clock brightness settings. |
| **Camera** | A full-screen photo or camera snapshot. Choose the image source below. |

For **Clock**, **Show Wallpaper** uses your [Appearance background](/features/appearance#background), including a solid colour. Turn it off for a black background. **Wallpaper Dimming** defaults to 25% and darkens only the clock background. The clock and date remain bright. This setting applies to Timer and Sensor modes and is included in backups.

### Show photos or a camera {#show-photos-or-a-camera}

<span id="photos-from-immich"></span>

Set **Camera Entity** to a Home Assistant `camera.*` or `image.*` entity. For an Immich slideshow, use the [companion’s image entity](/immich/#connect-to-espcontrol). Choose **Fit** to keep the whole image visible or **Fill** to crop it to the screen. Images refresh when Home Assistant reports a change. See [camera image limits](/card-types/cameras#practical-limits) for animated GIFs.

<span id="photo-metadata"></span>

Enable **Display Clock** for a time overlay. For a caption, date or location, enable **Display Metadata** and select the **Photo Metadata Entity** sensor. **Background Dimming** darkens the image while keeping the overlays readable.

### Wake from Home Assistant {#wake-from-home-assistant}

Use the panel’s **Screen: Wake** button in a Home Assistant automation. For example, have a front-door sensor press this button when the door opens. It wakes the panel on its current page and restarts the inactivity timer.

<span id="start-the-screensaver-with-a-card"></span>

For a touchscreen shortcut, add a **Screensaver** card in **Layout**. Tapping it starts the selected **Then** action immediately, even during playback or with automatic sleep disabled.

<span id="screen-schedule"></span>

## Night Schedule

<span id="set-the-schedule"></span>

1. Choose **Time** for fixed hours. Set **Night Time** to when night behaviour starts and **Daytime** to when normal use resumes. For example, use `23:00` and `06:00` for an overnight schedule. To follow a sensor instead, choose **Sensor**, enter **Sensor Entity** and select whether **On** or **Off** activates night mode.
2. Under **At Night Time**, choose **Screen Off**, **Screen Dimmed** or **Clock**. Set the brightness for your choice. For **Screen Off**, also choose how long a temporary wake lasts.
3. Select **Apply Configuration** and test the schedule by crossing a time boundary or changing the sensor state.

<span id="how-it-works-with-other-settings"></span>

During fixed night hours, the schedule takes priority over presence wake and media cover art. Touch or press **Screen: Wake** for temporary access in **Screen Off** or **Clock** mode. When the wake period ends, the panel returns to its night setting. To see which rule is active, check **Screen: Display Source** under **Diagnostic** on the panel’s Home Assistant device page.

<span id="manual-wake-and-sleep"></span>

Turning **Display Backlight** off in Home Assistant puts the panel to sleep manually. To have it wake at the next scheduled **Daytime**, enable **Screen: Resume at Schedule On Hour** on the device page. Turning the backlight off during a temporary night wake ends that wake early.

## Cover Art Screen Saver

<span id="set-it-up"></span>

1. Check that your player shows artwork in Home Assistant. Turn on **Show Cover Art** and enter its **Media Player Entity**, such as `media_player.living_room`.
2. Set **Show After** (10 seconds by default). Start playback and leave the panel untouched until the artwork appears.

<span id="screensaver-settings"></span>

**Keep Screen Awake During Playback** is on by default. Turn it off to let the normal screensaver timer or presence sensor take effect during playback. **Show Track Controls** adds Previous, Pause and Next. On 4-inch square panels you can also choose how long track details appear and whether to keep the play/pause button visible.

<span id="external-sources"></span>

For TV, Line-in or HDMI, enable **Show external sources**. Set **External Source Media Entity** if another player supplies the artwork.

<span id="advanced-options"></span>

To limit artwork to a particular app or media type, enable **Advanced Filtering** and enter the matching attributes under **Only Show When**.

### Track details work but artwork is missing {#track-details-work-but-artwork-is-missing}

Check the player’s artwork in Home Assistant. If it appears there, check the host, protocol and port in the panel’s [Home Assistant connection settings](/settings/system#home-assistant-settings). The panel uses that connection to download the image.

## PIN Protection {#pin-protection-after-wake}

Enable **Require PIN after wake**, enter a numeric PIN (1–16 digits) and select **Save**. After waking the screen, enter the PIN and tap the checkmark. The [Screen Lock card](/card-types/screen-lock) uses the same PIN.

- **Randomize keypad layout** shuffles the digits each time the keypad opens.
- **Allow Cover Art play/pause while locked** lets anyone pause or resume playback. Track skipping requires an unlocked screen. On square panels, also enable **Persistent Play/Pause Control**.
- To pause protection and keep the PIN, switch the toggle off. **Clear** removes the PIN. Set it again after restoring a backup.

The PIN protects touchscreen controls. Anyone with access to web setup can change it, so use [web authentication](/getting-started/manual-esphome-setup#advanced-password-protect-the-web-page) to protect the setup page.
