import { icons, glyphs } from './icons'
import { box } from './artwork'
import { dayData, maps, corners } from './scenes'
import coords from './outlines.json'

// Traced x/y pairs in the original artwork. Use the same edges for drawing
// the tiles, their hover outlines, and pointer hit testing.
const outlines = Object.fromEntries(
  Object.entries(coords).map(([key, paths]) => [
    key,
    paths.map((points) =>
      Array.from({ length: points.length / 2 }, (_, i) => [points[2 * i], points[2 * i + 1]]),
    ),
  ]),
)
function hull(points) {
  const turn = ([a, b], [c, d], [e, f]) => (c - a) * (f - b) - (d - b) * (e - a)
  const chain = (ps) => {
    let out = []
    for (let p of ps) {
      while (out.length > 1 && turn(out.at(-2), out.at(-1), p) <= 0) out.pop()
      out.push(p)
    }
    return out.slice(0, -1)
  }
  const sorted = points.slice().sort(([x, y], [u, v]) => x - u || y - v)
  return [...chain(sorted), ...chain(sorted.reverse())]
}
// Typeset directly in the scene's coordinate system so enlarging the demo
// never enlarges a rasterised label. Use the hit contours for the colour too.
const screenTiles = {
  home: ['Living room', 'Ceiling', 'Blinds', 'Music', 'Fan', 'Today'],
  sunny: ['Living room', 'Ceiling', 'Blinds', 'Fan', 'Music', 'Lamp', 'Hall'],
  night: ['Bedroom', 'Bedside', 'Blinds', 'Fan', 'Radio', 'Hall'],
  kitchen: ['Island', 'Spots', 'Fan', 'Kitchen', 'Music', 'Today'],
  weather: ['Cloudy', 'Today', 'Tomorrow'],
  music: ['Lounge', 'Volume', 'Radio', 'Previous', 'Play', 'Next'],
}
const screenColours = {
  primary: '#0965e6',
  light: '#ffac46',
  control: '#2a4268',
  blinds: '#626e88',
  forecast: '#172e50',
}
const weatherIcon = (desc) => ({ Sunny: 'sun', 'Partly cloudy': 'partly', Cloudy: 'cloud' })[desc] || 'rain'
// Lay out the landscape display on a single flat surface, then project it
// onto the glass with the same matrix as the control pages.
const wideGrid = { w: 704, h: 408, pad: 5, gap: 8, radius: 23 }
function wideCells() {
  const { w, h, pad, gap, radius } = wideGrid
  const width = w - 2 * pad,
    height = h - 2 * pad
  const dx = (width + gap) / 5,
    dy = (height + gap) / 3
  const cell = (x, y, span = 1) => [pad + x * dx, pad + y * dy, span * dx - gap, span * dy - gap, radius]
  return [
    cell(0, 0, 2),
    ...Array.from({ length: 6 }, (_, i) => cell(2 + (i % 3), Math.floor(i / 3))),
    ...dayData.map((_, i) => [pad + (i * width) / 8, pad + 2 * dy, width / 8, dy - gap, 12]),
  ]
}
const wideLayout = wideCells()
// Project the full outline, keeping labels as crisp SVG text tangent to the glass.
function roundOnGlass([x, y, w, h, r]) {
  const points = []
  const centers = [
    [x + w - r, y + r],
    [x + w - r, y + h - r],
    [x + r, y + h - r],
    [x + r, y + r],
  ]
  centers.forEach(([cx, cy], i) => {
    for (let j = 0; j <= 20; j++) {
      const theta = ((i - 1 + j / 20) * Math.PI) / 2
      points.push(
        widePlane.point(cx + r * Math.cos(theta), cy + r * Math.sin(theta)).map((n) => +n.toFixed(3)),
      )
    }
  })
  return points
}
function screenUI(k) {
  const wide = k === 'sunny',
    paths = wide ? wideLayout : outlines[k],
    labels = screenTiles[k]
  const polygon = (path, fill, stroke = 0) =>
    '<polygon points="' +
    path.join(' ') +
    '" fill="' +
    fill +
    '" stroke="' +
    fill +
    '" stroke-linejoin="round" stroke-width="' +
    stroke +
    '"/>'
  const rect = (bounds, fill) => polygon(roundOnGlass(bounds), fill)
  const { w, h, pad, radius } = wideGrid
  const background = wide
    ? polygon(roundOnGlass([0, 0, w, h, 24]), '#08090c', 8)
    : polygon(hull(paths.flat()), '#08090c', 7)
  const forecast = paths.slice(labels.length)
  let faces = wide
    ? rect([pad, forecast[0][1], w - 2 * pad, forecast[0][3], radius], screenColours.forecast)
    : forecast.length
      ? polygon(hull(forecast.flat()), screenColours.forecast)
      : ''
  let content = ''
  for (const [i, path] of paths.entries()) {
    const [type, , , , , mode] = maps[k][i],
      isDay = typeof mode === 'number'
    const label = isDay ? dayData[mode][0] : labels[i]
    const day = isDay ? mode : label === 'Today' ? 0 : label === 'Tomorrow' ? 1 : null
    const primary = type === 'heat' || label === 'Lounge' || (k === 'weather' && label === 'Today')
    const featured = ['Ceiling', 'Bedside', 'Island'].includes(label)
    const colour =
      type === 'cover'
        ? 'blinds'
        : featured
          ? 'light'
          : primary
            ? 'primary'
            : day !== null
              ? 'forecast'
              : 'control'
    if (!isDay) faces += (wide ? rect : polygon)(path, screenColours[colour])
    const angle = wide
      ? 0
      : k === 'weather'
        ? -4.6
        : -5.9 + (Math.min(...path.map((p) => p[1])) - 290) * 0.005
    const rad = (-angle * Math.PI) / 180,
      c = Math.cos(rad),
      s = Math.sin(rad)
    let left, top, height
    if (wide) {
      ;[left, top, , height] = path
    } else {
      const u = path.map(([a, b]) => a * c - b * s),
        v = path.map(([a, b]) => a * s + b * c)
      left = Math.min(...u)
      top = Math.min(...v)
      height = Math.max(...v) - top
    }
    const pad = wide ? 13 : 16,
      x = pad,
      y = height - (wide ? 17 : 18)
    const ink = featured ? '#341e10' : '#fff'
    const text = (str, x, y, size, weight = 450) =>
      '<text x="' +
      x +
      '" y="' +
      y +
      '" font-size="' +
      size +
      '" font-weight="' +
      weight +
      '">' +
      str +
      '</text>'
    const glyph = (name, x, y, size) =>
      '<text x="' +
      x +
      '" y="' +
      y +
      '" font-size="' +
      size +
      '" font-family="PanelGlyph" font-weight="400">' +
      glyphs[name] +
      '</text>'
    let block = ''
    if (type === 'heat') {
      block =
        text('20', x + 1, wide ? 96 : 102, wide ? 100 : 104, 300) +
        text('°C', x + (wide ? 118 : 122), wide ? 85 : 91, 23)
    } else if (label === 'Volume') {
      block = text('42', x - 1, 49, 44, 350)
    } else {
      const icon =
        day !== null
          ? weatherIcon(dayData[day][1])
          : {
              light: label === 'Bedside' || label === 'Lamp' ? 'lamp' : 'bulb',
              cover: 'blinds',
              fan: 'fan',
              sound: ['prev', 'play', 'next'].includes(mode) ? mode : 'music',
              rain: 'cloud',
            }[type]
      if (icon === 'music') {
        block =
          '<path transform="translate(' +
          (x - 2) +
          ' ' +
          pad +
          ') scale(1.5)" d="M12 2v12.3A5 5 0 1 0 15 19V7h5V2Z"/>'
      } else if (['bulb', 'lamp', 'blinds', 'rain', 'sun'].includes(icon)) {
        const path =
          icon === 'lamp'
            ? '<path d="M8 2h8l3 9H5Zm4 9v9m-4 2h8"/>'
            : icon === 'rain'
              ? '<path d="M6 15a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.7 1A4.1 4.1 0 1 1 18 15ZM5 19l1.5 3m5-3 1.5 3m5-3 1.5 3"/>'
              : icons[icon]
        block =
          '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" transform="translate(' +
          (x - 2) +
          ' ' +
          pad +
          ') scale(1.5)">' +
          path +
          '</g>'
      } else block = glyph(icon, x - 2, pad + 35, 40)
    }
    const size = isDay ? (wide ? 19 : 21) : wide ? 21 : 22
    block += text(label, x, day === null ? y : y - 22, size, 475)
    if (day !== null) block += text(dayData[day][2].replace(' / ', '/'), x, y, wide ? 17.5 : 19, 425)
    const matrix = wide
      ? widePlane.tangent(left, top, path[2] / 2, height / 2)
      : 'rotate(' + angle + ') translate(' + left + ' ' + top + ')'
    content += '<g transform="' + matrix + '" color="' + ink + '" fill="' + ink + '">' + block + '</g>'
  }
  const active = wide
    ? '<g class="glass-backdrop">' + rect([3.5, 3.5, w - 7, h - 7, 22], '#212021') + '</g>'
    : ''
  return (
    '<svg class="screen-ui" aria-hidden="true" viewBox="0 0 1672 940.5" preserveAspectRatio="none">' +
    background +
    '<g class="dashboard">' +
    faces +
    content +
    '</g>' +
    active +
    '</svg>'
  )
}

function shapeTile(b, path) {
  const xs = path.map((p) => p[0]),
    ys = path.map((p) => p[1])
  const x = Math.min(...xs),
    y = Math.min(...ys),
    w = Math.max(...xs) - x,
    h = Math.max(...ys) - y
  const local = path.map(([u, v]) => [u - x, v - y])
  box(b, x, y, w, h, 1672, (1672 * 405) / 720)
  const clip = local
    .map(([u, v]) => ((100 * u) / w).toFixed(3) + '% ' + ((100 * v) / h).toFixed(3) + '%')
    .join(',')
  b.style.clipPath = 'polygon(' + clip + ')'
  const pts = local.map(([u, v]) => u.toFixed(1) + ',' + v.toFixed(1)).join(' ')
  b.innerHTML =
    '<svg aria-hidden="true" viewBox="0 0 ' +
    w +
    ' ' +
    h +
    '" preserveAspectRatio="none"><polygon points="' +
    pts +
    '" vector-effect="non-scaling-stroke"/></svg>'
}
function glassPlane(key, W, H) {
  const [[x, y], [r, t], [u, v], [l, b]] = corners[key]
  const dx = r - u,
    dy = t - v,
    ex = l - u,
    ey = b - v,
    fx = x - r + u - l,
    fy = y - t + v - b
  const g = (fx * ey - fy * ex) / (dx * ey - dy * ex),
    h = (dx * fy - dy * fx) / (dx * ey - dy * ex)
  const a = (r - x + g * r) / W,
    d = (t - y + g * t) / W,
    c = (l - x + h * l) / H,
    f = (b - y + h * b) / H
  const G = g / W,
    J = h / H
  const point = (u, v) => {
    const z = 1 + G * u + J * v
    return [(a * u + c * v + x) / z, (d * u + f * v + y) / z]
  }
  function tangent(left, top, px, py) {
    const u = left + px,
      v = top + py,
      z = 1 + G * u + J * v
    const [X, Y] = point(u, v)
    const A = (a - X * G) / z,
      B = (d - Y * G) / z,
      C = (c - X * J) / z,
      D = (f - Y * J) / z
    return 'matrix(' + [A, B, C, D, X - A * px - C * py, Y - B * px - D * py].join(' ') + ')'
  }
  return { a, c, d, f, x, y, g: G, h: J, W, point, tangent }
}
const widePlane = glassPlane('sunny', wideGrid.w, wideGrid.h)
outlines.sunny = wideLayout.map(roundOnGlass)

export { outlines, screenUI, shapeTile, glassPlane, weatherIcon }
