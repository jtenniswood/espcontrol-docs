---
title: Device Performance Tests
description: Compare touch and rendering performance on a physical EspControl panel before and after a firmware update.
---

# Device Performance Tests

Run this optional check when you want to compare how a firmware update feels on a physical panel. It replays the same switch taps, modal navigation, subpage navigation, and slider drags on the same display. Run it locally at any time with compatible firmware and **System → Diagnostics** enabled.

## Prepare a test panel

1. Use the pinned Python environment from [Contributing](./contributing#preparing-a-branch) and run commands from the EspControl firmware checkout. For a protected panel, use the [runtime test credentials](./device-runtime-tests#exercise-a-card).
2. Back up the panel layout. Use a dedicated test panel or a test layout containing only virtual entities. Remove cards, gestures, and automations that can operate physical devices. Use a consistent orientation, theme, brightness, and Home Assistant setup. For the automated run, keep the panel awake and avoid interacting with it. Close the live dashboard after setup.
3. Create a dashboard with a switch, a Light Controls card, a Media Controls card, a subpage with a return path, and a Number Slider. Use the virtual switch `switch.espcontrol_performance` and the number helper `input_number.espcontrol_performance`. Start with the switch off and the slider at the position expected by your fixture. Keep the light and media cards passive during the test.
4. Enable **System → Diagnostics**. Verify that the test entities and their IDs match the intended helpers before running the first benchmark.

<details>
<summary>Example Home Assistant configuration for the virtual entities</summary>

Merge the relevant blocks into your test Home Assistant configuration or package. These examples use [template entities](https://www.home-assistant.io/integrations/template/), a [number helper](https://www.home-assistant.io/integrations/input_number/), and a [universal media player](https://www.home-assistant.io/integrations/universal/) with no child devices.

```yaml
input_boolean:
  espcontrol_performance_switch:
    name: EspControl Performance Switch State
  espcontrol_performance_light:
    name: EspControl Performance Light State

input_number:
  espcontrol_performance:
    name: EspControl Performance
    min: 0
    max: 100
    step: 1

template:
  - switch:
      - name: EspControl Performance Switch
        unique_id: espcontrol_performance_fixture_switch
        default_entity_id: switch.espcontrol_performance
        state: "{{ is_state('input_boolean.espcontrol_performance_switch', 'on') }}"
        turn_on:
          - action: input_boolean.turn_on
            target:
              entity_id: input_boolean.espcontrol_performance_switch
        turn_off:
          - action: input_boolean.turn_off
            target:
              entity_id: input_boolean.espcontrol_performance_switch
  - light:
      - name: EspControl Performance Light
        unique_id: espcontrol_performance_fixture_light
        state: "{{ is_state('input_boolean.espcontrol_performance_light', 'on') }}"
        turn_on:
          - action: input_boolean.turn_on
            target:
              entity_id: input_boolean.espcontrol_performance_light
        turn_off:
          - action: input_boolean.turn_off
            target:
              entity_id: input_boolean.espcontrol_performance_light

media_player:
  - platform: universal
    name: EspControl Performance Media
    unique_id: espcontrol_performance_fixture_media
    state_template: "{{ 'idle' }}"
```

</details>

## Calibrate the fixture once per panel layout

Copy [the example fixture](https://github.com/jtenniswood/espcontrol/blob/main/scripts/fixtures/device-performance-example.json) to a local file. The coordinates and colours in the example illustrate the format. Replace them with values from your panel and keep the resulting fixture with the baseline reports.

Capture each relevant screen in turn and sample stable pixels. Use a fresh PNG filename each time and a pixel coordinate measured from the top-left of the displayed image.

```sh
python3 scripts/test_device_performance.py --host PANEL capture dashboard.png \
  --point 67 83 --point 451 415
```

- Set `geometry` to the PNG width and height.
- Set the gesture's `start` and optional drag `end` in PNG pixels. Set `region` to the smallest rectangle that should redraw, as inclusive left, top, right and bottom coordinates.
- Put two or more stable pixel checks in each `before` and `after` list. At least one shared point should change colour when the view changes. The even-count tap burst finishes in its original state. Choose points away from clocks, text edges, media artwork, animations, and other changing content.
- Enter the expected Home Assistant action count. For the single switch toggles, use `confirm_switch` to also require the returned state. The built-in switch and slider fixtures are the only targets allowed to send Home Assistant actions during replay.
- Keep the steps in the order you interact with the panel. Pair each open with its close, each switch on with its off, and each slider movement with the reverse movement. Leave the panel in the starting view after the last step so the sequence can repeat. Run Quick once to check the fixture and inspect the warm-up PNGs before recording a Standard baseline.

## Record and compare

With the reference firmware running, record a baseline in a new directory. Keep the earliest approved report as a historical reference and record a separate stable reference when you choose to update it.

```sh
python3 scripts/test_device_performance.py --host PANEL run fixture.json \
  --test-layout --mode standard --output performance/stable
```

After installing the update, restore the same starting view and use the same fixture and mode. Both builds need support for performance diagnostics.

```sh
python3 scripts/test_device_performance.py --host PANEL run fixture.json \
  --test-layout --mode standard --output performance/candidate \
  --baseline performance/stable/report.json \
  --baseline performance/historical/report.json
```

Each run warms the views with one pass, then measures 10 cycles in Quick, 50 in Standard, or 200 in Extended. Duration depends on the number of steps and the panel's capture speed. Extended also reports early and late response times to help spot a slowdown that develops during a long session. In Codex, use the repository's `/test-performance` skill to run these commands for a prepared display or the prepared lab panels.

## Read the report

Open `report.md` for the comparison. The directory also contains `report.json`, individual device traces in `samples.jsonl`, and screenshots from the warm-up or a mismatched view. Review the screenshots before sharing them.

- Input timing starts when the panel queues the gesture. Frame timing ends when LVGL finishes a refresh that touched the configured region. Leave the timed region free of unrelated updates, especially on panels that refresh the whole display. The screenshots verify the settled state after timing. Screen scanout and the physical touch controller are measured by the video check below.
- The report also shows Home Assistant command dispatch and switch state return, slider refresh rate and longest gap, and changes in free and contiguous memory. An incomplete gesture, wrong view, rejected action, disconnect, crash, or restart fails the run.
- Quick compares median times. Standard and Extended also compare the 95th percentile for latency. Initial thresholds flag a warning at 10% slower and a regression above 20%, with a minimum 10 ms change for timing. Slider frame rate uses a 2 fps minimum change, and memory uses an 8 KiB minimum drop. Repeat a flagged result. Run the same firmware twice first to see how much variation is normal for your panel.
- Exit status 0 covers a recorded run, pass, or warning. Exit status 1 covers failures and potential regressions. Exit status 2 covers invalid setup before the run.

## Measure physical touch and wake

Record the panel and your finger in the same constant-frame-rate clip at 120 or 240 fps if available. Keep the sleep mode, brightness, starting view, and camera angle the same on both builds.

1. With the dashboard awake, record at least five taps on the virtual switch. Find the first frame showing finger contact and the first frame showing visible feedback.
2. Let the panel enter its usual sleep mode. Record at least five physical wake taps and note the first frame showing finger contact and the first frame showing the dashboard. Check that the wake tap did not also activate a card. If you care about more than one sleep mode, keep separate observations for each.
3. Make at least ten short taps on the virtual switch. Count how often the panel registered them, including duplicates. A mismatch fails the physical short-tap check.
4. Save the real recording frame rate, frame pairs, and counts in a JSON file. Pass it as `--physical physical.json` when recording the baseline and when comparing a candidate.

```json
{
  "fps": 120,
  "touch": [[10, 16], [70, 76], [130, 137], [190, 196], [250, 256]],
  "wake": [[310, 325], [430, 446], [550, 564], [670, 685], [790, 806]],
  "short_taps": [10, 10]
}
```

Use the same video frame rate for both runs. Physical latency comparisons allow at least two camera frames of variation. Turn off Diagnostics when finished if it was previously off.

## Run benchmarks overnight

The EspControl nightly lab runner can run the same benchmark after installing
and verifying its firmware. Enroll each dedicated panel with its calibrated
fixture. The first complete run can become its fixed reference, or you can
supply a saved reference from the same panel. The job repeats a timing slowdown
and opens or reuses a GitHub issue when the same metric regresses on both runs.
Reports and screenshots stay on the lab host. See the [nightly lab setup
guide](https://github.com/jtenniswood/espcontrol/blob/main/.github/nightly-panel-testing.md)
for enrollment and GitHub reporting.
