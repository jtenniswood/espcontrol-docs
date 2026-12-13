import { ico, symbol } from './icons'
import { themes, details, dayData, objects, maps, startScene } from './scenes'
import { box, paint, cuts, floors } from './artwork'
import { outlines, screenUI, shapeTile, glassPlane, weatherIcon } from './dashboard'
import { compose } from './music'

// The demo only owns elements under this homepage. Nothing is sent to a panel.
export function mountDemo(root) {
  const events = new AbortController()
  const { signal } = events
  const $ = (s, r = root) => r.querySelector(s),
    $$ = (s, r = root) => [...r.querySelectorAll(s)]
  $$('.brand').forEach(
    (el) =>
      (el.onclick = () => {
        go(startScene)
        window.scrollTo(0, 0)
      }),
  )
  function toggleMenu(show) {
    $('header').classList.toggle('open', show)
    $('.mobile').setAttribute('aria-expanded', show)
    $('.mobile').innerHTML = ico(show ? 'x' : 'menu', 25)
  }
  $('.mobile').onclick = () => toggleMenu(!$('header').classList.contains('open'))
  $$('header a').forEach((el) => (el.onclick = () => toggleMenu(false)))
  $('.previous').innerHTML = ico('left', 22)
  $('.next').innerHTML = ico('arrow', 22)
  const wide = () => root.dataset.look === 'sunny'
  $('.player').innerHTML =
    '<div class="track"><strong></strong><small></small></div><div class="transport"></div><div class="mix" hidden><input type="range" aria-label="Demo volume" value="42"></div>'
  let repeat = true,
    shuffle = false
  const transport = $('.transport')
  key(transport, 'Shuffle', 'shuffle', (e) => {
    shuffle = !shuffle
    e.currentTarget.setAttribute('aria-pressed', shuffle)
  })
  key(transport, 'Previous demo', 'prev', () => change(song - 1), 'skip')
  key(transport, 'Play demo', 'play', () => play(), 'listen')
  key(transport, 'Next demo', 'next', () => change(song + (shuffle && Math.random() > 0.5 ? 2 : 1)), 'skip')
  key(transport, 'Repeat', 'repeat', (e) => {
    repeat = !repeat
    e.currentTarget.setAttribute('aria-pressed', repeat)
    if (playing) source.loop = repeat
  }).setAttribute('aria-pressed', repeat)
  const mixes = ['Evening Sun', 'Slow Motion', 'Sunday Radio']
  let song = 0,
    context,
    master,
    source,
    started = 0,
    offset = 0,
    frame,
    playing = false
  const storeLoops = []
  function stop() {
    if (!playing) return
    offset = (context.currentTime - started) % source.buffer.duration
    source.stop()
    source.disconnect()
    playing = false
    cancelAnimationFrame(frame)
    syncUI()
  }
  function syncUI() {
    $('.listen').innerHTML = symbol(playing ? 'pause' : 'play')
    $('.listen').setAttribute('aria-label', playing ? 'Pause demo' : 'Play demo')
    $('.track strong').textContent = mixes[song]
    $('.track small').textContent = ['Jazzy', 'Chill', 'Instrumental'][song]
  }
  function waveTick() {
    if (!playing) return
    $('.seek')?.refresh()
    frame = requestAnimationFrame(waveTick)
  }
  function stamp(t) {
    const seconds = Math.round(t)
    return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0')
  }
  function play() {
    if (playing) {
      stop()
      return
    }
    if (!context) {
      context = new AudioContext()
      master = context.createGain()
      master.connect(context.destination)
      volume()
    }
    context.resume()
    source = context.createBufferSource()
    source.buffer = storeLoops[song] || (storeLoops[song] = compose(context, song))
    source.loop = repeat
    const startedSource = source
    source.onended = () => {
      if (playing && source === startedSource && !repeat) {
        stop()
        offset = 0
        change(song + (shuffle && Math.random() > 0.5 ? 2 : 1))
        play()
      }
    }
    source.connect(master)
    started = context.currentTime - offset
    source.start(0, offset)
    playing = true
    syncUI()
    waveTick()
  }
  function change(i) {
    let was = playing
    stop()
    song = (i + 3) % 3
    offset = 0
    syncUI()
    if (was) play()
  }
  function volume() {
    $('.mix input').style.setProperty('--level', $('.mix input').value + '%')
    if (master) master.gain.setTargetAtTime(+$('.mix input').value / 100, context.currentTime, 0.015)
  }
  $('.mix input').oninput = () => {
    volume()
  }
  const motionPref = matchMedia('(prefers-reduced-motion: reduce)')
  let paused = motionPref.matches,
    activeType = '',
    requestID = 0
  const node = (tag, cls, parent) => {
    const el = document.createElement(tag)
    el.className = cls
    parent.append(el)
    return el
  }
  function addDrift(p, j) {
    let ms = 4700 + ((j * 857 + current * 43) % 2200)
    const dx = (j % 2 ? 1 : -1) * (j % 3 === 1 ? 1.7 : 2.1),
      dy = Math.min(7.8, (100 * (4.5 + (j % 4) * 0.82)) / p.h),
      angle = 1.5 + (j % 3) * 0.4
    const pose = (x, y, a) => ({
      transform: 'translate(' + x * dx + '%,' + y * dy + '%) rotate(' + a * angle + 'deg)',
    })
    p.drift = p.float.animate(
      Array.from({ length: 49 }, (_, i) => {
        let t = (i * Math.PI) / 24
        return pose(Math.sin(t), -Math.cos(t), Math.sin(t - 0.7))
      }),
      { duration: ms, iterations: Infinity, delay: -ms * ((j * 0.381 + 0.24) % 1), easing: 'linear' },
    )
    // Use a continuous, sinusoidal path across the cycle.

    if (paused) p.drift.pause()
  }
  function makeStage(k) {
    const token = ++requestID
    scene.classList.remove('ready', 'fallback')
    $('.sprites').replaceChildren()
    art
      .decode()
      .then(() => {
        if (token !== requestID) return
        const layer = $('.sprites')
        layer.replaceChildren()
        const geometry = cuts[k]
        floors[k].forEach(([x, y, w], i) => {
          const shadow = node('div', 'shade', layer)
          box(shadow, x - w / 2, y - w * 0.014 - 5, w, w * 0.028 + 10)
          if (i !== 2) {
            const a = shadow.animate(
              [
                { opacity: 0.5, transform: 'scaleX(.9)' },
                { opacity: 0.85, transform: 'scaleX(1.08)' },
                { opacity: 0.5, transform: 'scaleX(.9)' },
              ],
              { duration: 5100 + i * 310, iterations: Infinity, delay: -i * 1260, easing: 'ease-in-out' },
            )
            if (paused) a.pause()
          }
        })
        geometry.forEach((desc, j) => {
          if (!desc) return
          const [id, path] = desc,
            p = paint(art, path)
          p.float = node('div', 'drifter ' + id, layer)
          box(p.float, p.x, p.y, p.w, p.h)
          p.fx = node('div', 'react', p.float)
          p.fx.append(p.c)
          if (id === 'panel') return
          addDrift(p, j)
        })
        scene.classList.add('ready')
      })
      .catch((err) => {
        if (token === requestID) {
          scene.classList.add('fallback')
          console.error(err)
        }
      })
  }
  function pauseMotion(off) {
    paused = off
    for (const a of scene.getAnimations({ subtree: true })) {
      if (a.effect.getTiming().iterations === Infinity) {
        if (off) a.pause()
        else a.play()
      } else a.finish()
    }
  }
  motionPref.addEventListener('change', (e) => pauseMotion(e.matches), { signal })
  let levels = { light: 0, cover: 100, fan: 50, heat: 20 }

  let current = startScene
  const trail = $('.trail'),
    scene = $('.scene'),
    art = $('#heroArt'),
    inspector = $('#inspector'),
    controls = $('.controls')
  trail.innerHTML = themes.map(([k, n, ic]) => `<button>${ico(ic, 19)}<span>${n}</span></button>`).join('')
  $('.hint').innerHTML = `<span>${ico('tap', 18)} Try the panel or tap a floating object</span>`
  function go(i) {
    dismiss()
    lastLevel = {}
    thermostat = 'Heat'
    kelvin = 38
    lightColor = '#ff9100'
    levels = { light: 0, cover: 100, fan: 50, heat: 20 }
    current = (i + themes.length) % themes.length
    let [k, n, ic, title, sub, desc] = themes[current]
    root.dataset.look = k

    art.src = '/home/' + k + '.webp'
    art.alt = desc
    makeStage(k)
    $('h1').innerHTML = title + '<span>.</span>'
    $('.scene-summary').textContent = sub
    $$('.trail button').forEach((b, j) => b.setAttribute('aria-pressed', j === current))
    const targets = $('.targets')
    targets.innerHTML = screenUI(k)
    ;[...objects[k], ...maps[k]].forEach(([type, x, y, w, h, mode], j) => {
      const b = document.createElement('button')
      const prop = j < objects[k].length
      const name =
        typeof mode === 'number'
          ? dayData[mode][0] + ' forecast'
          : mode
            ? {
                prev: 'Previous track',
                play: 'Play sample',
                next: 'Next track',
                volume: 'Volume',
                radio: 'Radio',
              }[mode]
            : details[type][0]
      b.className = prop ? 'prop' : 'card'
      b.setAttribute('aria-label', name + ' demo')
      if (prop) b.setAttribute('aria-label', name)
      if (prop) Object.assign(b.style, { left: x + '%', top: y + '%', width: w + '%', height: h + '%' })
      else shapeTile(b, outlines[k][j - objects[k].length])
      b.dataset.mode = mode
      b.dataset.type = type
      b.onclick = () => {
        const id = prop ? cuts[k][j]?.[0] || 'kettle' : null
        deviceControl(type, mode, id, b)
      }
      targets.append(b)
    })
    if (!paused && requestID > 1) {
      scene.animate(
        [
          { opacity: 0.15, transform: 'translateY(8px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        { duration: 320, easing: 'ease-out' },
      )
    }
  }
  $$('.trail button').forEach((b, i) => (b.onclick = () => go(i)))
  $('.previous').onclick = () => go(current - 1)
  $('.next').onclick = () => go(current + 1)
  document.addEventListener(
    'keydown',
    (e) => {
      if (e.key === 'Escape' && !inspector.hidden) {
        e.preventDefault()
        dismiss(true)
        return
      }
      if (e.key === 'Escape') toggleMenu(false)
      if (
        e.defaultPrevented ||
        !inspector.hidden ||
        e.target.matches('input,textarea,select,[contenteditable]') ||
        document.querySelector('.VPLocalSearchBox')
      )
        return
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault()
        go(current + (e.key === 'ArrowLeft' ? -1 : 1))
      }
      if (/^[1-6]$/.test(e.key)) go(+e.key - 1)
    },
    { signal },
  )
  let startTouch
  scene.addEventListener(
    'touchstart',
    (e) => {
      startTouch = inspector.hidden ? e.touches[0] : null
    },
    { passive: true },
  )
  scene.addEventListener(
    'touchend',
    (e) => {
      if (!startTouch) return
      const dx = e.changedTouches[0].clientX - startTouch.clientX,
        dy = e.changedTouches[0].clientY - startTouch.clientY
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.6) go(current + (dx < 0 ? 1 : -1))
      startTouch = null
    },
    { passive: true },
  )
  let projection,
    caller,
    ticker,
    activePage = '',
    lastLevel = {},
    thermostat = 'Heat',
    selectedDay = 0,
    lightColor = '#ff9100',
    kelvin = 38
  const modalTabs = $('.device-tabs'),
    backKey = $('.device-back')
  const palette = {
    'Warm white': '#FFE6B3',
    White: '#FFFFFF',
    'Cool white': '#DCEBFF',
    Yellow: '#FFD400',
    Orange: '#FF7A00',
    Vermilion: '#FF2600',
    Red: '#FF1744',
    Pink: '#FF4081',
    Magenta: '#D500F9',
    Violet: '#7C4DFF',
    Blue: '#2979FF',
    Cyan: '#00E5FF',
    Turquoise: '#00B8D4',
    Green: '#00C853',
    'Light green': '#7ED321',
    Lime: '#AEEA00',
  }
  const pages = {
    light: [
      ['power', 'Power'],
      ['bulb', 'Brightness'],
      ['temp', 'Colour temperature'],
      ['palette', 'Colours'],
    ],
    heat: [
      ['temp', 'Temperature'],
      ['fire', 'Mode'],
      ['fan', 'Fan mode'],
    ],
    fan: [
      ['power', 'Power'],
      ['speed', 'Speed'],
    ],
    cover: [
      ['level', 'Position'],
      ['vertical', 'Controls'],
      ['blinds', 'Presets'],
    ],
    sound: [
      ['music', 'Playback'],
      ['time', 'Progress'],
      ['volume', 'Volume'],
      ['speakers', 'Speakers'],
    ],
  }
  function positionDevice() {
    if (inspector.hidden) return
    const key = themes[current][0],
      W = wide() ? 1024 : 720,
      H = wide() ? 600 : 720
    const size = scene.getBoundingClientRect()
    const sx = size.width / 1672,
      sy = size.height / 940.5
    projection = { ...glassPlane(key, W, H), sx, sy }
    // Centre the transform so browsers that flatten 3D layers keep the controls centred.
    const { a, c, d, f, g, h, point } = projection
    const [X, Y] = point(W / 2, H / 2),
      z = 1 + (g * W) / 2 + (h * H) / 2
    const m = [
      ((a - X * g) * sx) / z,
      ((d - Y * g) * sy) / z,
      0,
      g / z,
      ((c - X * h) * sx) / z,
      ((f - Y * h) * sy) / z,
      0,
      h / z,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
    ]
    Object.assign(inspector.style, {
      width: W + 'px',
      height: H + 'px',
      left: X * sx - W / 2 + 'px',
      top: Y * sy - H / 2 + 'px',
      transformOrigin: 'center',
      transform: 'matrix3d(' + m.join(',') + ')',
    })
  }
  const observer = new ResizeObserver(positionDevice)
  observer.observe(scene)
  function onGlass(e) {
    const { a, c, d, f, x, y, g, h, sx, sy } = projection,
      r = scene.getBoundingClientRect()
    const U = (e.clientX - r.left) / sx,
      V = (e.clientY - r.top) / sy
    const A = a - g * U,
      B = c - h * U,
      D = d - g * V,
      E = f - h * V,
      det = A * E - B * D
    return [((U - x) * E - (V - y) * B) / det, ((V - y) * A - (U - x) * D) / det]
  }
  function key(parent, label, icon, fn, style = '') {
    const b = document.createElement('button')
    b.className = style
    parent.append(b)
    b.setAttribute('aria-label', label)
    b.innerHTML = icon ? symbol(icon) : label
    b.onclick = fn
    return b
  }
  const hint = $('.hint span'),
    initialHint = hint.innerHTML
  const hints = {
    Brightness: 'Drag up or down to dim the light',
    Speed: 'Drag up or down to change fan speed',
    Position: 'Drag up or down to move the blinds',
    'Colour temperature': 'Drag up or down to change the colour temperature',
    Temperature: 'Drag the dial or tap + and −',
    Volume: 'Drag the dial or tap + and −',
    Colours: 'Tap a colour to change the light',
    Playback: 'Tap play to listen',
    Progress: 'Drag to seek through the track',
    Mode: 'Choose a climate mode',
    Power: 'Tap to switch on or off',
    Presets: 'Choose a blind position',
    Controls: 'Raise, stop or lower the blinds',
    rain: 'Tap a day to see the weather',
    sun: 'Tap a day to see the weather',
  }
  function dismiss(restore = false) {
    if (inspector.hidden) return
    clearInterval(ticker)
    stop()
    inspector.hidden = true
    scene.classList.remove('engaged')
    activeType = ''
    activePage = ''
    hint.innerHTML = initialHint
    $$('.card').forEach((el) => {
      el.classList.remove('lit')
      el.inert = false
    })
    if (restore && caller?.isConnected) caller.focus({ preventScroll: true })
  }
  let climateFan = 'Auto',
    climatePreset = 'Home'
  const speakerGroup = new Set(['Lounge'])
  function configureNavigation(type, origin) {
    const weather = ['rain', 'sun'].includes(type)
    const i = $$('.card').indexOf(origin),
      k = themes[current][0]
    const lights =
      {
        sunny: { 1: 'Ceiling', 5: 'Lamp', 6: 'Hall' },
        kitchen: { 0: 'Island', 1: 'Spots' },
        night: { 1: 'Bedside', 5: 'Hall' },
      }[k] || {}
    const label =
      {
        light: lights[i] || 'Ceiling',
        heat: wide()
          ? 'Central Heating'
          : k === 'night'
            ? 'Bedroom'
            : k === 'kitchen'
              ? 'Kitchen'
              : 'Living room',
        cover: 'Blinds',
        sound: 'Lounge',
        rain: 'Weather',
        sun: 'Weather',
      }[type] || details[type][0]
    inspector.classList.toggle('weather', weather)
    backKey.innerHTML = symbol(weather ? 'x' : 'return')
    inspector.setAttribute('aria-label', label + ' controls')
  }
  // Match the panel's Progress page. Preview the clock while dragging and
  // issue a single seek on release, preserving whether the demo was playing.
  function progressPage() {
    const box = node('div', 'scrub', controls)
    box.innerHTML =
      '<div class="elapsed" aria-hidden="true"></div><div class="seek-bar"><div class="seek-fill"></div><input type="range" min="0" max="100" step="1" aria-label="Playback position" class="seek"></div>'
    const seek = $('.seek', box),
      time = $('.elapsed', box),
      bar = $('.seek-bar', box)
    const duration = () => storeLoops[song]?.duration || (32 * 60) / [87, 98, 110][song]
    const elapsed = () => (playing ? (context.currentTime - started) % duration() : offset)
    let preview = false
    function draw(seconds, pct = Math.round((100 * seconds) / duration())) {
      const label = stamp(seconds)
      if (time.textContent !== label) {
        time.textContent = label
        seek.setAttribute('aria-valuetext', label + ' of ' + stamp(duration()))
      }
      if (bar.style.getPropertyValue('--position') !== pct + '%') {
        bar.style.setProperty('--position', pct + '%')
        if (!preview) seek.value = pct
      }
    }
    seek.refresh = () => {
      if (!preview) draw(elapsed())
    }
    seek.oninput = () => {
      preview = true
      draw((duration() * Number(seek.value)) / 100, Number(seek.value))
    }
    seek.onchange = () => {
      const next = (duration() * Number(seek.value)) / 100,
        resume = playing
      if (resume) stop()
      offset = next
      preview = false
      if (resume) play()
      seek.refresh()
    }
    seek.onpointercancel = () => {
      preview = false
      seek.refresh()
    }
    seek.refresh()
  }
  function secondary(name) {
    if (name === 'Progress') return progressPage()
    const grid = node('div', 'options', controls)
    const speakers = name === 'Speakers',
      fan = name === 'Fan mode'
    const list = speakers
      ? ['Lounge', 'Kitchen', 'Bedroom']
      : fan
        ? ['Auto', 'Low', 'Medium', 'High']
        : ['Home', 'Away', 'Eco']
    for (const label of list) {
      const b = key(grid, label, speakers ? 'music' : fan ? 'fan' : 'preset', () => {
        if (speakers) {
          if (speakerGroup.has(label) && speakerGroup.size > 1) speakerGroup.delete(label)
          else speakerGroup.add(label)
          b.setAttribute('aria-pressed', speakerGroup.has(label))
        } else {
          if (fan) climateFan = label
          else climatePreset = label
          selectPage('Temperature')
        }
      })
      b.append(label)
      b.setAttribute(
        'aria-pressed',
        speakers ? speakerGroup.has(label) : label === (fan ? climateFan : climatePreset),
      )
    }
  }

  backKey.onclick = (e) => dismiss(e.detail === 0)
  scene.addEventListener('click', (e) => {
    if (
      !inspector.hidden &&
      !e.composedPath().includes(inspector) &&
      !e.composedPath().some((n) => n.tagName === 'BUTTON')
    )
      dismiss()
  })
  function deviceControl(type, mode, id, origin) {
    clearInterval(ticker)
    if (type !== 'sound') stop()
    const byKey = origin.matches(':focus-visible')
    caller = origin
    activeType = type
    configureNavigation(type, origin)
    scene.classList.add('engaged')
    inspector.hidden = false
    inspector.dataset.type = type

    $$('.card').forEach((el) => (el.inert = true))
    positionDevice()
    selectedDay = typeof mode === 'number' ? mode : type === 'sun' ? 1 : 0
    modalTabs.replaceChildren()
    modalTabs.hidden = !pages[type]
    for (let [icon, label] of pages[type] || []) {
      if (label === 'Fan mode' && wide()) {
        icon = 'preset'
        label = 'Preset'
      }
      key(modalTabs, label, icon, () => selectPage(label))
    }
    selectPage(
      {
        light: 'Power',
        fan: 'Power',
        heat: 'Temperature',
        cover: 'Position',
        sound: mode === 'volume' ? 'Volume' : 'Playback',
      }[type] || type,
    )
    if (type === 'sound') {
      if (mode === 'play' || id === 'disc') play()
      if (mode === 'radio') {
        change(2)
        if (!playing) play()
      }
      if (mode === 'next' || mode === 'prev') change(song + (mode === 'prev' ? -1 : 1))
    }
    if (byKey) backKey.focus({ preventScroll: true })
  }
  function selectPage(name) {
    clearInterval(ticker)
    activePage = name
    hint.innerHTML = ico('tap', 18) + (hints[name] || 'Tap the back arrow to return')
    for (const b of modalTabs.children) b.setAttribute('aria-pressed', b.getAttribute('aria-label') === name)
    controls.replaceChildren()
    controls.className = 'controls'
    controls.hidden = name === 'Playback'
    $('.player').hidden = name !== 'Playback'
    const type = activeType
    if (name === 'Playback') {
      syncUI()
      return
    }
    if (['Speakers', 'Progress', 'Fan mode', 'Preset'].includes(name)) return secondary(name)
    if (name === 'Power') return powerSwitch(type)
    if (name === 'Brightness' || name === 'Speed' || name === 'Position' || name === 'Colour temperature')
      return verticalSlider(name, type)
    if (name === 'Colours') {
      const colors = node('div', 'color-matrix', controls)
      for (const [name, shade] of Object.entries(palette)) {
        const btn = node('button', 'swatch', colors)
        btn.setAttribute('aria-label', name)
        btn.style.backgroundColor = shade
        btn.setAttribute('aria-pressed', lightColor === shade)
        btn.onclick = () => {
          lightColor = shade
          setLevel('light', levels.light || 85)
          for (const sw of colors.children) sw.setAttribute('aria-pressed', sw === btn)
        }
      }
      return
    }
    if (name === 'Temperature' || name === 'Volume') return dial(name)
    if (name === 'Mode') {
      const modes = node('div', 'options', controls)
      for (const [choice, icon] of [
        ['Heat', 'fire'],
        ['Cool', 'cold'],
        ['Off', 'power'],
      ]) {
        const b = key(modes, choice, icon, () => {
          thermostat = choice
          selectPage('Temperature')
        })
        b.append(choice)
        b.setAttribute('aria-pressed', thermostat === choice)
      }
      return
    }
    if (name === 'Controls' || name === 'Presets') return shades(name)
    if (type === 'rain' || type === 'sun') return forecast()
    return extra(type)
  }
  function setLevel(type, n) {
    levels[type] = n
    if (n) lastLevel[type] = n
  }
  function powerSwitch(type) {
    const toggle = key(
      controls,
      'Power switch',
      null,
      () => {
        setLevel(type, levels[type] ? 0 : lastLevel[type] || 75)
        refresh()
      },
      'switcher',
    )
    toggle.innerHTML = '<span>' + symbol('power') + '</span><span>' + symbol('circle') + '</span>'
    const refresh = () => toggle.setAttribute('aria-pressed', !!levels[type])
    refresh()
  }
  function verticalSlider(name, type) {
    const temp = name === 'Colour temperature',
      shade = type === 'cover'
    const rail = node('div', 'vrail', controls),
      fill = node('div', 'juice', rail),
      input = node('input', 'thumb', rail)
    input.type = 'range'
    input.min = 0
    input.max = 100
    input.value = temp ? kelvin : levels[type]
    input.setAttribute('aria-label', name)
    input.setAttribute('aria-orientation', 'vertical')
    const paint = (apply) => {
      const n = +input.value
      const color = temp
        ? 'hsl(' + (n < 50 ? 220 : 31) + ' 100% ' + (68 + Math.min(n, 100 - n) * 0.6) + '%)'
        : type === 'light'
          ? lightColor
          : type === 'fan'
            ? '#00a6a1'
            : '#7887b9'
      fill.style.backgroundColor = color
      fill.style.height = Math.max(9, shade ? 100 - n : n) + '%'
      if (shade && n === 100) fill.style.backgroundColor = '#313031'
      const text = temp ? Math.round(65 - 0.45 * n) * 100 + ' K' : n + '%'
      input.setAttribute('aria-valuetext', text)
      badge.textContent = text
      if (apply) {
        if (temp) {
          kelvin = n
          lightColor = colorToHex(color)
          setLevel('light', levels.light || 85)
        } else setLevel(type, n)
      }
    }
    const badge = node('output', 'readout', rail)
    input.oninput = () => paint(true)
    input.onfocus = () => paint(false)
    paint(false)
  }
  function colorToHex(value) {
    const ctx = document.createElement('canvas').getContext('2d')
    ctx.fillStyle = value
    return ctx.fillStyle
  }
  function shades(page) {
    const presets = page === 'Presets'
    const col = node('div', presets ? 'options stops' : 'cover-buttons', controls)
    const update = (val) => {
      setLevel('cover', val)
      for (const b of col.children) b.setAttribute('aria-pressed', Number(b.dataset.value) === val)
    }
    if (presets) {
      for (let v of [0, 25, 50, 75, 100]) {
        const b = key(col, v + '%', null, () => update(v))
        b.innerHTML = symbol(v <= 50 ? 'blind' : 'opened') + v + '%'
        b.dataset.value = v
        b.setAttribute('aria-pressed', v === levels.cover)
      }
    } else {
      const move = (target) => {
        clearInterval(ticker)
        ticker = setInterval(() => {
          const next = Math.max(0, Math.min(100, levels.cover + (target ? 2 : -2)))
          setLevel('cover', next)
          out.textContent = next + '%'
          if (next === target) clearInterval(ticker)
        }, 60)
      }
      key(col, 'Open blinds', 'raise', () => move(100))
      key(col, 'Stop blinds', 'stop', () => clearInterval(ticker))
      key(col, 'Close blinds', 'down', () => move(0))
      const out = node('output', '', col)
      out.textContent = levels.cover + '%'
    }
  }
  function dial(name) {
    const isTemp = name === 'Temperature',
      cool = isTemp && thermostat === 'Cool',
      off = isTemp && thermostat === 'Off'
    const min = isTemp ? 12 : 0,
      max = isTemp ? 30 : 100,
      unit = isTemp ? '°C' : '%',
      step = isTemp ? 0.5 : 1
    const track = node('div', 'dial', controls)

    const slider = $('.mix input')
    let n = isTemp ? levels.heat : +slider.value
    const point = (v) => {
      const phi = ((135 + (270 * (v - min)) / (max - min)) * Math.PI) / 180
      return [166 + 157.5 * Math.cos(phi), 166 + 157.5 * Math.sin(phi)]
    }
    const path = (a, b) => {
      const length = Math.max(1, Math.ceil((100 * (b - a)) / (max - min)))
      return (
        'M' +
        Array.from({ length: length + 1 }, (_, i) =>
          point(a + ((b - a) * i) / length)
            .map((n) => n.toFixed(2))
            .join(' '),
        ).join('L')
      )
    }
    track.innerHTML =
      '<svg viewBox="0 0 332 332" preserveAspectRatio="none" fill="none"><g stroke-width="17" stroke-linecap="round"><path stroke="#313031" d="' +
      path(min, max) +
      '"/><path class="progress" stroke="' +
      (isTemp ? (cool ? '#2979ff' : '#ff9100') : '#b678ff') +
      '"/></g><circle class="now" fill="#bbb" r="6"/><circle class="knob" fill="white" r="12.5"/></svg><div class="stat"><span></span><output></output></div>'
    track.setAttribute('role', 'slider')
    track.tabIndex = 0
    for (const [k, v] of Object.entries({ label: name, valuemin: min, valuemax: max, disabled: off }))
      track.setAttribute('aria-' + k, v)
    const steps = node('div', 'steps-dial', controls)
    const dec = key(steps, isTemp ? 'Cooler' : 'Quieter', 'minus', () => set(n - (isTemp ? 1 : 5)))
    const inc = key(steps, isTemp ? 'Warmer' : 'Louder', 'plus', () => set(n + (isTemp ? 1 : 5)))
    const position = (el, val) => {
      const [x, y] = point(val)
      el.setAttribute('cx', x)
      el.setAttribute('cy', y)
    }
    const render = () => {
      const field = $('.progress', track)
      if (off) field.removeAttribute('d')
      else field.setAttribute('d', cool ? path(n, max) : path(min, n))
      position($('.knob', track), n)
      position($('.now', track), 20)
      $('.now', track).style.display = isTemp && !off && n !== 20 ? '' : 'none'
      $('.knob', track).style.display = ''
      $('.stat span', track).textContent = isTemp
        ? off
          ? 'Off'
          : cool
            ? n < 20
              ? 'Cooling'
              : 'Idle'
            : n > 20
              ? 'Heating'
              : 'Idle'
        : 'Volume'
      $('output', track).innerHTML = n + '<small>' + unit + '</small>'
      track.setAttribute('aria-valuenow', n)
      track.setAttribute('aria-valuetext', n + unit)
      dec.disabled = off || n <= min
      inc.disabled = off || n >= max
    }
    function set(value) {
      if (off) return
      const next = Math.max(min, Math.min(max, Math.round(value / step) * step))
      if (next === n) return
      n = next
      if (isTemp) {
        levels.heat = n
      } else {
        slider.value = n
        volume()
      }
      render()
    }
    const radius = track.offsetWidth / 2,
      mid = controls.offsetTop + track.offsetTop + $('svg', track).clientHeight / 2
    const drag = (e) => {
      const [x, y] = onGlass(e)
      const angle = ((Math.atan2(y - mid, x - projection.W / 2) * 180) / Math.PI + 225) % 360
      set(min + (max - min) * (angle <= 270 ? angle / 270 : angle > 315 ? 0 : 1))
    }
    track.onpointerdown = (e) => {
      const [x, y] = onGlass(e)
      if (off || Math.hypot(x - projection.W / 2, y - mid) < radius * 0.6) return
      track.setPointerCapture(e.pointerId)
      drag(e)
    }
    track.onpointermove = (e) => {
      if (track.hasPointerCapture(e.pointerId)) drag(e)
    }
    track.onkeydown = (e) => {
      if (['ArrowLeft', 'ArrowDown', 'ArrowRight', 'ArrowUp', 'Home', 'End'].includes(e.key)) {
        e.preventDefault()
        e.stopPropagation()
        set(
          e.key === 'Home'
            ? min
            : e.key === 'End'
              ? max
              : n + (['ArrowUp', 'ArrowRight'].includes(e.key) ? step : -step),
        )
      }
    }
    render()
  }
  function forecast() {
    const grid = node('div', 'sky', controls)
    const wind = [6.4, 10.6, 13.7, 7.6, 12.2, 13.2, 8.4, 5.0],
      rain = [
        '68% / 2 mm',
        '0% / 0 mm',
        '13% / 0 mm',
        '74% / 3 mm',
        '0% / 0 mm',
        '13% / 0 mm',
        '0% / 0 mm',
        '4% / 0 mm',
      ]
    const first = Math.min(selectedDay, 2)
    for (let i = first; i < first + 6; i++) {
      const [day, desc, t] = dayData[i]
      const icon = weatherIcon(desc)
      const col = node('div', 'weather-day', grid)
      col.innerHTML =
        symbol(icon) +
        '<strong>' +
        day +
        '</strong><span>Temp. ' +
        t.replace(' / ', '/') +
        '</span><span>' +
        wind[i] +
        ' km/h</span><span>' +
        rain[i] +
        '</span>'
    }
    hint.innerHTML = ico('tap', 18) + 'Tap × to return to the panel'
  }

  function extra(type) {
    const box = node('div', 'more', controls)
    if (type === 'timer') {
      const clock = node('output', '', box)
      clock.textContent = '00:10'
      let remaining = 10,
        running = false
      const toggle = key(box, 'Start timer', 'play', () => {
        if (running) {
          clearInterval(ticker)
          toggle.innerHTML = ico('play', 36)
          toggle.setAttribute('aria-label', 'Start timer')
          running = false
          return
        }
        if (!remaining) remaining = 10
        toggle.innerHTML = ico('pause', 36)
        toggle.setAttribute('aria-label', 'Pause timer')
        running = true
        clock.textContent = '00:' + String(remaining).padStart(2, '0')
        ticker = setInterval(() => {
          remaining--
          clock.textContent = '00:' + String(remaining).padStart(2, '0')
          if (!remaining) {
            toggle.click()
          }
        }, 1000)
      })
    } else if (type === 'sleep') {
      box.innerHTML =
        '<label>Sleep<input aria-label="Sleep" type="time" value="22:30"></label><label>Wake<input aria-label="Wake" type="time" value="07:00"></label>'
    } else if (type === 'plant') {
      box.innerHTML = ico('rain', 58) + '<span>Soil moisture</span><output>62%</output>'
    } else {
      const label = { cat: 'Goodnight', coffee: 'Good morning', routine: 'Movie night' }[type]
      const text = node('span', '', box)
      text.textContent = label
      const b = key(box, 'Run ' + label, 'play', () => {
        const morning = type === 'coffee'
        setLevel('light', morning ? 100 : type === 'cat' ? 0 : 15)
        setLevel('cover', morning ? 100 : 0)
        if (morning) {
          change(2)
          if (!playing) play()
        }
        b.innerHTML = ico('check', 40)
        b.setAttribute('aria-label', 'Done')
      })
    }
  }
  document.addEventListener(
    'visibilitychange',
    () => {
      if (document.hidden) stop()
    },
    { signal },
  )
  go(startScene)

  return () => {
    events.abort()
    observer.disconnect()
    ++requestID
    clearInterval(ticker)
    stop()
    context?.close()
  }
}
