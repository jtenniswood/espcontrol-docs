---
title: "GPIO Relay Cards"
description: "Reserve ESPHome pins for external relay modules on compatible EspControl panels."
---

# GPIO Relay

GPIO Relay cards control external relay modules locally, without Home Assistant. They are separate from [Internal Switches](/card-types/internal-relays), which operate a panel's built-in relays.

GPIO Relay is an advanced option for [manual ESPHome installs](/getting-started/manual-esphome-setup). The standard EspControl firmware leaves the feature off.

## Reserve pins in ESPHome

| Display | Expansion GPIOs supported by EspControl |
| --- | --- |
| Guition JC1060P470 (7-inch original, V2 and V3) | GPIO1, GPIO2, GPIO3 |
| Guition JC8012P4A1 (10.1-inch original, V2 and V3) | GPIO2, GPIO3, GPIO4 |
| Guition JC4880P443 (4.3-inch original and V3) | GPIO28, GPIO29, GPIO30 |
| Waveshare ESP32-P4-86 Panel | GPIO2, GPIO3, GPIO4 |

In ESPHome Device Builder, edit the panel's existing manual-install YAML. Add the pins you plan to use to a top-level `espcontrol:` section. If the file already has that section, add the setting to it. For example, a 7-inch panel can reserve two pins:

```yaml
espcontrol:
  gpio_relay_pins:
    - GPIO2
    - GPIO3
```

Reserve only the pins you intend to use. ESPHome checks for conflicts with other components in the YAML. Validate the configuration and install the resulting firmware. Keep using your manual YAML to build future updates so the pin reservation stays in effect.

## Set up the controls

1. On the display's web page, open **System → Advanced → GPIO Relays**.
2. Enable **Arm GPIO relay outputs** and assign one of your reserved pins to each control you need. Each pin can belong to one control. Leave unused controls **Not configured**.
3. Optionally name each control. Enable **Active low** if the relay module turns on at a low signal.
4. Select **Save GPIO settings**. Saving turns all GPIO controls off.
5. Add a **GPIO Relay** card and choose the configured control. Select **Switch** to toggle it or **Push Button** for a 200 ms pulse.

Use a compatible external relay driver or module. GPIO pins provide control signals and cannot power a relay coil directly. Check your exact board's connector pinout and relay module requirements before connecting hardware. These pins cannot simultaneously serve another custom ESPHome peripheral.

EspControl initializes assigned outputs to their off level at startup. Disarming in the web editor turns outputs off and releases them with a pull in the inactive direction. The card picker offers GPIO Relay after at least one output is armed. To remove the feature, disarm the outputs first, remove `gpio_relay_pins` from YAML, and reinstall the firmware. If a new pin list excludes a previously assigned pin, configure the controls again.

GPIO assignments and polarity settings stay on the physical display and are not included in card configuration backups. A restored GPIO Relay card refers to the destination display's control number; check its pin assignment before using it. Factory/customization resets clear GPIO settings.

Test the assigned pin, polarity, switch behavior, and pulse timing with a disconnected load before relying on a control.
