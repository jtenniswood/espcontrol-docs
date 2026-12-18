---
title: "Group Home Assistant Speakers from Your Touchscreen"
description: Set up Home Assistant speaker discovery, join compatible speakers, and control group volume from EspControl.
---

# Speaker Groups

Speaker Group opens the speaker panel directly, without the playback, progress, and single-player volume tabs. It lets you join and unjoin compatible speakers and control the volume of speakers that are currently grouped.

## Before You Start

Speaker grouping needs at least two speakers from a platform that supports Home Assistant's `media_player.join` and `media_player.unjoin` actions. Support depends on the integration and player; listing a speaker in the discovery sensor does not make it compatible. See Home Assistant’s [media player actions](https://www.home-assistant.io/integrations/media_player/#list-of-actions).

First, try joining the same speakers in Home Assistant. Home Assistant can reject a request to join speakers from different platforms, such as a Sonos speaker and a Google Cast speaker.

The panel must also be allowed to run `media_player.join`, `media_player.unjoin`, and `media_player.volume_set`; see [Enable Actions](/getting-started/home-assistant-actions).

## Set Up Speaker Discovery in Home Assistant

1. Open **Settings > Devices & services > EspControl Assistant** and find a configured panel.
2. Choose **Add speaker group** on that panel's integration entry.
3. Select your music system. EspControl Assistant looks for integrations with at least two media players that advertise grouping support. Systems such as Sonos, Denon HEOS, and Music Assistant can appear here when their players support grouping.
4. Name the helper and choose the speakers that can play together. Include the main speaker you plan to use on the card. If you use Music Assistant, select its versions of those speakers.
5. Save the helper. Home Assistant creates a sensor with the selected speakers' names, availability, and volume levels. Open the speaker group entry to find its sensor and copy the entity ID.

You can use the sensor from any EspControl panel. To change the music system or add speakers later, choose **Reconfigure** on the speaker group entry. The helper belongs to the panel's EspControl Assistant entry and is removed if you delete that entry from Home Assistant.

## Add the Card in EspControl

1. Select a card and change its type to **Media**.
2. Choose **Speaker Group** as the media type.
3. Enter the main speaker entity, for example `media_player.living_room`.
4. Set **Speaker Discovery Entity** to the helper's sensor ID. If it is exactly `sensor.speaker_group`, you can leave this field empty.
5. Save the card.

You can also use **All Controls**. When the selected player supports grouping, its popup includes a **Speakers** tab if the player is already grouped or the discovery sensor lists other speakers.

The main speaker is always selected. Selecting another speaker sends `media_player.join` with the complete selected group; clearing one sends `media_player.unjoin` to that speaker. A row shows a pending state while Home Assistant handles the request. If an integration rejects an incompatible request, the selection is restored and the panel shows an error.

The optional **Speaker Discovery Entity** card setting can point to another compatible discovery sensor. A Home Assistant media-player Group helper can provide a manually maintained list for joining and removing speakers, but it exposes only entity IDs.

The panel reads each grouped speaker's name, volume, and availability from its Home Assistant media player. Group and individual volume controls work without a discovery sensor once speakers are grouped. Use the discovery sensor to list speakers that can join.

## Group and Individual Volume

Individual volume controls appear only for speakers in a multi-speaker group. While grouped, the main Volume tab shows **Group** and its arc represents the arithmetic mean of the available members' current levels. Moving it applies the same difference to each speaker instead of making every speaker equally loud.

For example, `10%`, `25%`, and `40%` has a group level of `25%`. Moving Group Volume to `35%` sends `20%`, `35%`, and `50%`. Volume increases respect the card’s **Maximum Volume** setting, and levels cannot go below `0%`. Lowering the group volume preserves the balance even if a speaker was already above the cap. Group Volume remains disabled until every available member has reported a volume, which avoids losing the existing balance.

## Troubleshooting and Device Testing

- If the **Speakers** tab does not appear, check that the main player supports grouping. To find speakers to add, check that the card points to the right sensor and that its `data` attribute lists your speakers in **Developer Tools > States**.
- If a music system does not appear during setup, bring its speakers online and check that Home Assistant offers the **Join media players** action for them. If an individual speaker is missing, check that you selected it in the helper and that its entity is enabled.
- If adding a speaker fails, try the same join in Home Assistant first. The speakers may not be compatible, or the integration may not support grouping.
- If the panel can show speakers but cannot change them, check the panel's Home Assistant action permissions.
- If volume controls are missing or a speaker shows `--`, check that the group has at least two speakers and that each member is available in Home Assistant and reports a `volume_level` value.
- Change membership and volume in Home Assistant and confirm the panel updates.
- Reconnect or restart a speaker and confirm its state returns without reopening the card.

## Existing YAML Setups

Existing template sensors still work. To switch to the helper, create it first and point the card to the new entity ID. If the old sensor already uses `sensor.speaker_group`, Home Assistant may give the helper a suffix such as `_2`. Test grouping with the new sensor before removing the old template.

<details>
<summary>Manual setup for older versions of the integration</summary>

Add one of the following examples to Home Assistant's `configuration.yaml`. If you already have a `template:` section, add the `- sensor:` entry there. If you use `template: !include templates.yaml`, add it to that file without the top-level `template:` line. Check your configuration and restart Home Assistant.

#### Sonos and similar integrations

This example lists Sonos players using the comma-separated format supported by existing EspControl installations. For another integration that supports joining and unjoining your speakers, replace both instances of `sonos` with its Home Assistant integration name, such as `heos`. Include the main speaker and the speakers you want to join.

```yaml
template:
  - sensor:
      - name: "Speaker Group"
        unique_id: speaker_group
        state: >
          {%- set s = integration_entities("sonos") | select("match", "media_player") | list -%}
          {{ s | count }}
        attributes:
          data: >
            {%- set s = integration_entities("sonos") | select("match", "media_player") | list -%}
            {{ s | map("replace", "media_player.", "") | join(",") }}|{{ s | map("state_attr", "friendly_name") | join(",") }}|{{ s | map("state_attr", "volume_level") | join(",") }}
```

#### Music Assistant

[Music Assistant 2.8 introduced player merging](https://www.music-assistant.io/blog/2026/03/25/music-assistant-2-8/), which combines multiple protocols for the same physical speaker into one player. Use this template to list its media players. Only include players that can be grouped together. To restrict the list, replace the `set s = ...` expression in **both** `state` and `data` with an explicit list, for example `{%- set s = ["media_player.living_room", "media_player.kitchen"] -%}`. Use the Music Assistant entity IDs for those players.

```yaml
template:
  - sensor:
      - name: "Speaker Group"
        unique_id: speaker_group
        state: >
          {%- set s = integration_entities("music_assistant") | select("match", "media_player") | list -%}
          {{ s | count }}
        attributes:
          data: >
            {%- set s = integration_entities("music_assistant") | select("match", "media_player") | list -%}
            {%- set ns = namespace(items=[]) -%}
            {%- for entity_id in s -%}
              {%- set available = states(entity_id) not in ["unknown", "unavailable"] -%}
              {%- set ns.items = ns.items + [[entity_id, state_attr(entity_id, "friendly_name") or entity_id, state_attr(entity_id, "volume_level"), available]] -%}
            {%- endfor -%}
            v2|{{ ns.items | to_json }}
```

In **Developer Tools > States**, check the new sensor's entity ID and use it in the card's **Speaker Discovery Entity** setting.

</details>
