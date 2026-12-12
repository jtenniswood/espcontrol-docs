---
title: Diagnostics
description: Enable EspControl Diagnostics, capture a screenshot of your display, and download recent device logs.
---

# Diagnostics

Open **System > Diagnostics** on your [device setup page](/features/setup), just above **Factory Reset**, and turn on **Enable Diagnostics**. It’s off by default and remembers your choice across restarts. The tools are available on all EspControl displays with firmware that supports Diagnostics.

## Capture the Screen

1. Wake the physical display and open the page or popup you want to capture.
2. In Diagnostics, choose **Capture current frame** to preview what the display is showing.
3. Choose **Download capture** or right-click the preview and use your browser’s **Save Image** option to save a PNG at the display’s native resolution.

If the panel goes to sleep, wake it and capture again.

## Test a touch gesture

With Diagnostics enabled and the display awake, capture the screen and choose a point on the full-resolution PNG. Count pixels from the top-left corner, starting at zero. Touches activate the real controls on the display, including any Home Assistant actions those controls trigger.

In **Home Assistant → Developer tools → Actions**, select the display’s ESPHome action ending in `_emulate_touch`. For example, this taps the point 120 pixels across and 80 pixels down. Replace the action name with the one for your panel.

```yaml
action: esphome.my_panel_emulate_touch
data:
  x: 120
  y: 80
  end_x: 120
  end_y: 80
  duration_ms: 100
response_variable: touch_result
```

For a long press, keep both points the same and use `3500` milliseconds to pass the panel’s three-second hold threshold. For a swipe or slider drag, supply a different end point. Both points must be inside the image and the duration must be between 1 and 5000 milliseconds.

An `accepted` response means the panel started the gesture. Wait for the duration and any screen animation, then capture another frame to check the result. A `busy` response means a previous gesture is still running. For `invalid`, check the bounds and duration. For `disabled` or `not_ready`, enable Diagnostics or wake the display before trying again.

## Export Device Logs

1. Enable Diagnostics before reproducing the problem you want to report.
2. Once the problem occurs, choose **Export device logs** to download `espcontrol-device-logs.txt`.

The export includes a limited history of recent entries collected while Diagnostics was enabled during the current boot. Download the file before restarting the display or turning Diagnostics off, since both clear that history.

If you have an EspControl checkout, you can also [follow live logs over the network](/reference/device-runtime-tests#follow-live-device-logs) while reproducing an issue.

If the device setup page is unreachable or you need to record logs from startup, [collect logs over USB](/reference/collect-usb-logs).

If the dashboard asks you to update the display firmware, open [System > Firmware](/settings/system#firmware) to check for a version that includes Diagnostics.

## Check memory in Home Assistant

On the device page provided by the EspControl Integration, **Memory: Heap Largest Block** and **Memory: PSRAM Largest Block** show the size of the largest free block in kilobytes (kB). **Memory: Heap Free** and **Memory: PSRAM Free** show the percentage of memory available in each pool.
