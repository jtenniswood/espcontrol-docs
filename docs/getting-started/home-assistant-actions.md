---
title: "Allow EspControl to Control Home Assistant Devices"
titleTemplate: :title
description:
  How to allow your EspControl touchscreen to perform Home Assistant actions so it can control lights, switches, and other devices.
---

# Let the panel control your devices {#allow-espcontrol-to-control-home-assistant-devices}

Allow Home Assistant actions once so your panel can turn on lights, run scenes and control other devices.

## Enable actions

1. In Home Assistant, open **Settings → Devices & services** and select the **ESPHome** integration by its name.

2. Find your EspControl panel and select its **Configure** gear.

   ![The Configure gear next to an EspControl panel in the ESPHome integration](/images/ha-actions-step-3.png)

3. Tick **Allow the device to perform Home Assistant actions** and select **Submit**.

   ![Home Assistant options with the actions checkbox ticked](/images/ha-actions-step-4.png)

4. If the panel is waiting on its setup screen, tap **Done**.

You’re ready to [add your first control](/features/setup#set-up-your-first-controls). Home Assistant remembers this setting across updates and restarts.

::: details Where to find the ESPHome integration

![Home Assistant showing the new device under Discovered](/images/ha-actions-step-1.png)

Select the ESPHome integration name to open its configuration page.

![Home Assistant showing the ESPHome integration](/images/ha-actions-step-2.png)

:::

## If you can’t find your panel {#device-not-showing-up}

[Add the panel to Home Assistant](/getting-started/install#add-to-home-assistant) before enabling actions.

<span id="what-if-i-skip-this"></span>

Without this permission, the panel can still display readings. Tapping controls and requesting weather forecasts need actions enabled.

<span id="find-more-entities-or-narrow-results-by-room"></span>

## Search for Home Assistant entities

You can enter entity IDs directly when adding cards. To browse your devices by name or room in the panel editor, [set up live search](/guides/entity-search) with the optional EspControl companion integration.
