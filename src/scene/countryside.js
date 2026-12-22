function beachShore(x) {
  return 4.92 - 0.255 * Math.cos((x + 5.68) * 0.93) + 0.045 * Math.sin(4 * x)
}

function sandHeight(x, z) {
  return 0.025 - 0.765 * Math.max(0, (z - 3.39) / (beachShore(x) - 3.39))
}

// Small, independently pickable sets. Local coordinates keep the miniature proportions
// independent of their final placement on the island.
function buildCountryside(tools) {
  const {
    island,
    group,
    box,
    cylinder,
    rod,
    tube,
    oval,
    lettering,
    glow,
    shadow,
    texture,
    Sprite,
    SpriteMaterial,
    invalidate,
    merge,
    random,
    choose,
    face,
  } = tools
  const ink = "#26333b",
    wood = "#a06439",
    oak = "#d89757",
    cream = "#fff2d3",
    straw = "#e9ae44"
  const grass = ["#68813a", "#8da242", "#c1c555", "#aaba3f"]
  const field = group(island, -1.2, 0, -8.24)
  const garden = group(island, -6.85, 2.19, -0.45)
  const sand = group(island)
  field.userData.stop = "farm"
  garden.userData.stop = "garden"
  sand.userData.stop = "beach"
  const sides = [-1, 1]
  const tau = 2 * Math.PI
  const round = (parent, x, y, z, r, color) => oval(parent, x, y, z, r, r, r, color)
  function clump(parent, x, y, z, size) {
    for (let j = -1; j <= 1; j++)
      rod(
        parent,
        [x, y, z],
        [x + j * size * 0.4, y + size * (j === 0 ? 1 : 0.7), z + random(-0.05, 0.05)],
        size * 0.105,
        choose(grass),
        4,
      )
  }
  function fence(parent, x, y, z, count, spacing, scale = 1) {
    const row = group(parent, x, y, z)
    row.scale.setScalar(scale)
    for (let i = 0; i <= count; i++) {
      box(row, i * spacing, 0.29, 0, 0.093, 0.58, 0.095, wood, 0.012)
      box(row, i * spacing, 0.589, 0, 0.097, 0.038, 0.102, oak)
      if (i === count) continue
      for (const h of [0.2, 0.44])
        box(row, (i + 0.5) * spacing, h, 0.03, spacing, 0.064, 0.055, "#edbc78")
    }
    return row
  }
  // The pasture shares the island's ground plane. A rough hedge borders the field.
  for (let i = 0; i < 42; i++) {
    const x = -9.45 + i * 0.46
    oval(
      island,
      x,
      0,
      -9.83 + random(-0.12, 0.16),
      random(0.38, 0.65),
      random(0.25, 0.59),
      0.39,
      choose(grass),
    )
  }
  for (const side of sides) {
    for (let j = 0; j < 14; j++) {
      const x = side * random(5.12, 9.48),
        z = random(-9.32, -6.15)
      oval(island, x, 0.03, z, 0.57, random(0.28, 0.55), 0.58, choose(grass))
    }
  }
  for (let i = 0; i < 96; i++) {
    const x = random(-9.62, 9.62)
    clump(island, x, 0, random(-6.95, -5.81), random(0.07, 0.25))
  }
  // A flush, irregular grass patch also makes the space between the animals selectable.
  const border = [
    [-3.8, -1.09],
    [-1.23, -1.19],
    [1, -1.05],
    [3.8, -1.14],
    [3.83, 0.84],
    [2.15, 1.18],
    [0.54, 1.11],
    [-1.32, 1.29],
    [-3.85, 0.93],
  ]
  for (let i = 0; i < border.length; i++) {
    const [x, z] = border[i],
      [nextX, nextZ] = border[(i + 1) % border.length]
    face(
      field,
      [
        [0, -0.005, 0],
        [nextX, -0.005, nextZ],
        [x, -0.005, z],
      ],
      "#a6b64c",
    )
  }
  const barn = buildCowshed(field, tools)
  fence(field, -3.71, 0, -0.97, 7, 0.82)
  fence(field, -3.71, 0, -0.97, 3, 0.63).rotation.y = -Math.PI / 2
  for (let i = 0; i < 80; i++) {
    const x = random(-3.78, 3.78),
      z = choose(sides) * random(0.7, 1.06)
    clump(field, x, 0, z, random(0.07, 0.21))
    if (i % 3 === 0) round(field, x, 0.135, z, 0.04, choose(["#fff7de", "#ef7047", "#ffcc37"]))
  }
  // Bales with concentric straw coils and two bands of twine
  function bale(x, y, z, angle) {
    const b = group(field, x, y, z)
    b.rotation.y = angle
    const drum = (radius, length, color, depth = 0) => {
      cylinder(b, 0, 0, depth, radius, radius, length, color, 18).rotation.x = Math.PI / 2
    }
    drum(0.34, 0.62, straw)
    for (const s of sides) {
      drum(0.346, 0.026, "#ac7833", s * 0.19)
      for (let i = 0; i < 5; i++)
        drum(0.285 - 0.057 * i, 0.011, i % 2 ? "#ffcf69" : "#ce8b35", s * (0.313 + 0.006 * i))
    }
  }
  bale(-3.19, 0.33, 0.34, 0.18)
  bale(-3.24, 0.33, -0.36, 0.35)
  bale(-3.21, 0.9, -0.04, 0.23)
  // John Deere colours, agricultural chevron tyres, cab, steps and counterweight
  const tractor = group(field, -1.43, 0.006, 0.08)
  tractor.rotation.y = -0.32
  const green = "#298043",
    lime = "#5fa43b",
    yellow = "#ffca15",
    rubber = "#25272a",
    metal = "#4c5861"
  function wheel(x, r, width, side) {
    const hub = group(tractor, x, r, side * 0.465)
    function axle(radius, depth, z, color) {
      cylinder(hub, 0, 0, z, radius, radius, depth, color, 20).rotation.x = Math.PI / 2
    }
    axle(r * 0.95, width, 0, rubber)
    axle(r * 0.82, width + 0.03, 0, "#353839")
    axle(r * 0.61, width + 0.05, 0, yellow)
    axle(r * 0.44, width + 0.056, 0, "#dda024")
    axle(r * 0.265, width + 0.075, 0, yellow)
    axle(r * 0.11, width + 0.09, 0, metal)
    for (let j = 0; j < 16; j++) {
      const tread = group(hub)
      tread.rotation.z = (tau * j) / 16
      for (const sign of sides)
        box(
          tread,
          0.003,
          r * 0.952,
          sign * width * 0.24,
          r * 0.145,
          r * 0.098,
          width * 0.61,
          "#393a38",
        ).rotation.y = sign * 0.49
      if (j % 2 === 0) round(tread, 0, r * 0.196, side * (width * 0.5 + 0.042), r * 0.028, metal)
    }
  }
  for (const s of sides) {
    wheel(-0.61, 0.54, 0.265, s)
    wheel(0.72, 0.363, 0.205, s)
    box(tractor, -0.61, 1.118, s * 0.45, 1.06, 0.08, 0.38, green, 0.035)
    for (let j = 0; j < 2; j++) box(tractor, 0.032, 0.28 + j * 0.16, 0.46 * s, 0.29, 0.04, 0.15, metal)
    box(tractor, -0.77, 1.18, s * 0.54, 0.22, 0.065, 0.085, "#f49522")
  }
  box(tractor, 0, 0.455, 0, 2.03, 0.29, 0.69, green, 0.045)
  box(tractor, 0.59, 0.8, 0, 1.14, 0.56, 0.71, green, 0.085)
  box(tractor, 0.58, 0.976, 0, 1.125, 0.085, 0.717, yellow)
  for (const s of sides) {
    const stripe = group(tractor, 0.58, 0.976, s * 0.362)
    if (s < 0) stripe.rotation.y = Math.PI
    lettering(stripe, 0, 0, 0, 0.665, 0.08, "JOHN DEERE", "#185c30")
    for (let j = 0; j < 6; j++)
      box(tractor, 0.18 + j * 0.047, 0.801, s * 0.356, 0.021, 0.154, 0.012, "#1b5937").rotation.z = -0.18
    box(tractor, -0.173, 1.235, s * 0.412, 0.11, 0.023, 0.022, metal)
    box(tractor, 0.17, 1.478, s * 0.314, 0.024, 0.067, 0.114, cream, 0.01)
    glow(tractor, 1.23, 0.969, s * 0.218, 0.48)
  }

  box(tractor, 1.167, 0.803, 0, 0.036, 0.414, 0.56, ink, 0.016)
  for (let i = 0; i < 6; i++) box(tractor, 1.19, 0.66 + 0.047 * i, 0, 0.015, 0.014, 0.51, metal)
  for (const s of sides) box(tractor, 1.19, 0.969, 0.218 * s, 0.041, 0.101, 0.144, cream, 0.01)
  box(tractor, 1.206, 0.435, 0, 0.25, 0.22, 0.72, metal, 0.03)
  for (let i = -3; i <= 3; i++) box(tractor, 1.34, 0.435, 0.085 * i, 0.02, 0.18, 0.024, ink)
  box(tractor, -0.424, 1.067, 0, 0.95, 0.77, 0.774, "#315c6a", 0.03)
  for (const s of sides) {
    box(tractor, -0.39, 1.25, s * 0.393, 0.83, 0.32, 0.018, "#58949a")
    for (const x of [-0.9, -0.42, 0.05]) box(tractor, x, 1.186, s * 0.403, 0.043, 0.65, 0.039, ink)
    rod(tractor, [0.05, 1.42, 0.36 * s], [0.1, 1.39, 0.625 * s], 0.016, ink)
    box(tractor, 0.098, 1.34, 0.626 * s, 0.06, 0.145, 0.095, ink, 0.02)
  }
  box(tractor, -0.41, 1.505, 0, 1.16, 0.13, 0.976, lime, 0.046)
  box(tractor, -0.41, 1.442, 0, 1.13, 0.048, 0.965, green)
  cylinder(tractor, -0.788, 1.626, 0.314, 0.057, 0.048, 0.114, "#ff8b25")
  cylinder(tractor, 0.29, 1.26, -0.275, 0.045, 0.045, 0.51, ink)
  rod(tractor, [0.29, 1.5, -0.275], [0.38, 1.56, -0.275], 0.043, ink)
  shadow(tractor, 0, 0.009, 0, 3.45, 1.8)
  // Pie-noire in the meadow. The muzzle and ears move together about the neck.
  const cow = group(field, 1.43, 0.01, 0.08)
  cow.rotation.y = 0.46
  const black = "#302d32",
    milk = "#fff9df",
    pink = "#ed9982"
  oval(cow, 0, 0.626, 0, 0.685, 0.383, 0.327, milk)
  for (const s of sides) {
    for (const x of [-0.407, 0.407]) {
      const h = x > 0 ? 0.48 : 0.52
      cylinder(cow, x, h / 2, s * 0.184, 0.063, 0.102, h, milk)
      cylinder(cow, x, 0.061, s * 0.184, 0.079, 0.074, 0.118, black)
    }
    oval(cow, 0.24, 0.691, 0.239 * s, 0.223, 0.246, 0.111, black)
    oval(cow, -0.29, 0.567, 0.249 * s, 0.172, 0.187, 0.086, black)
  }
  oval(cow, 0.19, 0.914, 0, 0.244, 0.114, 0.225, black)
  oval(cow, 0.475, 0.626, 0, 0.212, 0.291, 0.257, black)
  oval(cow, 0.241, 0.37, 0, 0.2, 0.115, 0.162, pink)
  const tail = group(cow, 0.54, 0.76, 0)
  tube(
    tail,
    [
      [0, 0, 0],
      [0.2, -0.21, 0.02],
      [0.194, -0.523, 0.088],
    ],
    0.022,
    milk,
  )
  oval(tail, 0.19, -0.557, 0.09, 0.054, 0.104, 0.043, black)
  const ears = []
  const head = group(cow, -0.518, 0.79, 0)
  oval(head, -0.182, 0, 0, 0.281, 0.282, 0.257, milk)
  for (const s of sides) {
    const ear = group(head, -0.128, 0.144, s * 0.282)
    ears.push(ear)
    oval(ear, 0, 0, 0, 0.122, 0.064, 0.124, black)
    box(ear, -0.052, -0.041, s * 0.072, 0.063, 0.09, 0.019, yellow)
    oval(head, -0.33, 0.035, 0.164 * s, 0.109, 0.144, 0.09, black)
    round(head, -0.41, 0.052, 0.189 * s, 0.045, "#17161c")
    round(head, -0.433, 0.066, 0.216 * s, 0.012, cream)
  }
  oval(head, -0.403, -0.145, 0, 0.164, 0.128, 0.223, pink)
  for (const s of sides) oval(head, -0.549, -0.112, s * 0.087, 0.018, 0.026, 0.032, "#8f5145")
  cylinder(head, -0.062, -0.196, 0, 0.194, 0.221, 0.061, "#c1442a")
  cylinder(head, -0.176, -0.283, 0.126, 0.06, 0.034, 0.092, straw)
  shadow(cow, 0, 0.008, 0, 2.23, 1.24)
  // Cottage garden and a Bichon Frisé with woolly ears and a plumed, curled tail.
  box(garden, 0, -0.034, -0.53, 1.36, 0.085, 2.15, "#96b543", 0.039)
  fence(garden, -0.584, 0, -1.56, 3, 0.72, 0.87).rotation.y = -Math.PI / 2
  for (const x of [-0.46, 0.48])
    for (let i = 0; i < 6; i++) {
      const z = -1.36 + 0.18 * i
      clump(garden, x, 0, z, 0.217)
      const color = choose(["#fcf2dc", "#8b83cf", "#f58e91"])
      const y = 0.187 + 0.052 * Math.sin(4 * i)
      oval(garden, x, y, z, 0.065, 0.051, 0.06, color)
      for (let j = 0; j < 5; j++) {
        const a = (j * tau) / 5
        oval(
          garden,
          x + 0.052 * Math.cos(a),
          y + 0.046 * Math.sin(a),
          z + 0.032,
          0.036,
          0.038,
          0.029,
          color,
          0,
        )
      }
      round(garden, x, y + 0.011, z + 0.059, 0.029, "#ffbd25")
    }
  for (let i = 0; i < 21; i++) {
    clump(
      garden,
      choose(sides) * random(0.38, 0.59),
      random(0, 0.012),
      random(-1.46, 0.42),
      random(0.065, 0.145),
    )
  }
  const dog = group(garden, 0, 0.029, 0.08)
  dog.rotation.y = -0.58
  const fur = "#fffaf0",
    curl = "#fffef9",
    ivory = "#eee1ce"
  oval(dog, -0.015, 0.32, 0, 0.325, 0.199, 0.189, fur)
  for (const x of [-0.212, 0.182])
    for (const s of sides) {
      oval(dog, x, 0.172, 0.109 * s, 0.083, 0.15, 0.079, ivory)
      oval(dog, x + 0.022, 0.069, 0.116 * s, 0.103, 0.071, 0.094, fur)
      oval(dog, x, 0.275, 0.118 * s, 0.119, 0.142, 0.092, curl)
    }
  const faceGroup = group(dog, 0.201, 0.565, 0)
  cylinder(dog, 0.177, 0.412, 0, 0.175, 0.163, 0.074, "#d53a27")
  round(dog, 0.272, 0.383, 0.14, 0.043, "#ffc24c")
  oval(faceGroup, 0, 0.023, 0, 0.24, 0.244, 0.261, fur, 2)
  for (let i = 0; i < 12; i++) {
    const theta = (i * tau) / 12
    round(
      faceGroup,
      0.034,
      0.198 * Math.sin(theta) + 0.02,
      0.21 * Math.cos(theta),
      0.091,
      i % 2 ? curl : fur,
    )
  }
  for (const s of sides) {
    oval(faceGroup, -0.044, -0.039, s * 0.222, 0.112, 0.156, 0.096, ivory)
    oval(faceGroup, 0.219, -0.049, s * 0.063, 0.091, 0.075, 0.08, curl)
    round(faceGroup, 0.215, 0.036, s * 0.099, 0.041, "#232124")
    round(faceGroup, 0.245, 0.047, s * 0.11, 0.011, "#ffffff")
  }
  oval(faceGroup, 0.293, -0.024, 0, 0.048, 0.042, 0.056, ink)
  oval(faceGroup, 0.264, -0.115, 0, 0.027, 0.044, 0.038, "#e88b81")
  const plume = group(dog, -0.29, 0.35, 0)
  for (let i = 0; i < 7; i++) {
    const angle = -0.95 + i * 0.516
    round(
      plume,
      -0.13 * Math.cos(angle),
      0.157 + 0.128 * Math.sin(angle),
      0,
      0.062 + i * 0.007,
      i % 2 ? fur : curl,
    )
  }
  shadow(dog, 0, 0.005, 0, 1.14, 0.675)
  round(garden, -0.32, 0.092, 0.345, 0.077, "#e15632")
  // Thin stems pivot at soil level. Leave room for the gate and the calf.
  const swath = group(field, 0, 0, 0.98)
  for (let j = 0; j < 48; j++) {
    const x = random(-3.66, 2.86),
      z = random(-0.18, 0.19),
      h = random(0.089, 0.215)
    rod(swath, [x, -0.026, z], [x + 0.03, h, z], 0.009, choose(grass), 4)
    if (j % 4 === 1) {
      for (let k = 0; k < 4; k++)
        oval(
          swath,
          x + 0.03 + 0.024 * Math.cos((k * tau) / 4),
          h,
          z + 0.024 * Math.sin((k * tau) / 4),
          0.026,
          0.016,
          0.027,
          j % 3 ? "#e74123" : "#fff9dd",
          0,
        )
      oval(swath, x + 0.03, h + 0.014, z, 0.017, 0.015, 0.017, straw, 0)
    }
  }
  merge(swath)
  const trough = group(field, 2.53, 0, 0.53)
  box(trough, 0, 0.119, 0, 0.69, 0.251, 0.362, "#7c8a84", 0.036)
  box(trough, 0, 0.243, 0, 0.595, 0.022, 0.285, "#6cb1b6", 0.01)
  for (const sign of sides) box(trough, sign * 0.289, 0.129, 0, 0.032, 0.258, 0.372, "#5e6965")
  // A small night light on the pasture, following the front of the tractor.
  const headlights = tools.pointLight(0xffdf90, 3.4)
  tractor.add(headlights)
  headlights.position.set(1.64, 0.81, 0)
  const beacon = group(tractor, -0.788, 1.657, 0.314)
  const flash = glow(beacon, 0, 0.053, 0.065, 0.88, 0xff9421)
  const sparks = Array.from({ length: 9 }, (_, i) =>
    glow(field, -3.65 + i * 0.808, 0.34, 0.64, 0.155, 0xffec73),
  )
  const fumes = Array.from({ length: 5 }, () => {
    const puff = new Sprite(
      new SpriteMaterial({
        map: tools.softSpot,
        color: "#98a0a2",
        transparent: true,
        depthWrite: false,
      }),
    )
    tractor.add(puff)
    puff.visible = false
    return puff
  })
  tractor.userData.stop = "tractor"
  cow.userData.stop = "cow"
  merge(field, [barn, tractor, cow, swath])
  merge(tractor)
  merge(cow, [head, tail])
  merge(tail)
  merge(head, ears)
  ears.forEach((ear) => merge(ear))
  dog.userData.stop = "dog"
  merge(garden, [dog])
  merge(dog, [faceGroup, plume])
  merge(faceGroup)
  merge(plume)
  // A sloping cove. The last strip continues below the wave troughs, so the
  // intersection with the animated sea moves without a second wave surface.
  const shore = beachShore
  const height = sandHeight
  function point(x, v) {
    const z = 3.33 + v * (shore(x) - 3.33)
    return [x, height(x, z), z]
  }
  const bands = [0, 0.23, 0.51, 0.78, 0.93, 1.17]
  const tints = ["#e4b573", "#f8d18a", "#ffdc9d", "#eabd7f", "#c89b67"]
  for (let j = 0; j < 36; j++) {
    const x = -8.67 + j * 0.157
    for (let k = 0; k < bands.length - 1; k++) {
      const a = point(x, bands[k]),
        b = point(x + 0.157, bands[k])
      const c = point(x, bands[k + 1]),
        d = point(x + 0.157, bands[k + 1])
      face(sand, [a, c, b, c, d, b], tints[k])
    }
  }
  for (let i = 0; i < 115; i++) {
    const x = random(-8.6, -3.12),
      z = random(3.48, shore(x) - 0.21)
    const size = random(0.014, 0.049)
    oval(
      sand,
      x,
      height(x, z),
      z,
      size,
      0.019,
      size * 0.68,
      choose(["#efbb7b", "#ffeabe", "#d39f63", "#fff6d7"]),
      0,
    )
  }
  for (const x of [-8.68, -3.01]) {
    for (let i = 0; i < 7; i++) {
      const z = 3.51 + i * 0.21
      oval(
        sand,
        x + random(-0.13, 0.13),
        height(x, z) - 0.11,
        z,
        random(0.24, 0.43),
        random(0.24, 0.46),
        0.4,
        choose(["#a7846b", "#99735c", "#c49772"]),
        0,
      )
    }
  }
  const red = "#df4929"
  const parasol = group(sand, -7.29, height(-7.29, 3.98), 3.98)
  cylinder(parasol, 0, 0.56, 0, 0.024, 0.021, 1.23, cream)
  const hood = group(parasol, 0, 1.15, 0)
  hood.rotation.z = 0.125
  for (let i = 0; i < 12; i++) {
    const panel = i % 2 === 0 ? red : "#fff5d3"
    const polar = (j, r, h) => [r * Math.cos((j * tau) / 12), h, r * Math.sin((j * tau) / 12)]
    const a = polar(i, 0.45, -0.11),
      b = polar(i + 1, 0.45, -0.11),
      c = polar(i, 0.712, -0.267),
      d = polar(i + 1, 0.712, -0.267)
    const mid = polar(i + 0.5, 0.699, -0.356)
    face(hood, [[0, 0, 0], b, a, a, b, c, c, b, d, c, d, mid], panel)
    rod(hood, [0, -0.025, 0], c, 0.009, cream, 4)
  }
  round(hood, 0, 0.015, 0, 0.05, cream)
  function towel(x, z, angle, color) {
    const t = group(sand, x, height(x, z) + 0.028, z)
    t.rotation.x = Math.atan(0.765 / (shore(x) - 3.39))
    t.rotation.y = angle
    box(t, 0, 0, 0, 0.83, 0.024, 0.39, color)
    for (const sign of sides)
      for (const stripe of [0.309, 0.365]) box(t, sign * stripe, 0.014, 0, 0.027, 0.009, 0.388, cream)
  }
  towel(-6.48, 4.2, 0.13, "#127887")
  towel(-5.74, 3.71, 0.06, red)
  const pail = group(sand, -5.11, height(-5.11, 4.15), 4.15)
  cylinder(pail, 0, 0.082, 0, 0.083, 0.115, 0.205, "#e65b29")
  cylinder(pail, 0, 0.18, 0, 0.125, 0.125, 0.024, cream)
  cylinder(pail, 0, 0.197, 0, 0.107, 0.107, 0.013, straw)
  rod(pail, [0.02, 0.188, 0], [0.117, 0.426, 0.018], 0.018, "#318995")
  box(pail, 0.117, 0.426, 0.018, 0.093, 0.044, 0.03, "#318995")
  for (let n = 0; n < 4; n++) {
    const x = -4.71 + n * 0.188,
      z = 3.75 + n * 0.117
    oval(sand, x, height(x, z) + 0.01, z, 0.048, 0.021, 0.065, "#c59153")
  }
  merge(sand)
  const icon = texture(128, 128, (ctx) => {
    ctx.fillStyle = "#e84836"
    ctx.strokeStyle = "#fff6df"
    ctx.lineWidth = 7
    const path = new Path2D("M64 114 C-52 43 36 -12 64 32 C92 -12 180 43 64 114Z")
    ctx.stroke(path)
    ctx.fill(path)
  })
  const heart = new Sprite(new SpriteMaterial({ map: icon, depthWrite: false }))
  garden.add(heart)
  heart.scale.setScalar(0.24)
  heart.position.set(0.12, 1.1, 0.14)
  heart.visible = false
  let timer,
    petStart = -Infinity,
    start = -Infinity,
    attention = -Infinity,
    elapsed = Infinity
  return {
    pet() {
      petStart = performance.now()
      heart.visible = true
      clearTimeout(timer)
      timer = setTimeout(() => {
        heart.visible = false
        invalidate()
      }, 1300)
      // A browser with sound disabled still shows the reaction.
      tools.sounds.play("dog")
    },
    activate(key, t, move) {
      tools.sounds.play(key)
      if (!move) return
      if (key === "tractor") start = t
      attention = t
    },
    flight(i) {
      return Math.sin(Math.PI * Math.min(1, Math.max(0, (elapsed - 0.38 - 0.15 * i) / 3.31))) * 1.09
    },
    sets: [field, garden, sand],
    updateNight(night) {
      headlights.intensity = night * 0.83
      for (const s of sparks) s.visible = night > 0.25
    },
    animate(t, night) {
      elapsed = t - start
      const running = elapsed >= 0 && elapsed < 4.6
      const strength = running ? Math.min(1, elapsed * 3, (4.6 - elapsed) * 2) : 0
      tractor.rotation.z = strength * 0.009 * Math.sin(t * 54)
      tractor.position.y = 0.006 + strength * 0.008 * Math.sin(67 * t)
      beacon.rotation.y = elapsed < 5 ? elapsed * 10 : 0
      flash.visible = running
      flash.material.opacity = strength * (0.76 + 0.36 * Math.cos(beacon.rotation.y))
      headlights.intensity = night * 0.83 + strength * (1.33 + night * 0.96)
      fumes.forEach((puff, j) => {
        const age = (elapsed - j * 0.196) % 1
        puff.visible = running && age >= 0
        if (!puff.visible) return
        puff.position.set(0.387 + age * 0.45, 1.56 + age * 0.96, -0.275 + 0.062 * Math.sin(j + age * 3))
        puff.scale.setScalar(0.17 + 0.5 * age)
        puff.material.opacity = 0.48 * (1 - age) * strength
      })
      sparks.forEach((s, j) => {
        s.position.y = 0.35 + 0.18 * Math.sin(1.7 * t + j)
        s.position.z = 0.63 + 0.49 * Math.cos(0.69 * t + j)
        s.material.opacity = night * (0.52 + 0.43 * Math.sin(t * 2.4 + 4 * j))
      })
      swath.rotation.x = 0.115 * Math.sin(1.35 * t)
      const up = Math.max(0, Math.min(1, (t - attention) * 4, (attention + 2.71 - t) * 1.7))
      head.rotation.z = (0.45 + 0.41 * Math.sin(t * 1.25)) * (1 - up) - 0.23 * up
      head.rotation.y = 0.42 + 0.16 * Math.sin(t * 0.76) + 0.52 * up
      head.position.y = 0.79 - 0.165 * Math.max(0, head.rotation.z)
      tail.rotation.x = 0.46 * Math.sin(t * 4) * Math.pow(0.5 + 0.5 * Math.cos(t * 1.3), 3)
      ears.forEach(
        (ear, j) => (ear.rotation.x = (0.5 + 0.5 * Math.sin(t * 2 + j)) ** 8 * 0.56 * Math.sin(18 * t)),
      )
      const turn = Math.max(0, Math.min(1, (elapsed - 0.68) * 3, (3.9 - elapsed) * 1.3))
      dog.rotation.y = -0.58 + 0.86 * turn
      const petAge = (performance.now() - petStart) / 1000
      const joy = heart.visible ? Math.sin(Math.PI * Math.min(1, petAge / 1.3)) : 0
      plume.rotation.x = (0.57 + 0.3 * joy + 0.2 * turn) * Math.sin(t * 7 + joy * 5)
      faceGroup.rotation.z = joy * 0.43
      faceGroup.position.y = 0.565 + joy * 0.058
      faceGroup.rotation.x = 0.15 * Math.sin(t * 1.72)
      faceGroup.rotation.y = -0.45 + 0.23 * Math.sin(t * 1.17)
    },
  }
}

// Two short puppy yips. Shape the harmonics of a sliding pitch with vocal
// resonances and mix in a little breath. No microphone, network or autoplay.
function makeYip(audio) {
  const rate = audio.sampleRate
  const buffer = audio.createBuffer(1, Math.ceil(rate * 0.49), rate)
  const samples = buffer.getChannelData(0)
  for (const [start, duration, pitch, level] of [
    [0, 0.188, 405, 0.098],
    [0.255, 0.221, 445, 0.076],
  ]) {
    let phase = 0,
      breath = 0
    for (let i = 0; i < duration * rate; i++) {
      const u = i / (duration * rate)
      const f =
        pitch *
        (0.87 + 0.57 * Math.sin(3.42 * Math.pow(u, 0.65)) + 0.042 * Math.sin(43 * u) + 0.05 * breath)
      phase += (2 * Math.PI * f) / rate
      const envelope = Math.min(1, u * 19) * Math.pow(1 - u, 1.35)
      breath = 0.54 * breath + 0.46 * (Math.random() * 2 - 1)
      let y = 0.56 * Math.sin(phase) + (0.45 + u * 0.43) * breath
      for (let h = 2; h <= 7; h++) {
        const resonance = (center, width) => Math.exp(-(((h * f - center) / width) ** 2))
        y +=
          Math.sin(phase * h) *
          (1.1 * resonance(1180 - 615 * u, 315) +
            0.55 * resonance(2130 - 894 * u, 440) +
            0.22 * resonance(3180, 360))
      }
      samples[Math.round(start * rate) + i] = level * envelope * y
    }
  }
  return buffer
}
