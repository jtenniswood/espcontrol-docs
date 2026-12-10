---
title: "Show Home Assistant Calendar Events on Your Touchscreen"
description: Set up EspControl Calendar, Agenda, Now and Next cards, colour-code multiple calendars, and browse events on your panel.
---

# Calendar

Use the **Calendar** card to see plans from Home Assistant on your EspControl panel. Choose a **Type** in the web editor to decide what the card shows.

| Type | What it shows |
| --- | --- |
| **Calendar** | Opens a full-screen calendar with Day, Multi Day and Month views |
| **Agenda** | Up to three events per day for today and tomorrow, grouped by day |
| **Now** | The current event, or **Free** between events |
| **Next** | The next event, looking up to 30 days ahead |

## Set up a Calendar card

1. In Home Assistant, make sure you have a calendar entity such as `calendar.family`. Enable **Allow the device to perform Home Assistant actions** for your panel so it can request events. [Enable Home Assistant actions](/getting-started/home-assistant-actions)
2. Open the panel’s web editor, go to **Layout**, select an empty slot on Home or a subpage and choose **Calendar** in the card picker.
3. Choose the **Type** and select a Home Assistant calendar. The full-screen **Calendar** type appears on firmware that supports it.
4. For the full-screen type, open **Calendar settings** to choose the **Starting view**, **Week starts on** and **Maximum days in Multi Day**. **Automatic** opens Multi Day on roomy landscape displays and Day on compact panels.
5. Select **Save**, then check the card on the panel. The web editor uses sample data.

To see the next event without opening the calendar, make the card at least two columns wide. Under **Card Settings**, turn on **Show next event on wide cards**. This preview looks at today and tomorrow. It is off by default.

## Combine calendars and choose colours

Choose **Calendar** as the card type to combine up to eight calendars. **Agenda**, **Now** and **Next** each use one calendar.

1. Choose your first calendar, such as `calendar.family`.
2. Select **+** and choose a different entity, such as `calendar.school`. Repeat for each additional calendar.
3. Use the colour picker below each calendar to give it a distinct colour. Select **Default** to clear a colour.
4. Select **Save** and open the calendar on the panel. Tap an event to check which calendar it came from.

In **Day** and **Multi Day**, a coloured strip identifies the calendar even when the card's **On** or **Off** colour fills the event. In **Month**, the calendar colour appears on event titles where space allows. The **On** colour highlights events in progress and today's tile.

To stop showing an additional calendar, select **Remove** beside it and save. This leaves the calendar and its events in Home Assistant.

## Browse the full-screen calendar

Tap the Calendar card to open it. The view icon cycles through **Day**, **Multi Day** and **Month**. Swipe left or right or use the arrows to move by one day, the number of displayed days, or one month, respectively. Tap the calendar icon between the arrows to return to today. Hold the view icon to refresh the events.

- **Day** lists all-day events first, then timed events in start-time order. Overlapping events have separate rows. Empty hours take up no space.
- **Multi Day** puts events on an hourly grid. All-day events stay above the timeline as you scroll. Overlapping timed events appear side by side as space allows. Tap a date heading to open its Day agenda.
- **Month** highlights today’s tile. Wider panels show event titles, and compact panels use counts or dots. Tap a date to open its Day agenda.

Tap an event to see its dates, times and source calendar. Location and notes can appear when Home Assistant provides a matching event. A question mark marks an event that the source reports as tentative. Assigned profiles can also appear in the event details. Use the back chevron to return. On a busy day, **More** opens additional event pages when available.

## Use Agenda, Now and Next on the dashboard

Resize **Agenda** to Wide, Tall or larger. On wide cards, today and tomorrow sit side by side. On tall cards, they stack. **Now** and **Next** fit in one slot. Use **Supporting Information** to choose Countdown, Time Range or Off.

Tap **Now** or **Next** on supported firmware to open today’s full-screen Day agenda for that card’s calendar. Use the arrows or swipe to browse other dates.

## Edit Home Assistant Local Calendar events

On supported firmware, the optional EspControl Calendar integration lets the panel create, edit and delete events in authorised Home Assistant Local Calendars. Download the integration folder, copy it to `custom_components/espcontrol_calendar` beside `configuration.yaml`, add the calendar entities that can be edited and restart Home Assistant. [EspControl Calendar integration files](https://github.com/jtenniswood/espcontrol/tree/fde710a7f434136ea01ec9c7dff570208fc273bb/common/homeassistant/custom_components/espcontrol_calendar)

```yaml
espcontrol_calendar:
  writable_calendars:
    - calendar.family
```

In the panel’s editor, turn on **Allow editing on this panel** beneath each authorised Local Calendar and save. Tap **+ Event** in the full-screen calendar, or open an existing event to use **Edit** or **Delete**. Enter calendar dates as `YYYY-MM-DD` and timed events in 24-hour format, such as `14:30`. For an all-day event, select the last day you want included as the end date. Editing or deleting a repeated event applies to the selected occurrence. Use **Profiles** to change the event’s assignment when the installed integration supports it. If the panel shows **Check calendar to confirm** after saving, check Home Assistant before trying again.

## If events are missing

- If only one calendar appears, reopen the card editor and check that the **Type** is **Calendar** and that each calendar has a different entity ID. Selecting the same entity twice only adds it once.
- Find the event in Home Assistant and open the same date in **Day** on the panel. This shows overlapping events in separate rows, including events that would not fit on a Month tile.
- If the panel shows **Calendar unavailable** or reports a timeout, verify that the calendar entity is available in Home Assistant and the panel can perform actions. Then hold the view icon to refresh. [Enable Home Assistant actions](/getting-started/home-assistant-actions)
- While Home Assistant is offline, the full-screen calendar can show the last range it loaded and when it refreshed.
