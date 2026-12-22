// A small open cowshed. The two corrugated sheets run down the pitch of
// the roof, with a folded ridge, overlapping edges and rows of fasteners.
function buildCowshed(field, { group, box, rod, cylinder, oval, face, shadow, glow, merge }) {
  const barn = group(field, 3.16, 0, -0.8)
  barn.rotation.y = -0.17
  barn.userData.stop = "roots"
  const wood = "#91603b",
    red = "#994332",
    stone = "#bcad95",
    cream = "#f8dfaa",
    slate = "#586570"
  box(barn, 0, 0.04, 0, 2.41, 0.08, 1.47, "#9d917e")
  box(barn, 0, 0.69, -0.675, 2.36, 1.38, 0.105, stone)
  for (let i = 0; i < 14; i++)
    box(barn, -1.08 + 0.166 * i, 0.088, 0.12, 0.162, 0.027, 1.08, i % 2 ? "#d4a14b" : "#dca954")
  for (const side of [-1, 1]) {
    box(barn, side * 1.12, 0.65, 0, 0.104, 1.3, 1.35, stone)
    face(
      barn,
      [
        [side * 1.166, 1.23, -0.72],
        [side * 1.166, 1.72, 0],
        [side * 1.166, 1.23, 0.72],
      ],
      stone,
    )
    for (let j = 0; j < 6; j++) box(barn, side * 1.18, 0.96, j * 0.22 - 0.55, 0.034, 0.5, 0.2, wood)
    box(barn, side * 1.12, 0.64, 0.696, 0.104, 1.32, 0.114, wood)
    rod(barn, [side * 1.12, 0.91, 0.68], [side * 0.77, 1.26, 0.68], 0.044, wood, 4)
    const sheet = (x, z, offset = 0) => [
      x,
      1.72 - 0.44 * z + 0.031 * Math.cos((x * Math.PI * 2) / 0.15) + offset,
      z * side,
    ]
    for (let i = 0; i < 108; i++) {
      const x = -1.35 + i * 0.025,
        next = x + 0.025
      const a = sheet(x, 0),
        b = sheet(next, 0),
        c = sheet(x, 0.9),
        d = sheet(next, 0.9)
      face(barn, [a, b, c, c, b, d], Math.floor(i / 36) % 2 ? "#96a0a4" : "#a6abad")
      face(
        barn,
        [c, d, sheet(x, 0.9, -0.023), d, sheet(next, 0.9, -0.023), sheet(x, 0.9, -0.023)],
        slate,
      )
    }
    for (let j = -4; j <= 4; j++)
      for (const z of [0.2, 0.8]) oval(barn, ...sheet(j * 0.3, z, 0.008), 0.019, 0.013, 0.019, slate, 0)
    box(barn, 0, 1.265, side * 0.72, 2.53, 0.123, 0.094, wood)
    box(barn, 0, 1.285, side * 0.879, 2.71, 0.049, 0.058, slate)
  }
  rod(barn, [-1.37, 1.741, 0], [1.37, 1.741, 0], 0.061, "#77818a", 12)
  // Sliding timber door and calf pen
  box(barn, 0.625, 0.65, 0.768, 0.891, 1.19, 0.056, red)
  for (let j = 0; j < 8; j++)
    box(barn, 0.24 + j * 0.11, 0.653, 0.807, 0.095, 1.15, 0.033, j % 2 ? "#b35339" : "#af4837")
  for (const y of [0.177, 1.09]) box(barn, 0.625, y, 0.842, 0.85, 0.062, 0.036, cream)
  rod(barn, [0.24, 0.18, 0.843], [1.01, 1.09, 0.843], 0.045, cream, 4)
  box(barn, -0.013, 0.6, 0.72, 0.078, 1.21, 0.078, wood)
  for (const y of [0.215, 0.469]) box(barn, -0.566, y, 0.705, 1.13, 0.088, 0.087, "#cc9451")
  for (let i = 0; i < 5; i++) box(barn, -1 + i * 0.206, 0.346, 0.71, 0.036, 0.29, 0.038, stone)
  const calf = group(barn, -0.527, 0.58, 0.58)
  const ivory = "#fff3db",
    black = "#362b27"
  oval(calf, 0, -0.194, -0.36, 0.253, 0.28, 0.336, black)
  oval(calf, 0, 0.055, 0.015, 0.228, 0.225, 0.193, ivory)
  oval(calf, 0.09, 0.12, 0.142, 0.106, 0.115, 0.058, black)
  for (const s of [-1, 1]) {
    oval(calf, s * 0.225, 0.153, 0, 0.101, 0.06, 0.055, black)
    oval(calf, s * 0.103, 0.065, 0.215, 0.032, 0.036, 0.032, "#161821")
    oval(calf, s * 0.103, 0.077, 0.241, 0.009, 0.01, 0.009, ivory)
    oval(calf, s * 0.043, -0.05, 0.302, 0.014, 0.012, 0.012, black)
  }
  oval(calf, 0, -0.064, 0.213, 0.139, 0.078, 0.094, "#ed9d88")
  for (const x of [0.99, 1.29]) {
    cylinder(barn, x, 0.18, 0.973, 0.113, 0.117, 0.34, "#9faab2")
    cylinder(barn, x, 0.36, 0.973, 0.119, 0.073, 0.059, "#c9d0ce")
    cylinder(barn, x, 0.405, 0.973, 0.078, 0.088, 0.06, slate)
  }
  glow(barn, -0.62, 1, 0.38, 1.28)
  shadow(barn, 0, 0.003, 0, 3.49, 2.64)
  merge(barn)
  return barn
}

// The cottage opens like a dollhouse. Its movable front and both devices stay
// separate for pointer picking after the static geometry has been batched.
function buildCottage(
  room,
  { group, box, cylinder, rod, oval, texture, glow, lamp, merge, addMesh, PlaneGeometry, BasicMaterial },
) {
  const timber = "#865437",
    oak = "#bd7c46",
    cream = "#f5e2bc",
    steel = "#303846",
    blue = "#1f666b",
    rust = "#bb4c30"
  room.userData.stop = "house"
  const front = group(room, 0, 0, 1.52)
  box(front, 0, 0.93, 0, 2.99, 1.89, 0.085, "#edd2ab")
  box(front, 0, 0.09, 0.053, 2.99, 0.18, 0.079, "#ad856a")
  box(front, 0, 0.703, 0.079, 0.671, 1.406, 0.11, timber)
  box(front, 0, 0.68, 0.143, 0.57, 1.33, 0.06, blue)
  for (let j = 0; j < 4; j++) box(front, -0.197 + 0.13 * j, 0.449, 0.18, 0.114, 0.764, 0.026, "#2a7277")
  oval(front, 0.2, 0.734, 0.207, 0.034, 0.034, 0.034, "#ffc05a")
  for (const side of [-1, 1]) {
    const x = 0.918 * side
    box(front, x, 1, 0.06, 0.691, 0.894, 0.065, timber)
    box(front, x, 1, 0.099, 0.614, 0.796, 0.044, "#568394")
    for (const s of [-1, 1]) {
      box(front, x + s * 0.438, 1, 0.087, 0.198, 0.889, 0.065, blue)
      for (const y of [0.72, 1.27]) box(front, x + s * 0.438, y, 0.129, 0.195, 0.045, 0.036, "#154959")
    }
    box(front, x, 1, 0.136, 0.637, 0.036, 0.041, cream)
    box(front, x, 1, 0.136, 0.035, 0.81, 0.042, cream)
    box(front, x, 0.555, 0.143, 0.805, 0.074, 0.18, "#b5977c")
    glow(front, x, 1, 0.185, 0.96)
  }
  box(room, 0, 0.925, -0.725, 3, 1.86, 1.55, "#e5b889")
  for (const s of [-1, 1]) box(room, s * 1.436, 0.94, 0.76, 0.13, 1.88, 1.51, "#d7b795")
  for (let j = 0; j < 15; j++)
    box(room, -1.31 + j * 0.187, 0.035, 0.792, 0.183, 0.07, 1.505, j % 2 ? oak : "#ab7046")
  for (let j = 0; j < 19; j++) box(room, -1.35 + j * 0.15, 1.033, 0.065, 0.043, 1.66, 0.012, "#d69a6c")
  box(room, 0, 0.352, 0.095, 2.75, 0.598, 0.082, blue)
  box(room, 0, 0.676, 0.119, 2.79, 0.059, 0.088, oak)
  const wall = group(room, 0, -0.146, 0.055)
  // Bookshelf, framed seascape, clock, rug and a lamp
  box(wall, -0.75, 1.497, 0.265, 1.1, 0.052, 0.342, timber)
  for (let j = 0; j < 7; j++)
    box(
      wall,
      -1.188 + j * 0.101,
      1.654,
      0.267,
      0.09,
      0.255 + (j % 3) * 0.032,
      0.208,
      [blue, cream, rust, steel][j % 4],
    )
  box(wall, 0.753, 1.534, 0.128, 0.81, 0.498, 0.071, timber)
  box(wall, 0.753, 1.534, 0.167, 0.747, 0.438, 0.018, "#a8d1df")
  box(wall, 0.753, 1.428, 0.182, 0.747, 0.186, 0.021, "#287387")
  oval(wall, 0.93, 1.636, 0.182, 0.072, 0.072, 0.014, "#ffd880")
  box(wall, 0.625, 1.544, 0.206, 0.06, 0.21, 0.019, cream)
  box(wall, 0.625, 1.663, 0.208, 0.09, 0.055, 0.026, rust)
  for (const [r, z, color] of [
    [0.157, 0.23, timber],
    [0.133, 0.249, cream],
  ])
    cylinder(wall, 0.043, 1.603, z, r, r, 0.029, color, 24).rotation.x = Math.PI / 2
  for (const [x, y] of [
    [-0.03, 1.645],
    [0.12, 1.681],
  ])
    rod(wall, [0.043, 1.603, 0.282], [x, y, 0.282], 0.009, steel)
  box(room, 0, 0.08, 1.178, 1.93, 0.021, 0.617, rust)
  for (const s of [-1, 1])
    for (const x of [0.862, 0.808]) box(room, s * x, 0.096, 1.178, 0.018, 0.01, 0.608, cream)
  cylinder(room, 0.049, 0.638, 0.354, 0.023, 0.023, 1.139, timber)
  cylinder(room, 0.049, 1.122, 0.354, 0.172, 0.101, 0.23, "#ffc059")
  glow(room, 0.05, 1.033, 0.61, 0.56)
  lamp(room, 0.049, 1.12, 1.18, 0xffc16e, 0.62, 1.5)
  const pc = group(room, -0.687, 0, 0.826),
    tv = group(room, 0.745, 0, 0.804)
  pc.userData.stop = "modem"
  tv.userData.stop = "tv"
  const screen = (parent, y, z, w, h) => {
    const map = texture(384, 256, () => {})
    addMesh(parent, new PlaneGeometry(w, h), new BasicMaterial({ map }), 0, y, z)
    return map
  }
  for (const s of [-1, 1]) box(pc, s * 0.474, 0.321, 0, 0.084, 0.548, 0.621, timber)
  box(pc, 0, 0.608, 0, 1.166, 0.075, 0.836, oak)
  box(pc, 0, 0.721, -0.056, 0.821, 0.154, 0.491, "#e8cfaa", 0.016)
  box(pc, 0.16, 0.742, 0.194, 0.288, 0.037, 0.014, steel)
  box(pc, -0.272, 0.733, 0.199, 0.044, 0.027, 0.011, "#47da94")
  box(pc, 0, 1.046, -0.062, 0.717, 0.55, 0.485, "#f1dec1", 0.041)
  box(pc, 0, 1.059, 0.185, 0.619, 0.448, 0.033, "#6b6659", 0.015)
  const monitor = screen(pc, 1.061, 0.205, 0.559, 0.382)
  box(pc, -0.043, 0.663, 0.314, 0.711, 0.035, 0.18, cream)
  for (let i = 0; i < 10; i++)
    for (let j = 0; j < 3; j++)
      box(pc, -0.343 + i * 0.064, 0.687, 0.258 + j * 0.05, 0.053, 0.016, 0.04, "#bba993")
  oval(pc, 0.414, 0.681, 0.296, 0.054, 0.036, 0.079, cream)
  box(pc, 0.479, 0.758, 0, 0.113, 0.225, 0.272, steel)
  for (let j = 0; j < 3; j++) box(pc, 0.479, 0.803 - j * 0.04, 0.141, 0.055, 0.016, 0.01, "#8ce5a7")
  for (const s of [-1, 1]) box(tv, 0.414 * s, 0.278, 0, 0.079, 0.402, 0.532, timber)
  box(tv, 0, 0.473, 0, 1.064, 0.093, 0.691, oak)
  box(tv, 0, 0.882, 0, 0.998, 0.732, 0.539, "#463732", 0.043)
  box(tv, 0, 0.902, 0.267, 0.924, 0.608, 0.047, steel, 0.019)
  const broadcast = screen(tv, 0.926, 0.295, 0.805, 0.508)
  for (let j = 0; j < 4; j++)
    box(tv, 0.273 + j * 0.055, 0.594, 0.277, 0.041, 0.026, 0.021, j === 3 ? rust : cream)
  for (const s of [-1, 1]) rod(tv, [0, 1.211, -0.201], [s * 0.278, 1.487, -0.226], 0.012, steel)
  for (let j = 0; j < 4; j++)
    box(tv, 0, 0.123 + j * 0.063, 0, 0.587, 0.061, 0.362, [blue, cream, steel, rust][j])
  merge(pc)
  merge(tv)
  merge(front)
  merge(room, [front, pc, tv])
  let connection = -1,
    race = -1,
    last = -1
  function draw(t) {
    const ctx = monitor.image.getContext("2d")
    ctx.fillStyle = "#102738"
    ctx.fillRect(0, 0, 384, 256)
    ctx.font = "bold 42px monospace"
    ctx.fillStyle = "#91e5b9"
    const lines =
      connection >= 0 && t - connection < 2.7
        ? ["ATDT", "CONNECT", "56000"]
        : ["GUILERS", "> PHP", "> Java"]
    lines.forEach((line, j) => {
      if (t - connection >= j * 0.8 || connection < 0) ctx.fillText(line, 28, 65 + j * 74)
    })
    monitor.needsUpdate = true
    const c = broadcast.image.getContext("2d")
    c.fillStyle = "#95cadd"
    c.fillRect(0, 0, 384, 256)
    c.fillStyle = "#639863"
    c.fillRect(0, 73, 384, 183)
    c.fillStyle = "#494653"
    c.fillRect(0, 102, 384, 128)
    const phase = race < 0 ? 0 : t - race
    for (let j = -1; j < 11; j++) {
      const x = j * 40 - ((phase * 470) % 40)
      c.fillStyle = j % 2 ? "#fff4da" : "#f2532d"
      c.fillRect(x, 214, 40, 16)
    }
    c.fillStyle = "#213747"
    c.fillRect(0, 0, 384, 45)
    c.fillStyle = "#fff1ca"
    c.font = "bold 32px monospace"
    c.fillText("GRAND PRIX", 18, 34)
    c.save()
    // Follow the car, then let it run past the camera in one direction.
    const x = phase > 0 ? -140 + (670 * phase) / 2.65 : 183
    c.translate(x, 165)
    c.fillStyle = "#ed3820"
    c.fill(new Path2D("M-127 -58H-82V-40H-66L-12 -65H9L24 -34L109 -14H137V5H-116Z"))
    c.fillStyle = "#ffe28a"
    c.fillRect(-48, -29, 79, 10)
    for (const x of [-73, 85])
      for (const [r, color] of [
        [33, "#171820"],
        [16, "#afafb1"],
      ]) {
        c.fillStyle = color
        c.beginPath()
        c.arc(x, 1, r, 0, Math.PI * 2)
        c.fill()
      }
    c.restore()
    c.fillStyle = "#21243428"
    for (let y = 0; y < 256; y += 6) c.fillRect(0, y, 384, 2)
    broadcast.needsUpdate = true
  }
  draw(0)
  return {
    open(value) {
      front.visible = !value
    },
    play(key, t, move) {
      connection = key === "modem" ? t : -1
      race = key === "tv" && move ? t : -1
      draw(move ? t : t + 2)
    },
    animate(t) {
      if (front.visible || Math.floor(t * 15) === last) return
      last = Math.floor(t * 15)
      if (race >= 0 || connection >= 0) {
        if (t - race > 2.65) race = -1
        if (t - connection > 3) connection = -1
        draw(t)
      }
    },
  }
}

// Short, locally synthesised cues. One audio context for the whole island.
// Only a user gesture can start the ambience or a foreground cue.
function createMemorySounds() {
  let audio, current, ambience
  const button = document.querySelector("#ambience")
  button.hidden = !window.AudioContext || !AudioContext.prototype.createStereoPanner
  function unlock() {
    audio ??= new AudioContext()
    if (audio.state !== "running") audio.resume().catch(silence)
  }
  function silence() {
    ambience?.stop()
    ambience = null
    button.setAttribute("aria-pressed", "false")
  }
  button.onclick = () => {
    if (ambience) return silence()
    try {
      unlock()
      ambience = createAmbience(audio)
      button.setAttribute("aria-pressed", "true")
    } catch {
      silence()
    }
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stop()
      audio?.suspend().catch(silence)
    } else if (ambience) unlock()
  })
  function shutdown() {
    stop()
    silence()
  }
  addEventListener("pagehide", shutdown)
  document.querySelector("canvas").addEventListener("webglcontextlost", shutdown)
  const cache = new Map()
  const tau = 2 * Math.PI,
    sin = Math.sin
  function generate(key) {
    if (cache.has(key)) return cache.get(key)
    if (key === "dog") {
      const bark = makeYip(audio)
      cache.set(key, bark)
      return bark
    }
    const rate = 24000
    const duration = { tractor: 4.6, cow: 2.32, modem: 3.25, tv: 2.65 }[key]
    const clip = audio.createBuffer(1, Math.ceil(rate * duration), rate)
    const data = clip.getChannelData(0)
    const bark = key === "tractor" ? generate("dog") : null
    let phase = 0,
      noise = 0
    const gate = (t, a, b, rise = 0.01, fall = 0.07) =>
      Math.max(0, Math.min(1, (t - a) / rise, (b - t) / fall))
    for (let i = 0; i < data.length; i++) {
      const t = i / rate
      const white = Math.random() * 2 - 1
      noise += 0.12 * (white - noise)
      let y = 0
      if (key === "tractor") {
        const firing =
          10 +
          25 * gate(t, 0.31, 4.58, 0.46, 0.55) +
          1.4 * sin(8 * t) +
          4 * gate(t, 0.65, 1.9, 0.35, 0.8)
        phase += (tau * firing) / rate
        const knock = Math.pow(0.5 + 0.5 * sin(phase), 5)
        y =
          (0.035 * sin(phase * 2) +
            0.028 * sin(phase * 3) +
            knock * (0.052 * sin(phase * 5) + 0.24 * noise) +
            0.023 * noise) *
          gate(t, 0, 4.6, 0.29, 0.42)
        y += 0.037 * (sin(phase * 25) + noise) * gate(t, 0, 0.52, 0.04, 0.09)
        const offset = Math.floor((t - 1.13) * bark.sampleRate)
        if (offset >= 0 && offset < bark.length) y += bark.getChannelData(0)[offset] * 0.48
      } else if (key === "cow") {
        const freq = 100 + 51 * gate(t, 0.26, 1.91, 0.48, 0.77) + 3.8 * sin(t * 29) + 6 * noise
        phase += (tau * freq) / rate
        const mouth = gate(t, 0.4, 1.83, 0.37, 0.6)
        y = 0.063 * sin(phase) + 0.052 * sin(2 * phase) + 0.035 * sin(3 * phase) + 0.019 * noise
        y +=
          mouth *
          (0.027 * sin(4 * phase) +
            0.018 * sin(5 * phase) +
            0.015 * sin(7 * phase) +
            0.009 * sin(10 * phase))
        y *= gate(t, 0.24, 2.05, 0.34, 0.55) * (0.85 + 0.15 * sin(41 * t))
        for (const time of [0.0, 0.148, 1.69]) {
          const u = t - time
          if (u >= 0)
            y +=
              0.032 *
              Math.exp(-7 * u) *
              (sin(713 * tau * u) + 0.59 * sin(1109 * tau * u) + 0.38 * sin(1821 * tau * u))
        }
      } else if (key === "modem") {
        // Dial tone, DTMF pairs, carrier negotiation and a brief noise burst.
        y = 0.033 * (sin(tau * t * 350) + sin(tau * t * 440)) * gate(t, 0, 0.32)
        const digit = Math.floor((t - 0.33) / 0.106)
        if (digit >= 0 && digit < 7) {
          const u = t - 0.33 - digit * 0.106
          y +=
            0.036 *
            (sin(tau * u * [697, 770, 852][digit % 3]) + sin(tau * u * [1336, 1477, 1209][digit % 3])) *
            gate(u, 0, 0.077, 0.004, 0.008)
        }
        y += 0.037 * sin(tau * 2100 * t + Math.sin(94 * t) * 0.27) * gate(t, 1.25, 1.84)
        phase += (tau * [1180, 980, 1650, 1850][Math.floor(t * 61) % 4]) / rate
        y += (0.034 * sin(phase) + 0.019 * white) * gate(t, 1.79, 2.58)
        y += (0.043 * white + 0.018 * sin(phase * 1.53)) * gate(t, 2.49, 3.25, 0.055, 0.16)
      } else {
        const f =
          505 +
          282 * gate(t, 0, 1.6, 1.29, 0.23) -
          134 * gate(t, 1.27, 3, 1.33, 0.1) -
          85 * gate(t, 0.59, 0.99, 0.034, 0.36) +
          12 * noise
        phase += (tau * f) / rate
        y =
          (0.029 * sin(phase) +
            0.025 * sin(phase * 2) +
            0.012 * sin(phase * 3) +
            0.018 * sin(phase * 0.5) +
            0.008 * sin(phase * 4) +
            0.063 * noise) *
          gate(t, 0, duration, 1, 1.22)
      }
      data[i] = y * gate(t, 0, duration, 0.006, 0.045)
    }
    cache.set(key, clip)
    return clip
  }
  function stop() {
    if (current) current.stop()
    current = null
  }
  return {
    stop,
    update(car, bird, camera, running, night, view, reading) {
      ambience?.update(car, bird, camera, running, night, view, reading || !!current)
    },
    play(key) {
      if (!window.AudioContext) return
      try {
        unlock()
        stop()
        const cue = audio.createBufferSource()
        cue.buffer = generate(key)
        cue.connect(audio.destination)
        cue.start()
        current = cue
        cue.onended = () => {
          if (current === cue) current = null
        }
      } catch {
        /* The visual response also works without audio. */
      }
    },
  }
}
