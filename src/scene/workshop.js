// A miniature of the founding garage in Pitgun (game/public/assets/garages/era-01).
function buildWorkshop(
  room,
  { group, box, rod, cylinder, texture, addMesh, PlaneGeometry, BasicMaterial },
) {
  const ink = "#233443",
    cream = "#ffe5bc",
    petrol = "#2f4858",
    wood = "#bd7943",
    metal = "#bdc9cb",
    rust = "#c44d29"
  const both = [-1, 1]
  function print(parent, x, y, z, w, h, map) {
    return addMesh(parent, new PlaneGeometry(w, h), new BasicMaterial({ map }), x, y, z)
  }
  // Open bay, painted dado, timber shelves and industrial pendant lights.
  box(room, 0, 0.93, -0.54, 3, 1.88, 1.92, "#ddbd92")
  box(room, 0, 0.49, 0.43, 2.74, 0.98, 0.06, petrol)
  box(room, 0, 1.01, 0.45, 2.74, 0.04, 0.06, wood)
  box(room, 0, 0.027, 0.99, 2.83, 0.054, 1.09, "#918377")
  box(room, 0, 1.81, 1, 3, 0.14, 1.03, "#ddb88c")
  for (const s of both) {
    box(room, 1.38 * s, 0.94, 0.96, 0.24, 1.88, 1.08, petrol)
    box(room, 1.245 * s, 0.87, 1.505, 0.06, 1.74, 0.042, ink)
    box(room, 1.38 * s, 0.15, 1.51, 0.24, 0.3, 0.04, rust)
    box(room, 0.9 * s, 1.25, 0.6, 0.67, 0.048, 0.3, wood)
    for (let i = 0; i < 4; i++) {
      const x = 0.9 * s + (i - 1.5) * 0.13
      cylinder(room, x, 1.38, 0.59, 0.053, 0.053, 0.21, [rust, ink, petrol, cream][i])
      cylinder(room, x, 1.49, 0.59, 0.048, 0.048, 0.017, metal)
    }
    const x = s * 0.74
    cylinder(room, x, 1.65, 1.16, 0.011, 0.011, 0.37, ink)
    cylinder(room, x, 1.52, 1.16, 0.055, 0.055, 0.1, ink)
    cylinder(room, x, 1.44, 1.16, 0.172, 0.057, 0.12, ink)
    cylinder(room, x, 1.374, 1.16, 0.156, 0.14, 0.026, "#ffbd54")
    cylinder(room, x, 1.35, 1.16, 0.083, 0.108, 0.04, "#fff7bd")
  }
  box(room, 0, 1.758, 1.52, 2.55, 0.074, 0.07, ink)
  // Port of game/public/assets/icons/wheel.svg. Draw synchronously so the sign
  // is also available when opening the CV offline and exporting a photograph.
  const sign = texture(1024, 232, (ctx) => {
    ctx.fillStyle = petrol
    ctx.fillRect(0, 0, 1024, 232)
    ctx.fillStyle = "#f2e6d6"
    ctx.font = "900 170px Arial"
    ctx.fillText("PITGUN", 261, 177, 736)
    ctx.translate(120, 116)
    ctx.scale(0.444, 0.444)
    const edge = "#121c22"
    function ring(r, fill, stroke, width = 0, x = 0, y = 0) {
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      if (fill) {
        ctx.fillStyle = fill
        ctx.fill()
      }
      if (width) {
        ctx.lineWidth = width
        ctx.strokeStyle = stroke
        ctx.stroke()
      }
    }
    ring(240, "#1b2932")
    ring(215, null, "#336171", 12)
    ring(230, null, edge, 4)
    ring(170, edge)
    ring(162, "#d35e31")
    ring(150, null, edge, 6)
    ring(65, "#d35e31", edge, 6)
    const opening = new Path2D("M235 180L210 110A140 140 0 0 1 290 110L265 180A70 70 0 0 0 235 180Z")
    ctx.fillStyle = petrol
    for (let i = 0; i < 8; i++) {
      ctx.save()
      ctx.rotate((i * Math.PI) / 4)
      ctx.translate(-250, -250)
      ctx.fill(opening)
      ctx.stroke(opening)
      ctx.restore()
    }
    ring(22, petrol, edge, 6)
    for (const [x, y] of [
      [0, -45],
      [43, -14],
      [26, 36],
      [-26, 36],
      [-43, -14],
    ])
      ring(7, "#d35e31", edge, 4, x, y)
  })
  box(room, 0, 2.065, 1.56, 1.95, 0.49, 0.1, rust, 0.023)
  print(room, 0, 2.065, 1.614, 1.89, 0.43, sign)

  // Angled drafting board with a side elevation of the first single-seater.
  const plan = texture(512, 320, (c) => {
    c.fillStyle = "#236898"
    c.fillRect(0, 0, 512, 320)
    c.strokeStyle = "#ffffff42"
    for (let i = 0; i < 512; i += 32) {
      c.beginPath()
      c.moveTo(i, 0)
      c.lineTo(i, 320)
      c.moveTo(0, i)
      c.lineTo(512, i)
      c.stroke()
    }
    c.strokeStyle = "#fffbe5"
    c.lineWidth = 6
    c.strokeRect(12, 12, 488, 296)
    c.stroke(
      new Path2D(
        "M66 182L46 95H101L111 168L166 153L200 98H230L242 146H289L304 133L436 187H469V209H428L346 186L303 211H103Z M43 122H111M173 174H280L252 199H171Z M44 259H462M124 241V274M389 241V274",
      ),
    )
    for (const x of [124, 389])
      for (const r of [19, 48]) {
        c.beginPath()
        c.arc(x, 187, r, 0, Math.PI * 2)
        c.stroke()
      }
    c.fillStyle = "white"
    c.font = "bold 32px monospace"
    c.fillText("PG–01", 325, 66)
  })
  const easel = group(room, -0.815, 0.95, 1.26)
  easel.rotation.y = 0.22
  easel.rotation.x = -0.24
  box(easel, 0, 0, 0, 0.776, 0.535, 0.05, wood)
  print(easel, 0, 0, 0.028, 0.724, 0.458, plan)
  box(easel, 0, -0.265, 0.032, 0.82, 0.046, 0.114, wood)
  for (const s of both) box(easel, s * 0.27, -0.33, -0.037, 0.04, 0.55, 0.046, wood)
  // Rust-red rolling tool chest, timber bench, binders, tyre rack and compressed gas cylinders.
  for (const s of both)
    cylinder(room, -0.83 + s * 0.24, 0.105, 1.37, 0.06, 0.06, 0.064, ink).rotation.x = Math.PI / 2
  box(room, -0.83, 0.378, 1.31, 0.66, 0.46, 0.36, rust, 0.027)
  box(room, -0.83, 0.623, 1.31, 0.69, 0.045, 0.38, wood)
  for (let i = 0; i < 4; i++) {
    box(room, -0.83, 0.224 + i * 0.102, 1.49, 0.61, 0.091, 0.012, rust)
    box(room, -0.83, 0.248 + i * 0.102, 1.51, 0.51, 0.014, 0.022, metal)
  }
  for (const s of both) box(room, 0.075 + s * 0.436, 0.29, 1.275, 0.072, 0.51, 0.36, ink)
  box(room, 0.075, 0.55, 1.23, 1.07, 0.085, 0.51, wood, 0.014)
  for (let j = 0; j < 5; j++) {
    const x = -0.216 + j * 0.105
    box(room, x, 0.22, 1.3, 0.096, 0.312, 0.23, [rust, petrol, cream, ink, petrol][j])
    box(room, x, 0.301, 1.424, 0.065, 0.045, 0.014, cream)
  }
  for (let j = 0; j < 3; j++) {
    const y = 0.151 + j * 0.202
    cylinder(room, 0.911, y, 1.25, 0.26, 0.26, 0.193, "#222532", 28)
    for (const s of both) cylinder(room, 0.911, y + s * 0.061, 1.25, 0.264, 0.264, 0.012, "#41434b", 28)
  }
  cylinder(room, 0.911, 0.66, 1.25, 0.148, 0.148, 0.017, ink, 24)
  for (const [x, color] of [
    [0.758, rust],
    [1.056, petrol],
  ]) {
    cylinder(room, x, 0.631, 0.8, 0.112, 0.112, 1.025, color)
    cylinder(room, x, 1.174, 0.8, 0.105, 0.045, 0.065, color)
    rod(room, [x, 1.2, 0.8], [x, 1.24, 0.8], 0.038, metal)
  }
  // CRT with an illustrative Pit Wall replay.
  box(room, 0.066, 0.935, 1.093, 1.076, 0.68, 0.548, "#ddc4a1", 0.052)
  box(room, 0.066, 0.943, 1.367, 1.01, 0.601, 0.054, ink, 0.026)
  const display = texture(512, 280, () => {})
  print(room, 0.066, 0.946, 1.398, 0.959, 0.524, display)
  for (let j = 0; j < 4; j++)
    box(room, -0.31 + j * 0.049, 0.627, 1.373, 0.03, 0.021, 0.02, j === 0 ? rust : ink)
  return pitWallReplay(display)
}

function pitWallReplay(display) {
  // Simplified, rotated plan view from Pitgun's spaSandboxElevationProfile.ts.
  const spa =
    "390,73 409,54 425,49 417,78 399,108 372,136 359,158 335,169 292,205 181,255 164,260 154,252 134,258 125,257 95,226 87,215 87,211 92,204 101,205 118,225 122,226 174,205 199,197 206,192 209,184 208,167 202,155 195,150 144,138 129,130 127,121 131,105 129,101 98,86 89,77 99,53 105,47 118,45 134,49 150,57 170,73 190,102 206,117 251,131 293,109 322,100 340,98 345,108"
  const route = document.createElementNS("http://www.w3.org/2000/svg", "path")
  route.setAttribute("d", "M" + spa + "Z")
  const length = route.getTotalLength()
  const track = new Path2D(route.getAttribute("d"))
  const ctx = display.image.getContext("2d")
  let lastFrame = -1
  function dot(x, y, r, color) {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
  }
  return function drawReplay(seconds) {
    const frame = Math.floor(seconds * 12)
    if (frame === lastFrame) return
    lastFrame = frame
    ctx.fillStyle = "#092936"
    ctx.fillRect(0, 0, 512, 280)
    ctx.strokeStyle = "#98b7bf"
    ctx.lineWidth = 12
    ctx.lineJoin = "round"
    ctx.stroke(track)
    ctx.fillStyle = "#fff6ce"
    ctx.font = "bold 36px monospace"
    ctx.fillText("SPA", 16, 39)
    const clock = (seconds + 7) % 18
    for (let j = 0; j < 5; j++)
      dot(184 + 36 * j, 23, 12, clock < 6 && j <= clock ? "#ff492d" : "#425e6e")
    const time = Math.max(0, clock - 6)
    for (const [duration, stopLap, color] of [
      [3.6, 1, "#ff872e"],
      [3.69, 2, "#39ffdd"],
    ]) {
      const stop = Math.min(0.85, Math.max(0, time - stopLap * duration))
      const lap = (time - stop) / duration
      const { x, y } = route.getPointAtLength(length * (lap % 1))
      dot(x, y, 18, "#092936")
      dot(x, y, 14, color)
      if (stop > 0 && stop < 0.85) ctx.fillText("PIT", 410, 257)
    }
    display.needsUpdate = true
  }
}
