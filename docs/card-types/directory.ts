function guide(name: string, path: string, icon: string, summary: string, target: string, keywords = '') {
  const href = path.startsWith('/') ? path : '/card-types/' + path
  return { name, href, icon, summary, target, keywords }
}

export const groups = [
  {
    title: 'Home controls',
    cards: [
      guide('Lights', 'lights', 'lightbulb-outline', 'Switch lights, dim them or set a colour', 'light', 'brightness colour temperature presets color bulb lamp'),
      guide('Switch', 'switches', 'power', 'Turn a device or helper on or off', 'switch, light, fan, input_boolean', 'toggle'),
      guide('Climate', 'climate', 'thermostat', 'Adjust heating and cooling', 'climate', 'thermostat heat pump air conditioner radiator HVAC temperature'),
      guide('Fans', 'fans', 'fan', 'Set speed, direction and oscillation', 'fan', 'preset'),
      guide('Media', 'media', 'music', 'Control playback and volume', 'media_player', 'music speaker groups now playing track position artwork progress playlist'),
      guide('Cover', 'covers', 'blinds-horizontal', 'Move blinds, shutters and shades', 'cover', 'tilt position curtains'),
      guide('Vacuum', 'vacuum', 'robot-vacuum', 'Start cleaning or send a robot to its dock', 'vacuum'),
      guide('Lawn Mower', 'lawn-mower', 'robot-mower', 'Start, pause or dock a robotic mower', 'lawn_mower'),
    ],
  },
  {
    title: 'Security and access',
    cards: [
      guide('Alarm', 'alarms', 'shield-home', 'Check, arm or disarm an alarm', 'alarm_control_panel'),
      guide('Lock', 'locks', 'lock-outline', 'Lock or unlock a door', 'lock'),
      guide('Doors & Windows', 'doors-windows', 'door', 'See which doors or windows are open', 'binary_sensor, sensor', 'contact sensor'),
      guide('Camera', 'cameras', 'camera', 'Show a snapshot or still image', 'camera, image'),
      guide('Garage Door', 'garage-doors', 'garage', 'Open or close a garage door', 'cover'),
      guide('Gate', 'gates', 'gate', 'Open, close or stop a gate', 'cover'),
    ],
  },
  {
    title: 'Sensors and information',
    cards: [
      guide('Power', 'power', 'transmission-tower', 'Follow live home power and energy flows', 'sensor', 'electricity solar battery grid import export watts'),
      guide('Sensor', 'sensors', 'gauge', 'Show a reading, duration, text or status', 'sensor, binary_sensor, text_sensor or local sensor', 'number numeric live state active inactive icon'),
      guide('Presence', 'presence', 'motion-sensor', 'Show motion or room occupancy', 'binary_sensor, sensor, text_sensor'),
      guide('Weather', 'weather', 'weather-partly-cloudy', 'Show conditions or a daily forecast', 'weather, sensor', 'rainfall humidity temperature wind tomorrow'),
      guide('Flights', 'flights', 'airplane', 'Count aircraft flying near your home', 'Flightradar24 sensor'),
      guide('Date & Time', 'calendar', 'clock-outline', 'Display the local date and time', 'No entity needed for the clock'),
      guide('World Clock', 'timezones', 'weather-cloudy-clock', 'Show the time in another city', 'No entity needed', 'time zone timezone'),
    ],
  },
  {
    title: 'Actions and automations',
    cards: [
      guide('Action', 'actions', 'lightning-bolt', 'Run a scene, script or automation', 'Depends on the action', 'button helper local action input_button input_boolean number input_number select input_select'),
      guide('Slider', 'sliders', 'arrow-up-down', 'Drag to set brightness, speed or a value', 'light, fan, number, input_number', 'fan speed'),
      guide('Option Select', 'option-select', 'view-headline', 'Pick an option from a list', 'select, input_select'),
      guide('Timer', 'timers', 'timer-outline', 'Start, cancel or resume a countdown', 'timer'),
      guide('Trigger', 'buttons', 'gesture-tap', 'Send a custom Home Assistant event', 'No entity needed'),
      guide('Webhook', 'webhooks', 'lan', 'Send an HTTP request from the panel', 'URL'),
    ],
  },
  {
    title: 'Panel features',
    cards: [
      guide('Subpage', '/features/subpages', 'folder-open-outline', 'Open another page of cards', 'Optional state entity'),
      guide('Wifi Sharing', 'wifi-share', 'wifi', 'Share guest WiFi with a QR code', 'No entity needed', 'guest network'),
      guide('Screen Lock', 'screen-lock', 'shield-lock', 'Lock or unlock the touchscreen', 'No entity needed', 'unlock'),
      guide('Screensaver', '/settings/sleep#start-the-screensaver-with-a-card', 'weather-night', 'Start the screensaver immediately', 'No entity needed'),
      guide('Local Sensor', 'local-sensors', 'thermometer', 'Read a sensor on the panel', 'ESPHome sensor or text sensor'),
      guide('Local Action', 'local-actions', 'flash', 'Run a callback on the panel', 'Registered action key'),
      guide('Internal Switches', 'internal-relays', 'light-switch', 'Control a built-in relay', 'Panel relay'),
      guide('GPIO Relay', 'gpio-relays', 'light-switch', 'Control an external relay through a GPIO pin', 'Configured GPIO control'),
    ],
  },
]
