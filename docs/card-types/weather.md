---
title: "Home Assistant Weather Cards"
description: Show current conditions, daily forecasts or readings from your own weather sensors on an EspControl panel.
---

# Weather

A Weather card shows current conditions, a forecast or a reading from your own weather station. Add a second card to see today’s temperature alongside tomorrow’s forecast.

## Setting Up a Weather Card

1. On your panel’s [setup page](/features/setup#set-up-your-first-controls), open **Layout**, select an empty **+** slot and choose **Weather**.
2. Choose a **Type**. For example, to see tomorrow’s high and low, choose **Forecast** and set **Period** to **Tomorrow**.
3. Enter your **Weather Entity**, such as `weather.forecast_home`, or select your sensor if you chose **Sensor**. For forecasts and predicted rainfall, [enable Home Assistant actions for the panel](/getting-started/home-assistant-actions).
4. Select **Save**, then **Apply Configuration**.

## Read the daily forecast

Tap a forecast card on the panel. Swipe left to see later days and right to go back. The forecast shows up to eight days. If your provider includes the current day, it appears as **Today**.

The upper line connects daily highs and the lower line connects daily lows. The shaded band shows the temperature range. A gap means a reading is missing. Below the graph, the wind icon shows wind speed. The drop shows the chance of precipitation and the expected amount, when available.

![Example panel with current conditions, today’s and tomorrow’s forecasts, and a multi-day forecast](/images/weather-device-mockup.webp)

## Choose what to show

| What you want to see | What to choose |
| --- | --- |
| An icon and a description such as “Cloudy” | **Current Conditions** with your weather entity. |
| Daily highs and lows | **Forecast**, then **Today**, **Tomorrow** or **Week**. Enlarge a Week card to fit more days, up to eight if your provider supplies them. |
| Current temperature, humidity or air pressure | Choose the matching **Type**. Under **Source**, select **Forecast** for your weather entity’s current reading or **Sensor** for your own measurement. |
| Wind direction and speed | **Wind** with your weather entity, or **Sensor** with separate direction and speed sensors. Under **Arrow Points**, choose **From** to point to where the wind comes from or **Towards** to point where it is blowing. The compass label always shows the reported source direction. |
| Rainfall | **Rainfall → Forecast** for today’s predicted amount, or **Rainfall → Sensor** for a measured amount, such as `sensor.rainfall_today`. |
| Visibility | **Visibility** with your weather entity. |

On a **Current Conditions** card, choose **Temperature**, **Feels like** or **Humidity** under **Supporting Information** to show that reading below the condition. **Off** hides the line.

## If a reading is missing

**Forecast unavailable** means the panel has no forecast for the selected day. Check that your weather entity has a daily forecast in Home Assistant and that actions are enabled for this panel. **Last forecast** means the panel is showing the last successful update.

`--` means the selected entity has no value for that reading. Check the entity in Home Assistant.
