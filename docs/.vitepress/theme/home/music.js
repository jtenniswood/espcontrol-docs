// Short, locally synthesised loops for the media controls.
export function compose(context, k) {
  const rate = 24000,
    beat = 60 / [87, 98, 110][k],
    length = Math.round(rate * beat * 32),
    buf = context.createBuffer(2, length, rate)
  let seed = 8
  const noise = () => ((seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5) * 2
  function note(when, midi, dur, level, type, pan = 0.5) {
    let pitch = 440 * 2 ** ((midi - 69) / 12),
      at = Math.floor(when * beat * rate),
      prev = 0
    const l = buf.getChannelData(0),
      r = buf.getChannelData(1)
    for (let j = 0; j < dur * beat * rate; j++) {
      let t = j / rate,
        f = 6.2831853 * pitch * t,
        frac = t / (dur * beat),
        v,
        env = Math.min(1, t * 110) * Math.exp(-3.4 * frac) * Math.min(1, 20 * (1 - frac))
      if (type === 0)
        v =
          Math.sin(f + Math.sin(f * 2) * 0.75 * Math.exp(-9 * t)) +
          0.16 * Math.sin(f * 1.002) +
          0.1 * Math.sin(3 * f)
      if (type === 1) v = Math.sin(f) + 0.19 * Math.sin(f * 2)
      if (type === 2) v = Math.sin(302 * t + 14 * (1 - Math.exp(-35 * t)))
      if (type >= 3) {
        let z = noise()
        v = type === 3 ? z * 0.7 + Math.sin(t * 1060) * 0.4 : z - prev
        prev = z
      }
      let p = (at + j) % length
      l[p] += v * env * level * (1.3 - pan)
      r[p] += v * env * level * (0.3 + pan)
    }
  }
  let chords = [
    [50, 53, 57, 60, 64],
    [43, 50, 53, 59, 64],
    [48, 52, 55, 59, 62],
    [45, 52, 55, 60, 64],
  ]
  for (let bar = 0; bar < 8; bar++) {
    const t = 4 * bar,
      ch = chords[(bar + 2 * k) % 4].map((x) => x + [0, -2, 3][k])
    for (let j = 1; j < 5; j++) {
      note(t + 0.018 * j, ch[j] + 12, 3.8, 0.065, 0, 0.1 + j * 0.15)
      note(t + 2.56, ch[j] + 12, 0.9, 0.026, 0, 0.8 - j * 0.1)
    }
    note(t, ch[0] - 12, 2, 0.24, 1)
    note(t + 2.5, ch[0] - 12, 1.45, 0.17, 1)
    for (let d of [0, 2.5]) note(t + d, 35, 0.57, 0.31, 2)
    for (let d of [1, 3]) note(t + d, 0, 0.34, 0.093, 3)
    for (let h = 0; h < 8; h++)
      note(t + h * 0.5 + (h % 2) * 0.044, 0, h % 2 ? 0.14 : 0.08, h % 2 ? 0.036 : 0.017, 4, 0.62)
    for (let j = 0; j < 3; j++)
      if ((bar + j) % 3 !== 0)
        note(t + [0.56, 1.75, 3.06][j], ch[1 + ((bar * 3 + j + k) % 4)] + 24, 1.28, 0.046, 0, 0.3 + 0.17 * j)
  }
  return buf
}
