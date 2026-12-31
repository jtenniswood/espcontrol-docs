---
title: Next-track covers on the 10-inch V3 test build
description: Set up a Home Assistant automation to preload the next track’s artwork on the 10-inch V3 test build.
---

# Next-track covers on the 10-inch V3 test build

This opt-in firmware build is for the Guition ESP32-P4 JC8012P4A1 V3 panel. It uses the standard V3 display firmware.

The optional Home Assistant action `esphome.<node>_preload_cover_art` downloads one JPEG for the next track. A Cover Art card or the cover-art screensaver must have requested artwork for that player to establish the target size. The device uses the prepared pixels when that player reports the matching `media_content_id` and the view still needs the same dimensions and crop mode. A miss follows the usual artwork path.

## Supply the prediction

Use a Home Assistant automation or script with four string fields:

| Field | Value |
| --- | --- |
| `player` | Exact media player entity used by the display, including the domain. For a universal player this may differ from the queue provider. |
| `current_track` | The currently playing `media_content_id` on the displayed entity. |
| `next_track` | The value the display's player will publish as `media_content_id` when the predicted item starts. |
| `artwork_url` | Absolute URL for the predicted item's JPEG, reachable by verified HTTPS or local HTTP. It must identify that item's artwork. |

The panel can request a larger image when the queue supplies a small thumbnail from a recognized Music Assistant image proxy, Subsonic cover endpoint or plain Apple Music CDN link. For example, an 800-pixel view can request a 1024-pixel Music Assistant thumbnail. Larger images can use more bandwidth. For signed links and other providers, supply a JPEG large enough for the biggest view you use.

For Music Assistant, call `music_assistant.get_queue` on its speaker entity, inspect the response in the automation trace, and map the next item's identity and artwork to those fields. Confirm the ID against the displayed player's state in Developer Tools. A provider URI, a queue entry ID and a universal player's media content ID can differ. A local image proxy must serve the specific predicted item. An endpoint that always serves the currently playing track cannot supply a prediction.

This automation reads the Music Assistant queue when the track changes. The panel gives the previous prediction a short grace period, so the automation can send the following track straight away. If the automation trace shows the previous queue item, add a short delay before the queue lookup. Replace both player names if your queue provider and displayed player differ. Music Assistant returns the artwork and URI under `next_item.media_item`. Use the final image URL. A public CDN must present a trusted HTTPS certificate.

```yaml
mode: restart
triggers:
  - trigger: state
    entity_id: media_player.living_room_ma
    attribute: media_content_id
actions:
  - action: music_assistant.get_queue
    target:
      entity_id: media_player.living_room_ma
    response_variable: queue_info
  - variables:
      item: "{{ ((queue_info.get('media_player.living_room_ma', {}).get('next_item') or {}).get('media_item') or {}) }}"
  - action: esphome.my_v3_preload_cover_art
    data:
      player: media_player.living_room_ma
      current_track: "{{ state_attr('media_player.living_room_ma', 'media_content_id') or '' }}"
      next_track: "{{ item.get('uri') or '' }}"
      artwork_url: "{{ item.get('image') or '' }}"
```

For another integration, a template sensor can publish the next track ID as its state and a local JPEG URL as its `artwork_url` attribute. This example also runs when just the artwork attribute changes. Replace the action with the one listed for your V3 in Home Assistant.

```yaml
triggers:
  - trigger: state
    entity_id: sensor.living_room_next_cover
actions:
  - action: esphome.my_v3_preload_cover_art
    data:
      player: media_player.living_room
      current_track: "{{ state_attr('media_player.living_room', 'media_content_id') or '' }}"
      next_track: "{{ states('sensor.living_room_next_cover') if has_value('sensor.living_room_next_cover') else '' }}"
      artwork_url: "{{ state_attr('sensor.living_room_next_cover', 'artwork_url') or '' }}"
```

## Queue changes and interruptions

- If you reorder the queue or correct the artwork URL, send the updated prediction. The panel discards the previous cover for that transition. Repeating the same prediction while it downloads or waits on the panel avoids a second download.
- After a failed download, the panel ignores repeats of the same prediction for 30 seconds from the start of that attempt. You can send a corrected URL immediately.
- When the queue clears, send empty `next_track` and `artwork_url` fields. Clear `current_track` too when playback stops. Predictions expire after 15 minutes.
- If you switch from the card to the screensaver while the current track is still playing, the panel can prepare the cover again at the new size. You can keep the same automation.
- Visible images take priority. The panel can retry an interrupted preload once if the prediction still matches. If the JPEG exceeds 2 MiB, there is too little memory, or the server redirects or fails certificate verification, the panel requests the usual artwork when the track starts.

## Test on a panel

1. Build `builds/guition-esp32-p4-jc8012p4a1-v3-next-cover.factory.yaml`. Open a Cover Art card and play a track so the panel knows the card size.
2. Predict an upcoming track. Play it and look for `Publishing prepared next cover` in the device log. Repeat with the cover-art screensaver active.
3. If your provider offers thumbnail sizes, send a small thumbnail and inspect the image server’s request log. Check that the requested size suits the card or screensaver and that the artwork looks sharp.
4. While A is playing, predict B and then send a different JPEG URL for B. Play B and check that the corrected cover appears. Repeat with a switch from the card to the screensaver before B starts.
5. Predict B, skip to C, then clear the queue. Check that B never appears over C. Try an unreachable URL and a large image to check that the usual artwork still loads.
6. Compare the time between the player state change and the first visible correct cover with the automation enabled and disabled. Record free PSRAM, largest free block and touch responsiveness during the download.
