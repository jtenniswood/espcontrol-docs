---
title: "Flightradar24 Flights Cards"
description:
  How to show aircraft flying near your home on your EspControl panel using the Flightradar24 integration for Home Assistant.
---

# Flights

A Flights card shows how many aircraft are in your monitored area, how many just entered or exited, or a radar view of their positions. The card uses a sensor from the [Flightradar24 integration](https://github.com/AlexandrErohin/home-assistant-flightradar24) for Home Assistant.

## Setting Up a Flights Card

1. Install **Flightradar24** from **Settings → Marketplace** in Home Assistant 2026.11 or later, then set up the area you want to watch.
2. Add a **Flights** card and choose **Area view**.
3. Set **Flights Sensor** to the corresponding Home Assistant entity. Use the actual entity ID shown in Home Assistant if it differs from the suggestion.
4. **Title** starts with the selected view name in the panel’s language. Enter your own title or clear and save it to use the sensor’s name from Home Assistant.
5. Choose an **Icon**, or leave it on **Auto** to use the icon for the selected view.

| Area view | Flightradar24 sensor |
| --- | --- |
| Current in area | `sensor.flightradar24_current_in_area` |
| Entered area | `sensor.flightradar24_entered_area` |
| Exited area | `sensor.flightradar24_exited_area` |
| Radar | `sensor.flightradar24_current_in_area` |

Entered and exited counts show flights reported on the latest integration refresh. Existing cards using a Home Assistant template sensor can keep using it as their count source.

## Radar View

The **Radar** view draws the aircraft around your home instead of a count. Home is the dot in the centre and north is up. Each aircraft is a small plane, or a helicopter, pointing the way it is flying, with a fading line behind it showing where it has been. Aircraft are colour-coded. Between Home Assistant updates the panel estimates each aircraft’s position along its heading for up to one minute. The number of aircraft and the title stay on the card.

Tap the radar to open a list of the flights, nearest first. Each row uses the aircraft's radar colour and shows its route (for example **London › Madrid**), then its callsign, distance, altitude and speed. An arrow on the right shows whether it is climbing or descending; level flights have no arrow.

### Set Up the Radar Card

1. Install the **EspControl** integration in Home Assistant and allow the panel to perform Home Assistant actions in its **ESPHome** integration settings.
2. In the panel setup, add a **Flights** card and set **Area view** to **Radar**.
3. Choose your Flightradar24 **Current in area** sensor as the **Flights Sensor**. It usually appears as `sensor.flightradar24_current_in_area`.
4. Leave **Radar Range** on **Automatic**, or choose a fixed distance. The inner ring is half the range.

The card centres on the Home Assistant home zone and plots up to 15 aircraft, nearest first. Existing Radar cards with a template sensor can keep using that sensor.

#### Add a Map Background

Set **Radar Range** to **25 km**, turn on **Use OpenStreetMap** and save the card. The display downloads the tiles it needs, dims the map and draws the aircraft and tracks over it. You don't need a map integration, a map image or any YAML changes.

The map covers a 50 × 50 km square centred on your Home Assistant home zone, with north at the top. It fills the card, cropping the edges on wide or tall layouts. The map only appears at the 25 km range.

The first download needs internet access and can take a little time. The display caches the tiles across restarts and checks for updates when they expire. Flight updates don't download the map again. OpenStreetMap receives your public IP address and the tile requests for your area. Flight details stay out of these requests. The card includes the [OpenStreetMap contributors credit](https://www.openstreetmap.org/copyright) automatically.

#### Use Your Own Map

Turn off **Use OpenStreetMap** to choose an image or camera under **Home Assistant map**, or upload a PNG, JPEG or WebP under **Map background**. Use a square, north-up image covering 50 × 50 km around your home zone. For uploads, choose a light background as the display saves a dimmed copy.

Turn on **OpenStreetMap attribution** if your own image uses OpenStreetMap so the credit stays visible after cropping. Choose **Remove map** to clear an uploaded image.

The radar looks best on a card that is 2×2 or larger. On a 3×3 screen it can also fill the whole screen: choose **Extra Large (3x3)** from the card's size menu.

Aircraft are drawn as helicopters when their type code or model name identifies them as one.
