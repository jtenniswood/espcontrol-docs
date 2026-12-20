---
title: Choose an ESP32 Touchscreen for Home Assistant
description: Compare supported EspControl touchscreens by size, card capacity, cameras, networking, and hardware revision before buying or installing.
---

# Choose a screen {#choose-a-home-assistant-touchscreen}

For a few everyday controls, start with the 4-inch Guition 4848S040. If you want more room for controls and readings, choose a 7-inch or 10.1-inch screen. Every supported panel uses the same browser setup.

## Compare supported screens

| Screen | Standard layout | Good for |
|---|---|---|
| [4-inch Guition 4848S040](/screens/4848s040) | 9 slots, square | A bedside panel or a few favourite controls |
| [4.3-inch Guition JC4880P443](/screens/jc4880p443) ([V3 guide](/screens/jc4880p443-v3)) | 6 slots, portrait | A tall, narrow space |
| [4-inch P4 86 Panel ETH-2RO](/screens/p4-86) | 9 slots, square | A compact panel with more room for camera snapshots and album art |
| [7-inch Guition JC1060P470](/screens/jc1060p470) | 15 slots, landscape | Most of a room’s controls on one screen |
| [10.1-inch Guition JC8012P4A1](/screens/jc8012p4a1) | 20 slots, landscape | A larger dashboard with controls and readings together |

Larger cards take up more than one slot. Each [subpage](/features/subpages) uses one slot for **Back**.

## Check the model before you buy or install {#identify-the-hardware-revision-before-installing}

Pick the exact model in the table and check its guide. The 4.3-inch, 7-inch and 10.1-inch Guition screens have hardware revisions that can look alike but need different installers. For the 4-inch P4, look for **ESP32-P4-86-Panel-ETH-2RO** and [check the chip revision](/screens/p4-86#identify). Choose **V3 (Dec 2026 or later)** for v3.1–v3.99 or **V1** for v0.x and v1.x.

The guide also links to a seller and shows what to check for power. For a stand or wall mount, match the exact rear board and cable clearance. [Browse stands and mounts](/reference/3d-printable-stands).

<span id="buy-mount-and-install"></span>

**Already have a supported screen?** [Install EspControl](/getting-started/install).

## What you’ll need

Have Home Assistant running with your devices already added. You’ll need a USB data cable to install EspControl and a suitable power supply for your screen. EspControl uses its own touchscreen cards, so you’ll build the layout on the panel using devices you already have in Home Assistant.

<span id="s3-or-p4"></span>

::: details Camera and album art capacity

The 4-inch Guition 4848S040 has two image slots. The P4 models have six. Camera and Media Cover Art cards share those slots across the whole panel, including subpages. Cameras show snapshots. See the [camera guide](/card-types/cameras#practical-limits) if you’re planning several image cards.

:::

<span id="networking-and-power"></span>

::: details Networking and power

All standard browser installs use **2.4 GHz WiFi**. The JC1060P470 and P4 86 Panel also have documented **advanced Ethernet-only builds** on their model guides. These require manual ESPHome installation, disable WiFi setup, and use different update settings. Switch between networking variants over USB.

Use the model's USB programming port and a data-capable cable for installation. For everyday power, check the exact board's labelled input, voltage, required current, and connector before buying a supply. USB connector shape does not establish support for another voltage or power input.

The Waveshare **ESP32-P4-86-Panel-ETH-2RO** supports USB-C power or its separate DC 6–30 V input, as documented in the [manufacturer's power guidance](https://docs.waveshare.com/ESP32-P4-WIFI6-Touch-LCD-4B/FAQ). This specification applies to that exact board, not the Guition panels. An Ethernet socket does not by itself establish PoE support. Battery measurement is only documented for [compatible JC8012P4A1 battery hardware](/settings/system#battery).

:::
