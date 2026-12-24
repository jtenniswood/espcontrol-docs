// Animation coordinates use a 720 x 405 stage. Paths separate each object's
// drawing space, keeping the hardware absolutely still under the touch map.
const cuts = {
  sunny: [
    ['lamp', '10 159 88 152 118 179 116 221 94 235 101 252 90 272 20 274 10 228'],
    ['rain', '80 94 167 93 177 110 176 152 157 187 109 187 104 168 79 150'],
    ['seat', '84 279 101 256 165 253 176 287 176 329 166 347 94 347 83 319'],
    ['notes', '117 192 168 189 167 241 116 246'],
    ['fan', '594 192 608 153 601 136 664 122 709 159 710 278 653 276 616 261 606 230'],
    ['sun', '520 94 609 93 606 142 592 174 548 182 520 159'],
    ['speaker', '520 279 582 276 582 347 519 347'],
    ['plant', '580 263 615 257 647 275 670 289 668 328 645 346 600 346 582 317'],
    ['panel', '176 112 515 104 519.5 124 520 313 510 336 179 334 175 310'],
  ],
  kitchen: [
    ['toast', '18 169 119 170 162 264 161 330 124 337 24 335'],
    ['egg', '117 102 225 102 226 183 162 191 118 171'],
    ['notes', '170 194 226 190 226 249 172 248'],
    ['fan', '163 266 239 258 243 365 162 364'],
    ['lamp', '482 93 571 93 570 167 482 168'],
    [
      'kettle',
      '495 169 572 168 578 139 676 137 676 249 713 255 713 357 630 359 616 314 616 285 559 274 492 202',
    ],
    ['cup', '486 281 586 280 587 350 485 352'],
    null,
    ['panel', '236 128 460 98 471 171 488 333 252 359'],
  ],
  weather: [
    ['rain', '88 94 229 94 228 215 154 218 118 192 88 185'],
    ['umbrella', '28 187 92 187 148 224 109 311 30 299'],
    ['boots', '119 279 214 277 215 355 116 356'],
    ['flake', '166 218 230 214 239 278 167 276'],
    ['sun', '488 84 623 84 624 190 595 208 554 211 488 209'],
    ['thermo', '487 217 543 209 539 280 518 296 488 296'],
    ['bow', '557 235 592 206 685 199 680 287 603 279 558 270'],
    ['wind', '521 303 554 289 569 274 601 276 628 310 617 342 521 339'],
    ['panel', '235 126 468 100 485 333 247 357'],
  ],
  music: [
    ['disc', '39 147 137 147 156 218 135 246 69 248 40 218'],
    ['radio', '48 256 125 246 177 246 229 270 225 363 49 363'],
    ['heart', '138 103 228 102 225 184 178 185 140 162'],
    ['gold', '168 186 226 186 224 243 167 247'],
    ['phones', '533 193 562 143 611 117 689 122 688 257 622 282 544 269 528 242'],
    ['notes', '485 114 554 113 556 151 531 180 484 180'],
    ['speaker', '491 273 572 276 567 354 489 353'],
    ['tape', '574 283 679 281 675 357 572 348'],
    ['panel', '234 125 464 101 486 335 249 359'],
  ],
  night: [
    ['moon', '18 138 127 133 116 195 150 235 166 245 157 266 135 297 20 296'],
    ['star', '147 117 196 116 194 167 146 166'],
    ['pillow', '142 174 226 163 236 232 165 249 143 213'],
    ['clock', '150 278 180 259 227 258 233 353 146 356'],
    ['lamp', '480 101 596 98 594 182 565 192 560 219 495 217'],
    ['cloud', '568 197 618 164 700 162 702 256 566 251'],
    ['spark', '490 224 538 222 538 262 501 276'],
    ['cat', '496 280 545 263 561 250 637 269 639 350 499 351'],
    ['panel', '236 128 463 100 487 332 248 360'],
  ],
  home: [
    ['lamp', '20 155 125 153 159 188 155 234 130 241 138 300 27 306'],
    ['rain', '133 92 235 93 234 193 168 190 131 151'],
    ['notes', '168 201 228 198 226 260 169 261'],
    ['plant', '134 265 157 262 234 261 234 334 216 364 157 364 133 324'],
    ['sun', '482 93 581 95 578 146 553 188 483 186'],
    ['fan', '563 196 581 153 699 145 699 327 593 320 567 266'],
    ['gold', '492 204 550 203 550 264 493 264'],
    ['speaker', '497 274 577 274 576 351 497 351'],
    ['panel', '236 127 466 100 488 334 247 358'],
  ],
}
const floors = {
  sunny: [
    [55, 343, 68],
    [130, 357, 95],
    [351, 358, 362],
    [546, 356, 93],
    [664, 349, 69],
  ],
  kitchen: [
    [89, 348, 151],
    [188, 372, 113],
    [356, 370, 275],
    [534, 367, 109],
    [664, 372, 97],
  ],
  weather: [
    [82, 344, 118],
    [164, 371, 120],
    [367, 370, 275],
    [551, 366, 108],
    [637, 348, 96],
  ],
  music: [
    [136, 370, 209],
    [366, 370, 286],
    [532, 367, 89],
    [622, 362, 108],
  ],
  night: [
    [87, 344, 148],
    [191, 370, 117],
    [364, 370, 275],
    [559, 367, 143],
    [654, 350, 108],
  ],
  home: [
    [89, 344, 140],
    [184, 372, 113],
    [363, 370, 276],
    [533, 367, 110],
    [650, 348, 133],
  ],
}
const box = (el, x, y, w, h, W = 720, H = 405) =>
  Object.assign(el.style, {
    left: (100 * x) / W + '%',
    top: (100 * y) / H + '%',
    width: (100 * w) / W + '%',
    height: (100 * h) / H + '%',
  })

// Draw each miniature at the source resolution once. Estimate the stage colour
// along the polygon perimeter to soften the transition to the page backdrop.
function paint(pic, coords) {
  const s = pic.naturalWidth / 720,
    points = coords.split(' ').map(Number),
    X = [],
    Y = []
  for (let i = 0; i < points.length; i += 2) {
    X.push(points[i])
    Y.push(points[i + 1])
  }
  const x = Math.min(...X),
    y = Math.min(...Y),
    w = Math.max(...X) - x,
    h = Math.max(...Y) - y
  const c = document.createElement('canvas'),
    ctx = c.getContext('2d', { willReadFrequently: true })
  const W = (c.width = Math.round(w * s)),
    H = (c.height = Math.round(h * s))
  ctx.drawImage(pic, x * s, y * s, w * s, h * s, 0, 0, W, H)
  const data = ctx.getImageData(0, 0, W, H),
    buf = data.data
  const borders = []
  for (let i = 0; i < X.length; i++) {
    const j = (i + 1) % X.length,
      len = Math.ceil(Math.hypot(X[i] - X[j], Y[i] - Y[j]) / 3)
    for (let t = 0; t < len; t++) {
      let u = Math.max(0, Math.min(W - 1, Math.round((X[i] + ((X[j] - X[i]) * t) / len - x) * s))),
        v = Math.max(0, Math.min(H - 1, Math.round((Y[i] + ((Y[j] - Y[i]) * t) / len - y) * s)))
      borders.push([u, v, 4 * (v * W + u)])
    }
  }
  // Interpolate background in small tiles. Keep details like white highlights
  // inside each object and fade out only the surrounding stage.
  const stride = 12,
    cols = Math.ceil(W / stride) + 1,
    bg = []
  for (let v = 0; v <= H + stride; v += stride)
    for (let u = 0; u < cols * stride; u += stride) {
      let total = 0,
        r = 0,
        g = 0,
        b = 0
      for (let m = 0; m < borders.length; m++) {
        const [i, j, id] = borders[m],
          d = (u - i) * (u - i) + (v - j) * (v - j) + 240,
          f = 1 / (d * d)
        r += buf[id] * f
        g += buf[id + 1] * f
        b += buf[id + 2] * f
        total += f
      }
      bg.push([r / total, g / total, b / total])
    }
  for (let v = 0; v < H; v++) {
    const vy = (v % stride) / stride,
      by = Math.floor(v / stride) * cols
    for (let u = 0; u < W; u++) {
      const ux = (u % stride) / stride,
        z = by + Math.floor(u / stride),
        p = 4 * (v * W + u)
      let diff = 0
      for (let ch = 0; ch < 3; ch++) {
        let base =
          (bg[z][ch] * (1 - ux) + bg[z + 1][ch] * ux) * (1 - vy) +
          (bg[z + cols][ch] * (1 - ux) + bg[z + cols + 1][ch] * ux) * vy
        diff = Math.max(diff, Math.abs(buf[p + ch] - base))
      }
      buf[p + 3] = 255 * Math.min(1, Math.max(0, (diff - 4) / 10))
    }
  }
  ctx.putImageData(data, 0, 0)
  ctx.globalCompositeOperation = 'destination-in'
  ctx.beginPath()
  for (let i = 0; i < X.length; i++) ctx.lineTo((X[i] - x) * s, (Y[i] - y) * s)
  ctx.closePath()
  ctx.fill()
  return { c, x, y, w, h }
}

export { cuts, floors, box, paint }
