---
title: "Show Home Assistant Camera Snapshots on Your Touchscreen"
description: Add a camera snapshot to your EspControl panel, refresh it on motion or a doorbell press, and fix missing images.
---

# Camera {#show-home-assistant-camera-snapshots}

Use a **Camera Card** to see the latest picture from a doorbell, driveway camera or Home Assistant image entity. Tap the card for a larger snapshot. For a photo that fills the screen while the panel is idle, use the [Camera screensaver](/settings/sleep#show-photos-or-a-camera).

For a dedicated weather radar card, choose **Weather > Radar** and select the same camera or image entity. [Set up a Radar card](/card-types/weather#show-weather-radar)

## Setting Up a Camera Card

1. Open the entity in Home Assistant and check that it shows the picture you want. Copy its entity ID, such as `camera.front_door` or `image.latest_package_snapshot`.
2. On the panel’s [setup page](/features/setup#set-up-your-first-controls), open **Layout**, select an empty **+** slot and choose **Camera Card**. Enter the ID in **Camera Entity**.
3. Under **Image Settings > Image fit**, choose **Show full image** to keep the edges visible or **Crop to fit** to fill the card. The same choice applies to the expanded view.
4. Select **Save**, then **Apply Configuration**. Once the panel reconnects, tap the picture to check the expanded view.

<span id="how-it-works-on-the-panel"></span>

To identify the camera on screen, enter a **Name** and enable **Show Label**. The name also appears in the clock bar when you open the picture.

Under **Card Settings > Supporting Information**, choose **Last loaded** to see when the panel last loaded the picture. For an `image.*` entity, **Image age** uses its Home Assistant image timestamp when available. Choose **Off** to hide the line.

## Refreshing Camera Images

By default the panel updates the snapshot when Home Assistant reports a change. For a `camera.*` entity, use **Refresh Settings > Camera refresh** to choose when the panel requests another picture.

| Mode | When to use it |
|---|---|
| **Off** (default) | Follow updates from Home Assistant. |
| **Periodic** | Keep a visible camera up to date. Choose 5, 10 or 30 seconds between downloads. |
| **On activity** | Refresh a doorbell or motion camera for 30 seconds, with 5 seconds between downloads. Select a **Trigger entity**, such as `binary_sensor.front_door_motion` or `event.front_door_doorbell`. |

A motion sensor switching on or a new doorbell event starts the activity window. Further activity restarts it. These refreshes run while the card or its expanded view is visible. To wake a sleeping panel on motion, use a separate [Screen: Wake automation](/settings/sleep#wake-from-home-assistant).

For an `image.*` entity, Home Assistant signals a new picture through its image-update timestamp. A camera integration may return a cached snapshot, so check the image in Home Assistant if it looks out of date.

### Refreshing cards from Home Assistant {#refreshing-cards-from-home-assistant}

On ESP32-P4 panels, an automation can ask the panel to refresh the Camera cards on its current page. For example, after updating a `local_file` camera, call your panel’s generated ESPHome action.

```yaml
actions:
  - action: local_file.update_file_path
    target:
      entity_id: camera.doorbell_live
    data:
      file_path: /config/www/camera/doorbell-latest.jpg
  - action: esphome.kitchen_panel_refresh_camera_cards
```

Replace the camera, file path and panel action with your own. If the picture URL changes, the panel can load it immediately. For the same URL, requests are limited to one refresh per 30 seconds.

## Practical Limits

Camera, Radar and Media Cover Art cards share a panel-wide limit. Count cards on the home screen **and** all subpages. The full-screen Camera screensaver uses a separate slot.

| Panel | Shared image slots | Maximum GIF download |
|---|---:|---:|
| ESP32-P4 | 6 | 8 MiB, subject to available memory |
| 4-inch ESP32-S3 (4848S040) | 2 | 2 MiB |

JPEG, PNG, BMP and GIF images are supported. One visible card can play an animated GIF at a time. Other GIF cards show their first frame. Tap one to play it in the expanded view. The Camera screensaver also plays GIFs.

On the 4-inch S3, if Home Assistant reports a GIF larger than 2 MiB, the panel can show a still preview when the first frame fits in the download buffer.

For animated weather radar or other GIFs, keep the image within **409,600 pixels** in total (for example, 640 × 640), **1,024 pixels** per side and **512 frames**. A smaller image is easier for the panel to load.

## Troubleshooting

| What you see | What to check |
|---|---|
| **Configure** | Enter a `camera.*` or `image.*` entity and save the card. |
| **Unavailable** or stuck on **Loading** | Open the entity in Home Assistant. If its picture works there, check that the panel can reach the configured host, protocol and port in [Home Assistant](/settings/system#home-assistant-settings). |
| HTTP 403 in the panel logs | Check whether Home Assistant has [banned the panel’s IP address](https://www.home-assistant.io/integrations/http/#ip-filtering-and-banning). If it is listed in `/config/ip_bans.yaml`, remove its entry and restart Home Assistant. |
| **Too many** | Remove a Camera or Media Cover Art card to free a slot. Moving it to a subpage still counts toward the same limit. |
| The picture is cropped | Choose **Image Settings > Image fit > Show full image**. |

## Show Photos from Immich

Set up the [Immich Companion](/immich/#connect-to-espcontrol) and select its Home Assistant `image.*` entity as **Camera Entity**. Choose the photos and slideshow timing in the companion. The panel needs only the entity ID.
