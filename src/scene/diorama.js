if (!document.body.classList.contains("no-3d")) {
  ;(() => {
    const {
      A: Vector3,
      An: PlaneGeometry,
      Bo,
      Cn,
      Di,
      Do,
      Eo,
      Fo,
      Ge: BasicMaterial,
      Ie,
      Jo,
      Lo,
      Mo: Scene,
      Ne,
      Ot: Color,
      Qe,
      Uo,
      Zo: OrbitControls,
      bo,
      bs: OrthographicCamera,
      cr,
      hr,
      ko,
      li: Group,
      nr,
      on,
      qn,
      rr,
      sr,
      te,
      tn: Mesh,
      ur,
      vo: WebGLRenderer,
      zo,
      $t,
      Bu,
      He,
      Js,
      Ye,
      cc,
      Wo,
    } = window.DioramaKit
    var Kc = 1 / Math.hypot(1, 0.834),
      Qn = 0.47,
      Ds = (i) =>
        Math.abs(i) > 7.5
          ? 0.62 - (Math.abs(i) - 7.5) * 0.834
          : 2.01 - 1.39 * (Math.abs(i) / 7.5) ** 4.5,
      Ar = (i) => Math.atan(Math.sign(i) * 0.834 * Math.min(1, Math.abs(i) / 7.5) ** 3.5),
      Cr = (i) => [-i * Kc, 0, 0.834 * Kc]
    function dd(i, t, e) {
      let [n, , s] = Cr(i)
      return n * (t - i * 7.5) + s * (e - 0.62) + Qn
    }
    var fd = 2.68,
      ra = 9.77
    function carPose(i) {
      let t = ((i * fd + ra) % (ra * 2)) - ra,
        e = Ds(t),
        n = Ar(t),
        s = dd(Math.sign(t) || 1, t, e) > -2.31
      return { x: t, z: e, yaw: n, visible: s }
    }
    var select = (i) => document.querySelector(i),
      vec = (i, t, e) => new Vector3(i, t, e),
      scene = new Scene(),
      camera = new OrthographicCamera(-12, 12, 8, -8, 0.1, 140),
      canvas = select("canvas"),
      renderer = new WebGLRenderer({
        canvas: canvas,
        antialias: !0,
        alpha: !0,
        powerPreference: "high-performance",
      })
    renderer.shadowMap.enabled = !0
    renderer.shadowMap.type = cc
    renderer.shadowMap.autoUpdate = !1
    renderer.shadowMap.needsUpdate = !0
    var PI = Math.PI,
      sin = Math.sin,
      cos = Math.cos,
      abs = Math.abs,
      wc = 726
    function randomBetween(i = 0, t = 1) {
      return ((wc = (wc * 16807) % 2147483647), i + ((t - i) * wc) / 2147483647)
    }
    var choose = (i) => i[Math.floor(randomBetween(0, i.length))],
      $o = new Fo(16775935, 15188401, 1.85),
      $n = new zo(16773082, 2.18)
    scene.add($o, $n)
    $n.position.set(-7, 14, 8)
    $n.castShadow = !0
    Object.assign($n.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 0.1, far: 45 })
    $n.shadow.mapSize.set(2048, 2048)
    $n.shadow.normalBias = 0.018
    $n.shadow.bias = -18e-5
    var ve = (i = scene, t = 0, e = 0, n = 0) => {
        let s = new Group()
        return (i.add(s), s.position.set(t, e, n), s)
      },
      island = ve(),
      landmarks = Array.from({ length: 7 }, () => ve(island)),
      [dx, garage, workshop, grid, lighthouse] = landmarks
    landmarks.forEach((i, t) => (i.userData.stop = t))
    var _r = ["#839646", "#96a643", "#afb651", "#6b9049", "#669059"],
      Mn = ["#ac8272", "#bc9888", "#c8987f", "#d3aa91", "#a59188", "#a67c69"],
      Lc = "#344458",
      jo = "#ffefd0",
      oe = "#364352",
      _i = "#d9422c",
      Cs = "#1255b9",
      We = "#202536",
      Ps = "#9c6342",
      Tc = new Map(),
      Ac = new Map()
    function xr(i, t) {
      return (Ac.has(i) || Ac.set(i, t()), Ac.get(i))
    }
    function fx(i) {
      return i.isMaterial ? i : (Tc.has(i) || Tc.set(i, new ur({ color: i })), Tc.get(i))
    }
    var ki = new hr({ color: "#38556b", roughness: 0.32 }),
      Xu = new BasicMaterial({ color: 16774338 }),
      Yu = new BasicMaterial({ color: 16734002 })
    function addMesh(i, t, e, n = 0, s = 0, r = 0) {
      let o = new Mesh(t, fx(e))
      return (o.position.set(n, s, r), i.add(o), (o.castShadow = o.receiveShadow = !0), o)
    }
    function box(i, t, e, n, s, r, o, a, l = 0) {
      let c = l ? xr([s, r, o, l].join(), () => new Jo(s, r, o, 1, l)) : xr("box", () => new qn()),
        h = addMesh(i, c, a, t, e, n)
      return (l || h.scale.set(s, r, o), h)
    }
    function cylinder(i, t, e, n, s, r, o, a, l = 12) {
      return addMesh(
        i,
        xr("c" + [s, r, o, l].join(), () => new rr(r, s, o, l)),
        a,
        t,
        e,
        n,
      )
    }
    function rock(i, t, e, n, s, r, o, a, l = 0) {
      let c = addMesh(
        i,
        xr("b" + l, () => new Lo(1, l)),
        a,
        t,
        e,
        n,
      )
      return (c.scale.set(s, r, o), (c.rotation.y = randomBetween(0, 6)), c)
    }
    function rod(i, t, e, n, s, r = 7) {
      let o = vec(...e).sub(vec(...t)),
        a = cylinder(i, ...t, n, n, o.length(), s, r)
      return (
        a.position.addScaledVector(o, 0.5),
        a.quaternion.setFromUnitVectors(vec(0, 1, 0), o.normalize()),
        a
      )
    }
    function tube(i, t, e, n) {
      return addMesh(i, new Uo(new sr(t.map((s) => vec(...s))), 20, e, 5), n)
    }
    function Fc(i, t, e) {
      let n = new Ie()
      ;(n.setAttribute("position", new te(t.flat(), 3)), n.computeVertexNormals())
      let s = addMesh(i, n, e)
      return ((s.material.side = He), s)
    }
    function texture(i, t, e) {
      let n = document.createElement("canvas")
      ;((n.width = i), (n.height = t), e(n.getContext("2d")))
      let s = new Eo(n)
      return ((s.colorSpace = Ye), s)
    }
    var Oc = texture(128, 128, (i) => {
        let t = i.createRadialGradient(64, 64, 0, 64, 64, 64)
        ;(t.addColorStop(0, "white"),
          t.addColorStop(0.45, "#ffffff84"),
          t.addColorStop(1, "#ffffff00"),
          (i.fillStyle = t),
          i.fillRect(0, 0, 128, 128))
      }),
      px = new BasicMaterial({ map: Oc, transparent: !0, depthWrite: !1, color: 2889755, opacity: 0.46 })
    function Wi(i, t, e, n, s, r) {
      let o = addMesh(
        i,
        xr("plane", () => new PlaneGeometry()),
        px,
        t,
        e,
        n,
      )
      return (o.scale.set(s, r, 1), (o.rotation.x = -PI / 2), (o.castShadow = !1), o)
    }
    function qu(i, t, e, n, s, r, o, a = "#fff") {
      let l = texture(1024, 160, (h) => {
          ;((h.fillStyle = a),
            (h.textAlign = "center"),
            (h.font = "italic 900 124px Helvetica,Arial"),
            h.fillText(o, 512, 125, 1e3))
        }),
        c = addMesh(
          i,
          new PlaneGeometry(s, r),
          new BasicMaterial({ map: l, transparent: !0, depthWrite: !1 }),
          t,
          e,
          n,
        )
      c.castShadow = !1
    }
    var Zu = [],
      Ju = []
    function glow(i, t, e, n, s, r = 16758860) {
      let o = new bo(new nr({ map: Oc, color: r, transparent: !0, depthWrite: !1, blending: Js }))
      ;(o.position.set(t, e, n), o.scale.set(s, s, 1), i.add(o), Zu.push(o))
      return o
    }
    function lamp(i, t, e, n, s, r, o) {
      let a = new Bo(s, 0, o, 1.6)
      return (a.position.set(t, e, n), i.add(a), Ju.push([a, r]), a)
    }
    box(island, 0, -1.45, -2.3, 20, 0.46, 16, "#735855", 0.15)
    box(island, 0, -1.18, -2.3, 19.96, 0.24, 15.96, "#b48366", 0.07)
    box(island, 0, -0.72, -3.4, 19.94, 0.93, 13.75, "#b98969", 0.12)
    box(island, 0, -0.35, -3.4, 19.98, 0.34, 13.78, "#927254", 0.07)
    box(island, 0, -0.15, -3.4, 20, 0.28, 13.8, "#9faf52", 0.09)
    Wi(scene, 0, -1.95, -2.3, 29, 22).material = new BasicMaterial({
      map: Oc,
      transparent: !0,
      depthWrite: !1,
      color: 4600643,
      opacity: 0.38,
    })
    for (let i = 0; i < 170; i++) {
      let t = randomBetween(-9.9, 9.9),
        e = randomBetween(-1, -0.43)
      i % 2
        ? rock(island, t, e, -10.27, 0.17, 0.07, 0.05, choose(Mn))
        : rock(island, choose([-9.96, 9.96]), e, randomBetween(-10, 3.2), 0.045, 0.07, 0.14, choose(Mn))
    }
    function Cc(i, t, e, n, s, r) {
      let o = (a, l) => [a + sin(Ar(a)) * l, s, Ds(a) + l * cos(Ar(a))]
      Fc(island, [o(i, e), o(i, n), o(t, e), o(i, n), o(t, n), o(t, e)], r)
    }
    for (let i = 0; i < 66; i++) {
      let t = -7.62 + i * 0.231,
        e = t + 0.231
      Cc(t, e, -1.02, 1.02, 0.012, "#545363")
      for (let n of [-1, 1])
        (Cc(t, e, n * 0.97, n * 1.02, 0.022, "#fff4d8"),
          Cc(t, e, n * 1.02, n * 1.19, 0.025, i % 4 < 2 ? "#e6563a" : "#fff1cc"))
    }
    for (let i of [-1, 1]) {
      let t = ve(i < 0 ? lighthouse : grid, i * 7.5, 0, 0.62)
      t.rotation.y = -i * Math.atan(1 / 0.834)
      let e = new Cn()
      ;(e.moveTo(-1.93, -0.08),
        e.lineTo(-1.22, -0.08),
        e.lineTo(-1.22, 0.65),
        e.absarc(0, 0.65, 1.22, PI, 0, !0),
        e.lineTo(1.22, -0.08),
        e.lineTo(1.93, -0.08),
        e.lineTo(1.93, 2.1),
        e.lineTo(-1.93, 2.1),
        addMesh(t, new Di(e, { depth: 1.71, bevelEnabled: !1 }), "#897361", 0, 0, -1.71),
        box(t, 0, 0.92, -1.64, 2.7, 1.98, 0.08, new BasicMaterial({ color: "#111420" })),
        box(t, 0, 0, -0.85, 2.46, 0.025, 1.7, We))
      let n = new Cn()
      ;(n.moveTo(-1.225, 0.01),
        n.lineTo(-1.225, 0.65),
        n.absarc(0, 0.65, 1.225, Math.PI, 0, !0),
        n.lineTo(1.225, 0.01))
      let s = new BasicMaterial({ color: 1579048, side: He })
      addMesh(t, new Do(n), s, 0, 0, -Qn)
      let r = new BasicMaterial({ color: 2631221, side: He }),
        o = n.getPoints(24)
      for (let a = 1; a < o.length; a++) {
        let l = o[a - 1],
          c = o[a],
          h = [l.x, l.y, -Qn],
          d = [c.x, c.y, -Qn],
          u = [l.x, l.y, 0.009],
          f = [c.x, c.y, 0.009]
        Fc(t, [h, d, u, u, d, f], r)
      }
      box(t, 0, 0.008, -Qn / 2, 2.43, 0.014, Qn, s)
      for (let a = 0; a < 13; a++) {
        let l = (a * PI) / 13,
          c = ((a + 1) * PI) / 13 - 0.013,
          h = new Cn()
        ;(h.absarc(0, 0, 1.52, l, c, !1),
          h.absarc(0, 0, 1.21, c, l, !0),
          addMesh(
            t,
            new Di(h, { depth: 0.2, bevelEnabled: !1 }),
            choose(["#d6b9a0", "#c6aa93", "#e3c4a7"]),
            0,
            0.65,
            0,
          ))
      }
      for (let a of [-1, 1])
        for (let l = 0; l < 3; l++)
          box(t, a * 1.37, l * 0.22 + 0.11, 0.095, 0.315, 0.212, 0.23, "#c9ac92", 0.014)
      ;(box(t, 0, 2.06, -0.85, 3.84, 0.24, 1.71, "#95a64d", 0.1),
        box(island, i * 8, 1, -3.27, 3.95, 2.14, 4.77, "#ab8268", 0.16),
        box(island, i * 8, 2.05, -3.26, 3.99, 0.27, 4.83, "#92a64c", 0.08))
      for (let a = 0; a < 35; a++) {
        let l = randomBetween(5.59, 7.26),
          c = randomBetween(-5.25, -1.63)
        rock(
          island,
          i * l,
          randomBetween(0.1, 0.8),
          c,
          randomBetween(0.54, 1),
          randomBetween(0.68, 1.33),
          0.7,
          choose(Mn),
        )
      }
      for (let a = 0; a < 30; a++)
        rock(
          island,
          i * randomBetween(9.11, 9.61),
          randomBetween(0.34, 1.15),
          randomBetween(-0.51, 2.28),
          0.54,
          randomBetween(0.91, 1.35),
          randomBetween(0.43, 0.73),
          choose(Mn),
        )
      for (let a = 0; a < 23; a++)
        rock(
          island,
          i * randomBetween(6.09, 6.53),
          randomBetween(0.41, 1),
          randomBetween(-1.66, -1.29),
          0.55,
          randomBetween(0.85, 1.26),
          0.51,
          choose(Mn),
        )
      for (let a = 0; a < 20; a++)
        rock(
          island,
          i * randomBetween(8.42, 9.46),
          2.09,
          randomBetween(-0.93, 0.97),
          0.56,
          0.23,
          0.44,
          choose(_r),
        )
      ;(box(island, i * 8.8, 2.03, -0.44, 2.26, 0.29, 1.88, "#929e47", 0.12),
        box(island, i * 9.62, 0.96, -0.46, 0.65, 2.02, 1.59, "#ad8972", 0.13))
      for (let a = 0; a < 10; a++)
        rock(
          island,
          i * randomBetween(7.13, 7.4),
          1.39,
          randomBetween(-1.59, -1.19),
          0.59,
          0.84,
          0.53,
          choose(Mn),
        )
      for (let a = 0; a < 26; a++)
        rock(
          island,
          i * randomBetween(8.98, 9.62),
          2.08,
          randomBetween(0.95, 1.89),
          0.38,
          0.22,
          0.32,
          choose(_r),
        )
    }
    for (let i = 0; i < 135; i++) {
      let t = randomBetween(-9.85, 9.85),
        e = randomBetween(3.38, 4.04),
        n = randomBetween(0.24, 0.72),
        s = rock(island, t, -0.38, e, n, n * randomBetween(0.72, 1.4), n * 0.88, choose(Mn))
      s.rotation.z = randomBetween(-0.65, 0.65)
      if (t > -8.72 && t < -3.01) s.removeFromParent()
    }
    for (let i = 0; i < 78; i++) {
      const stone = rock(
        island,
        randomBetween(-9.8, 9.8),
        -0.73,
        randomBetween(3.91, 4.63),
        0.26,
        0.33,
        0.24,
        choose(Mn),
      )
      if (stone.position.x > -8.72 && stone.position.x < -3.01) stone.removeFromParent()
    }
    box(island, 0, -0.985, 4.55, 19.95, 0.47, 2.28, "#167d87", 0.04)
    var Sr = new PlaneGeometry(19.94, 2.42, 112, 18)
    Sr.rotateX(-PI / 2)
    var mx = new hr({ flatShading: !0, roughness: 0.4, vertexColors: !0 }),
      gx = addMesh(scene, Sr, mx, 0, -0.72, 4.47)
    gx.castShadow = !1
    var Bi = Sr.attributes.position,
      $u = []
    for (let i = 0; i < Bi.count; i++) {
      let t = Bi.getZ(i),
        e = new Color("#16919c").lerp(
          new Color("#68e0c5"),
          Math.min(1, randomBetween(0, 0.35) + (0.9 - t) * 0.36),
        )
      $u.push(...e.toArray())
    }
    Sr.setAttribute("color", new te($u, 3))
    var yr = ve()
    for (let i = 0; i < 180; i++) {
      let t = randomBetween(-9.72, 9.72),
        e = randomBetween(4.03, 4.82)
      if (t > -8.69 && t < -3.04) e = beachShore(t) + randomBetween(0.01, 0.17)
      rock(yr, t, 0, e, randomBetween(0.08, 0.34), 0.045, randomBetween(0.04, 0.096), "#e9fff6")
    }
    var Vi = ve(scene, 6.45, -0.69, 5.02)
    cylinder(Vi, 0, 0.08, 0, 0.24, 0.19, 0.2, _i)
    cylinder(Vi, 0, 0.22, 0, 0.17, 0.14, 0.1, jo)
    cylinder(Vi, 0, 0.39, 0, 0.13, 0.055, 0.27, _i)
    cylinder(Vi, 0, 0.58, 0, 0.06, 0.055, 0.12, Yu)
    glow(Vi, 0, 0.6, 0, 0.85, 16726806)
    function house(i, t, e, n, s) {
      let r = ve(i, t, e, n)
      r.scale.setScalar(s)
      let o = new Cn()
      ;(o.moveTo(-1.5, 0),
        o.lineTo(0, 1.3),
        o.lineTo(1.5, 0),
        addMesh(r, new Di(o, { depth: 3, bevelEnabled: !1 }), "#dfc7a3", 0, 1.87, -1.5))
      for (let a of [-1, 1]) {
        box(r, a * 0.84, 2.49, 0, 2.27, 0.13, 3.46, i === workshop ? "#2f4858" : Lc, 0.03).rotation.z =
          -a * 0.714
        for (let l = 1; l < 9; l++)
          box(r, a * (0.19 * l), 3.307 - 0.164 * l, 0, 0.12, 0.042, 3.45, "#46536a").rotation.z =
            -a * 0.714
        for (let l of [-1, 1])
          box(
            r,
            a * 0.83,
            2.49,
            l * 1.74,
            2.32,
            0.12,
            0.09,
            i === workshop ? "#c44d29" : "#213346",
          ).rotation.z = -a * 0.714
        for (let l of [-1, 1])
          (box(r, a * 1.502, 1, l * 0.82, 0.08, 0.97, 0.67, Ps),
            box(r, a * 1.55, 1, l * 0.82, 0.03, 0.83, 0.55, ki),
            box(r, a * 1.58, 1, l * 0.82, 0.04, 0.035, 0.57, jo),
            box(r, a * 1.58, 1, l * 0.82, 0.04, 0.82, 0.035, jo))
      }
      ;((cylinder(r, 0, 3.22, 0, 0.105, 0.105, 3.5, Lc).rotation.x = PI / 2),
        box(r, -0.76, 2.94, -0.88, 0.41, 1.2, 0.44, "#be9375"),
        box(r, -0.76, 3.56, -0.88, 0.48, 0.12, 0.5, "#d4b394"))
      for (let a of [-1, 1]) {
        if (a === 1) continue
        ;(box(r, 0, 0.84, a * 1.52, 2.49, 1.7, 0.09, Ps),
          box(r, 0, 0.83, a * 1.576, 2.31, 1.55, 0.035, ki))
        for (let l = -2; l <= 2; l++) box(r, l * 0.46, 0.84, a * 1.61, 0.046, 1.6, 0.042, oe)
        for (let l of [0.77, 1.38]) box(r, 0, l, a * 1.61, 2.34, 0.04, 0.05, oe)
      }
      for (let a = 0; a < 56; a++) {
        let l = randomBetween(-1.43, 1.43),
          c = randomBetween(0.13, 2.45)
        ;(abs(l) < 1.25 && c < 1.75) ||
          c > 3 - abs(l) * 0.9 ||
          box(r, l, c, i === workshop || c > 1.93 ? 1.508 : -1.508, 0.17, 0.09, 0.025, choose(Mn))
      }
      if (i === workshop)
        for (let a of [-1, 1])
          for (let l of [-0.68, 0.52]) {
            let c = ve(r, a * 0.88, 2.57, l)
            ;((c.rotation.z = -a * 0.714),
              box(c, 0, 0, 0, 0.86, 0.094, 0.59, oe),
              box(c, 0, 0.05, 0, 0.74, 0.033, 0.48, ki),
              box(c, 0, 0.07, 0, 0.74, 0.035, 0.028, oe))
          }
      return (Wi(r, 0, 0.003, 0, 6, 5), r)
    }
    const pitgunRoom = house(workshop, 2.18, 0, -1.59, 1)
    for (let i = 0; i < 7; i++)
      box(workshop, 2.24 + randomBetween(-0.08, 0.08), 0.018, 0.06 + i * 0.1, 1, 0.04, 0.091, "#d8b99a")
    lamp(workshop, 2.18, 1.25, 0.28, 16751667, 3.7, 3.6)
    for (const side of [-1, 1]) glow(workshop, 2.18 + side * 0.74, 1.33, -0.31, 0.91)
    const childhoodHouse = house(lighthouse, -6.98, 2.19, -3.88, 0.56)
    childhoodHouse.rotation.y = 0.32
    var Ue = ve(lighthouse, -8.38, 2.18, -0.21)
    Wi(Ue, 0, 0.02, 0, 3.5, 3.6)
    cylinder(Ue, 0, 0.16, 0, 0.99, 0.92, 0.33, "#bcad9c", 24)
    cylinder(Ue, 0, 1.79, 0, 0.84, 0.575, 3.24, "#fff6df", 28)
    cylinder(Ue, 0, 3.34, 0, 0.61, 0.79, 0.24, jo, 28)
    cylinder(Ue, 0, 3.49, 0, 0.88, 0.88, 0.13, oe, 24)
    for (let i = 0; i < 14; i++) {
      let t = (2 * PI * i) / 14
      rod(Ue, [0.82 * cos(t), 3.53, 0.82 * sin(t)], [0.82 * cos(t), 3.97, 0.82 * sin(t)], 0.022, oe)
    }
    for (let i of [3.74, 3.96]) addMesh(Ue, new cr(0.82, 0.028, 6, 28), oe, 0, i, 0).rotation.x = PI / 2
    cylinder(Ue, 0, 3.7, 0, 0.53, 0.53, 0.41, _i, 16)
    cylinder(Ue, 0, 4.24, 0, 0.43, 0.43, 0.72, Xu)
    for (let i = 0; i < 8; i++)
      rod(
        Ue,
        [0.47 * cos((i * PI) / 4), 3.9, 0.47 * sin((i * PI) / 4)],
        [0.47 * cos((i * PI) / 4), 4.6, 0.47 * sin((i * PI) / 4)],
        0.036,
        oe,
      )
    cylinder(Ue, 0, 4.59, 0, 0.61, 0.59, 0.11, _i, 20)
    cylinder(Ue, 0, 4.84, 0, 0.58, 0.07, 0.44, _i, 20)
    cylinder(Ue, 0, 5.14, 0, 0.045, 0.045, 0.24, oe)
    rock(Ue, 0, 5.29, 0, 0.1, 0.12, 0.1, _i, 1)
    for (let i = 0; i < 4; i++) {
      let t = ve(Ue)
      t.rotation.y = (i * PI) / 2
      for (let e = 0; e < 3; e++) box(t, 0, 0.75 + e, 0.8 - e * 0.08, 0.22, 0.43, 0.04, ki)
    }
    box(Ue, 0, 0.62, 0.82, 0.44, 0.87, 0.12, "#206975", 0.04)
    glow(Ue, 0, 4.26, 0.26, 2.45)
    var beacon = ve(Ue, 0, 4.27, 0),
      zc = new rr(1.52, 0.09, 14, 32, 1, !0)
    zc.translate(0, 7, 0)
    zc.rotateZ(-PI / 2)
    var ju = addMesh(
      beacon,
      zc,
      new on({
        transparent: !0,
        side: He,
        depthWrite: !1,
        blending: Js,
        uniforms: { strength: { value: 0 } },
        vertexShader:
          "varying vec2 tex;void main(){tex=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
        fragmentShader:
          "varying vec2 tex;uniform float strength;void main(){gl_FragColor=vec4(1.,.79,.42,strength*pow(1.-tex.y,2.));}",
      }),
    )
    ju.castShadow = !1
    function pylon(i, t, e, n) {
      let s = ve(grid, i, t, e)
      s.scale.setScalar(n)
      let r = [
        [0, 0.85],
        [1.25, 0.62],
        [2.45, 0.36],
        [3.38, 0.29],
        [4.32, 0.23],
        [5.14, 0.05],
      ]
      for (let o of [-1, 1])
        for (let a of [-1, 1]) {
          box(s, o * 0.85, 0.08, a * 0.85, 0.38, 0.24, 0.38, "#d9c7ac", 0.03)
          for (let l = 1; l < r.length; l++) {
            let [c, h] = r[l - 1],
              [d, u] = r[l]
            ;(rod(s, [o * h, c, a * h], [o * u, d, a * u], 0.041, oe),
              rod(s, [o * h, c, a * h], [-o * u, d, a * u], 0.025, "#637281"),
              rod(s, [o * h, c, a * h], [o * u, d, -a * u], 0.025, "#637281"),
              rod(s, [o * u, d, a * u], [-o * u, d, a * u], 0.023, oe),
              rod(s, [o * u, d, a * u], [o * u, d, -a * u], 0.023, oe))
          }
        }
      for (let o of [-1, 1])
        for (let a of [3.22, 4.3]) {
          rod(s, [0, a, 0], [o * 1.42, a, 0], 0.045, oe)
          for (let l of [-1, 1]) rod(s, [o * 1.42, a, 0], [0, a + 0.57, 0.21 * l], 0.032, oe)
          rod(s, [o * 1.38, a, 0], [o * 1.38, a - 0.59, 0], 0.028, oe)
          for (let l = 1; l < 6; l++)
            cylinder(s, o * 1.38, a - l * 0.1, 0, 0.108, 0.087, 0.067, "#23989c", 9)
        }
      return (rock(s, 0, 5.18, 0, 0.071, 0.071, 0.071, Yu), glow(s, 0, 5.2, 0, 0.58, 16725262), s)
    }
    const powerLines = []
    var xx = pylon(8.48, 2.19, -0.46, 1),
      yx = pylon(4.43, 0, -4.48, 0.81)
    for (let i of [-1, 1])
      for (let t of [2.63, 3.71]) {
        let e = xx.localToWorld(vec(1.38 * i, t, 0)),
          n = yx.localToWorld(vec(1.38 * i, t, 0))
        const cable = tube(
          grid,
          [
            e.toArray(),
            e
              .clone()
              .lerp(n, 0.55)
              .add(vec(0, -0.89, 0))
              .toArray(),
            n.toArray(),
          ],
          0.018,
          oe,
        )
        powerLines.push(cable.geometry.parameters.path)
      }
    for (let i = 0; i < 2; i++) {
      let t = 7.22 + i * 1.34
      box(grid, t, 2.68, -3.85, 1.05, 1, 1.32, "#647885", 0.04)
      for (let e = 0; e < 8; e++)
        box(grid, t - 0.44 + e * 0.12, 2.63, -3.15, 0.065, 0.67, 0.14, "#425662")
      for (let e of [-1, 0, 1]) cylinder(grid, t + e * 0.32, 3.36, -3.9, 0.078, 0.072, 0.42, oe)
    }
    for (let i = 0; i < 14; i++) cylinder(grid, 6.34 + 0.25 * i, 2.54, -2.76, 0.018, 0.018, 0.76, oe)
    for (let i = 0; i < 4; i++) box(grid, 7.94, 2.36 + i * 0.18, -2.76, 3.3, 0.021, 0.021, oe)
    var ye = ve(garage, -2.18, 0, -1.43)
    for (let i of [-1, 1]) {
      box(ye, i * 1.11, 1, -1.445, 1.64, 1.56, 0.08, Lc)
      for (let t = 0; t < 8; t++)
        box(ye, i * 1.11, 0.33 + t * 0.19, -1.495, 1.55, 0.169, 0.033, "#788b96")
      box(ye, i * 1.11, 1.44, -1.53, 1.46, 0.13, 0.037, ki)
    }
    box(ye, 0, 0.05, 0, 4.48, 0.1, 2.99, "#aeaaa5")
    box(ye, 0, 1.04, -1.31, 4.46, 2.09, 0.23, "#ceccbf")
    for (let i of [-1, 1])
      (box(ye, 2.12 * i, 1, 0, 0.22, 2, 2.83, "#d6cdbc"),
        box(ye, 2.19 * i, 0.38, 0, 0.16, 0.33, 2.84, Cs))
    box(ye, 0, 2.02, 0, 4.73, 0.43, 3.03, Cs, 0.04)
    box(ye, 0, 2.23, 0, 4.78, 0.072, 3.08, "#bfc8cc", 0.021)
    for (let i = -6; i <= 6; i++) box(ye, i * 0.35, 2.28, 0, 0.026, 0.038, 3, "#dee1dc")
    qu(ye, 0, 2.023, 1.523, 1.96, 0.3, "A L P I N E")
    for (let i of [-1, 0, 1]) box(ye, i * 1.42, 1.79, 0.85, 1.19, 0.059, 0.11, Xu)
    for (let i = 0; i < 2; i++)
      for (let t = 0; t < 4 - i; t++)
        cylinder(ye, -1.69 + i * 0.56, 0.225 + 0.24 * t, 0.82, 0.274, 0.274, 0.22, We, 18)
    box(ye, -0.48, 0.53, 0.72, 0.63, 0.84, 0.63, "#ffc32a", 0.028)
    for (let i = 0; i < 5; i++) box(ye, -0.48, 0.24 + 0.14 * i, 1.04, 0.55, 0.036, 0.028, Ps)
    box(ye, 0.96, 0.69, 0.71, 2.06, 0.12, 0.82, "#94979c")
    for (let i of [0, 1]) box(ye, 0.08 + 1.78 * i, 0.39, 0.74, 0.12, 0.68, 0.58, oe)
    var kc = texture(768, 192, () => {}),
      fi = kc.image.getContext("2d"),
      vx = new BasicMaterial({ map: kc })
    for (let i = 0; i < 3; i++) {
      ;(box(ye, 0.29 + 0.66 * i, 1.14, 0.67, 0.642, 0.53, 0.12, We),
        box(ye, 0.29 + 0.66 * i, 0.88, 0.67, 0.09, 0.22, 0.09, oe))
      let t = new PlaneGeometry(0.59, 0.46),
        e = t.attributes.uv
      for (let n = 0; n < e.count; n++) e.setX(n, (e.getX(n) + i) / 3)
      addMesh(ye, t, vx, 0.29 + 0.66 * i, 1.14, 0.741)
    }
    lamp(ye, 0.06, 1.38, 1.26, 9625599, 4.4, 4)
    Wi(ye, 0, 0.11, 0, 6, 4)
    function drawTelemetry(i) {
      ;((fi.fillStyle = "#04223b"), fi.fillRect(0, 0, 768, 192), (fi.lineWidth = 4))
      for (let t = 0; t < 3; t++) {
        ;((fi.strokeStyle = ["#43d8ff", "#f9faf8", "#5efaa3"][t]), fi.beginPath())
        for (let e = 0; e < 242; e += 4) {
          let n = i * 5 + e * 0.065
          if (t === 1) {
            let s = (e * PI) / 120
            fi.lineTo(384 + 92 * sin(s), 99 + 51 * cos(s) + 16 * sin(3 * s))
          } else fi.lineTo(6 + 256 * t + e, 93 + 45 * sin(n + t) + 23 * cos(n * 2.7))
        }
        fi.stroke()
      }
      kc.needsUpdate = !0
    }
    function ia(i, t, e, n) {
      let s = ve(island, i, t, e)
      ;(s.scale.setScalar(n),
        rod(s, [0, 0, 0], [0.21, 1.2, 0], 0.135, Ps),
        rod(s, [0.21, 1.17, 0], [-0.32, 2.24, 0], 0.105, Ps))
      for (let r = 0; r < 11; r++) {
        let o = randomBetween(-1.44, 0.98),
          a = randomBetween(-0.66, 0.66),
          l = 2.54 - 0.35 * abs(o) + randomBetween(-0.25, 0.17)
        ;(rod(s, [0.11, 1.37, 0], [o, l, a], 0.062, "#804c31"),
          rock(s, o, l, a, 0.76, 0.44, 0.7, choose(["#376846", "#557638", "#608632", "#678d39"]), 1),
          rock(s, o - 0.13, l + 0.29, a, 0.59, 0.28, 0.54, choose(_r), 1))
      }
    }
    ia(-5.12, 0, -2.17, 0.87)
    ia(-9.38, 2.2, -4.6, 0.54)
    ia(5.26, 0, -6.38, 0.75)
    ia(5.21, 0, -5.48, 0.65)
    // Sheltered pasture, between two small stands of trees.
    ia(-8.48, 0, -8.47, 1.11)
    ia(-6.47, 0, -8.65, 0.84)
    ia(5.55, 0, -8.91, 1.16)
    ia(7.01, 0, -7.38, 0.9)
    ia(8.53, 0, -8.85, 0.81)
    function plant(i, t, e, n, s) {
      rock(island, i, t + 0.23 * n, e, 0.45 * n, 0.38 * n, 0.44 * n, choose(_r), 1)
      for (let r = 0; r < 13; r++) {
        let o = randomBetween(0, 6.28),
          a = randomBetween(0.07, 0.43) * n,
          l = randomBetween(0.08, 0.17) * n
        rock(island, i + a * sin(o), t + 0.59 * n - a * 0.58, e + a * cos(o), l, l, l, choose(s))
      }
    }
    for (let i = 0; i < 68; i++) {
      let t = choose([-1, 1]),
        e = i < 35,
        n = i >= 48,
        s = e
          ? t * randomBetween(4.03, 6.35)
          : n
            ? t * randomBetween(8.74, 9.5)
            : randomBetween(-6.94, 6.94),
        r = e ? randomBetween(-1.18, -0.42) : n ? randomBetween(0.9, 1.68) : randomBetween(3.1, 3.39)
      plant(
        s,
        n ? 2.18 : 0,
        r,
        e || n ? randomBetween(0.45, 0.97) : randomBetween(0.18, 0.36),
        choose([
          ["#ffb71e", "#ffd532"],
          ["#ffdc2e", "#ffae17"],
          ["#827ae3", "#b1baf9"],
          ["#ed719b", "#faacc9"],
        ]),
      )
    }
    for (let i = 0; i < 20; i++)
      plant(randomBetween(-5.02, 5.4), 0, randomBetween(-5.25, -4.2), randomBetween(0.6, 1.4), [
        "#ffd12e",
        "#f1a919",
      ])
    for (let i = 0; i < 28; i++)
      for (let t = 0; t < 3; t++)
        box(
          island,
          -5.23 + i * 0.382 + t * 0.062,
          0.077 + t * 0.14,
          -5.48,
          0.38,
          0.146,
          0.21,
          choose(Mn),
          0.034,
        )
    for (let i of [-1, 1])
      for (let t = 0; t < 8; t++)
        box(island, i * (8.12 + 0.202 * t), 2.31, 0.73 + t * 0.124, 0.31, 0.32, 0.26, choose(Mn), 0.055)
    for (let i = 0; i < 165; i++) {
      let t = randomBetween(-6.15, 6.15),
        e = Ds(t) + choose([-1, 1]) * randomBetween(1.23, 1.56)
      for (let n = -1; n < 2; n++)
        cylinder(
          island,
          t + n * 0.05,
          0.05,
          e,
          0.034,
          0,
          randomBetween(0.095, 0.22),
          choose(_r),
          4,
        ).rotation.z = -n * 0.29
    }
    var car = ve(dx),
      chassis = ve(car),
      wheels = [],
      gi = "#0655d9",
      Rc = "#24b9fc"
    Wi(car, 0, 0.016, 0, 4.6, 1.69)
    box(chassis, -0.23, 0.155, 0, 2, 0.102, 1.03, "#112032", 0.035)
    box(chassis, -0.24, 0.35, 0, 1.82, 0.36, 0.75, gi, 0.12)
    for (let i of [-1, 1]) {
      ;(box(chassis, -0.22, 0.345, i * 0.36, 1.12, 0.297, 0.32, gi, 0.079),
        box(chassis, 0.25, 0.358, i * 0.37, 0.14, 0.18, 0.254, We, 0.025),
        box(chassis, -0.27, 0.424, i * 0.516, 0.7, 0.045, 0.02, Rc),
        box(chassis, -1.28, 0.54, i * 0.536, 0.42, 0.46, 0.049, Cs, 0.02),
        box(chassis, 1.39, 0.154, i * 0.59, 0.32, 0.19, 0.041, gi),
        (box(chassis, 1.31, 0.158, i * 0.338, 0.216, 0.055, 0.54, Cs).rotation.z = -0.15),
        box(chassis, 1.32, 0.186, i * 0.34, 0.09, 0.034, 0.52, Rc),
        rod(chassis, [0.37, 0.52, i * 0.153], [0.36, 0.59, i * 0.367], 0.018, oe),
        box(chassis, 0.36, 0.59, i * 0.38, 0.12, 0.065, 0.09, Cs))
      for (let t of [-1, 1]) {
        let e = t * 0.987,
          n = i * 0.52
        for (let o of [0.16, 0.34])
          for (let a of [-1, 1]) rod(chassis, [e, o, n], [e + 0.24 * a, o, i * 0.12], 0.021, We)
        let s = ve(car, e, 0.292, n)
        wheels.push(s)
        let r = t < 0 ? 0.34 : 0.278
        ;((cylinder(s, 0, 0, 0, 0.28, 0.28, r, "#1a1c25", 28).rotation.x = PI / 2),
          (cylinder(s, 0, 0, (i * r) / 2, 0.159, 0.159, 0.018, "#3c4250", 20).rotation.x = PI / 2),
          addMesh(s, new cr(0.222, 0.008, 6, 28), "#f1c54c", 0, 0, i * (r / 2 + 0.004)))
        for (let o = 0; o < 5; o++)
          box(s, 0, 0, i * (r / 2 + 0.015), 0.021, 0.258, 0.024, We).rotation.z = o * 0.63
        cylinder(s, 0, 0, i * (r / 2 + 0.03), 0.048, 0.048, 0.048, i > 0 ? _i : Rc).rotation.x = PI / 2
      }
    }
    box(chassis, 1.461, 0.095, 0, 0.23, 0.05, 1.22, We)
    box(chassis, -1.29, 0.725, 0, 0.37, 0.073, 1.08, gi).rotation.z = 0.09
    box(chassis, -1.297, 0.64, 0, 0.29, 0.058, 1.08, We)
    box(chassis, -1.28, 0.408, 0, 0.074, 0.53, 0.055, oe)
    cylinder(chassis, 0.91, 0.327, 0, 0.224, 0.081, 1.17, gi, 10).rotation.z = -1.77
    rock(chassis, -0.586, 0.485, 0, 0.606, 0.29, 0.24, Cs, 2)
    box(chassis, -0.39, 0.693, 0, 0.37, 0.18, 0.22, gi, 0.051)
    box(chassis, -0.192, 0.714, 0, 0.033, 0.117, 0.145, We)
    rock(chassis, 0.025, 0.54, 0, 0.295, 0.113, 0.199, We, 1)
    rock(chassis, -0.033, 0.626, 0, 0.148, 0.165, 0.148, "#ffb328", 2)
    rock(chassis, 0.027, 0.654, 0, 0.127, 0.058, 0.138, "#17233c", 2)
    tube(
      chassis,
      [
        [-0.225, 0.57, -0.21],
        [0.066, 0.728, -0.194],
        [0.281, 0.699, 0],
        [0.066, 0.728, 0.194],
        [-0.225, 0.57, 0.21],
      ],
      0.023,
      gi,
    )
    rod(chassis, [0.28, 0.68, 0], [0.36, 0.49, 0], 0.017, gi)
    for (let i of [-1, 1]) {
      for (let t = 0; t < 34; t++) {
        let e = i * randomBetween(6.92, 9.66),
          n = randomBetween(2.71, 3.36)
        n > Ds(e) + 1.32 &&
          plant(
            e,
            0,
            n,
            randomBetween(0.26, 0.59),
            choose([
              ["#d7a920", "#ffca22"],
              ["#cfa0e0", "#8f93fa"],
            ]),
          )
      }
      for (let t = 0; t < 12; t++) {
        let e = -5.32 + t * 0.465
        if ((cylinder(island, i * 9.77, 2.41, e, 0.045, 0.045, 0.49, Ps), t !== 11))
          for (let n of [2.34, 2.54]) box(island, i * 9.77, n, e + 0.23, 0.054, 0.046, 0.47, "#cc9e66")
      }
      for (let t = 0; t < 19; t++) {
        let e = i * randomBetween(6.39, 9.44)
        plant(e, 2.18, -5.28, randomBetween(0.39, 0.76), ["#ffc54e", "#ed9d1d"])
      }
    }
    for (let i = 0; i < 17; i++)
      plant(randomBetween(-6.04, -4.65), 0, randomBetween(-0.69, 0.11), randomBetween(0.55, 0.93), [
        "#568ecc",
        "#9ba7f5",
        "#ce9cd6",
      ])
    for (let i = 0; i < 5; i++)
      box(garage, -2.95 + i * 0.47, 0.023, 0.35, 0.41, 0.042, 0.29, "#d5b392", 0.035)
    for (let i = 0; i < 6; i++)
      box(workshop, 2.15 + i * 0.35, 0.017, 0.69, 0.31, 0.031, 0.283, "#d0a98a", 0.022)
    var td = []
    for (let i = 0; i < 3; i++) {
      let t = ve(),
        e = []
      for (let n of [-1, 1]) {
        let s = ve(t)
        ;((s.scale.z = n),
          Fc(
            s,
            [
              [0, 0, 0],
              [0.06, 0.105, 0.28],
              [-0.09, 0.115, 0.28],
              [-0.09, 0.115, 0.28],
              [0.06, 0.105, 0.28],
              [-0.18, 0.02, 0.59],
              [-0.08, 0, 0],
              [0, 0, 0],
              [-0.09, 0.115, 0.28],
            ],
            "#fffcee",
          ),
          e.push(s))
      }
      ;(rock(t, 0, 0, 0, 0.155, 0.045, 0.06, "#fffbef"), td.push({ g: t, wings: e }))
    }
    var br = ve(landmarks[5], -5.46, 0, 0.02)
    br.rotation.y = 0.12
    cylinder(br, 0, 1.04, 0, 0.068, 0.061, 2.08, "#82543d")
    cylinder(br, 0, 2.09, 0, 0.09, 0.01, 0.13, "#d7a858")
    for (let [i, t, e, n] of [
      [1, 1.77, "#ba442d", "\u4E0A\u6D77  SHANGHAI"],
      [-1, 1.31, "#116163", "PARIS"],
    ]) {
      let s = i > 0 ? 1.43 : 1.08,
        r = ve(br, 0.08 * i, t, 0.085),
        o = new Cn()
      ;(o.moveTo(-i * s * 0.5, 0.184),
        o.lineTo(i * s * 0.5, 0.184),
        o.lineTo(i * (s * 0.5 + 0.215), 0),
        o.lineTo(i * s * 0.5, -0.184),
        o.lineTo(-i * s * 0.5, -0.184),
        o.closePath(),
        addMesh(
          r,
          new Di(o, {
            depth: 0.079,
            bevelEnabled: !0,
            bevelSize: 0.017,
            bevelThickness: 0.01,
            bevelSegments: 1,
          }),
          e,
        ))
      let a = texture(640, 160, (l) => {
        ;((l.font = "bold " + (i > 0 ? 76 : 96) + 'px "Helvetica Neue","PingFang SC",sans-serif'),
          (l.textAlign = "center"),
          (l.textBaseline = "middle"),
          (l.fillStyle = "#fff7dd"),
          l.fillText(n, 320, 84, 604),
          (l.strokeStyle = "#ffeabb"),
          (l.lineWidth = 6),
          l.strokeRect(4, 4, 632, 152))
      })
      for (let l of [-1, 1]) {
        let c = addMesh(
          r,
          new PlaneGeometry(s - 0.034, 0.337),
          new BasicMaterial({ map: a, transparent: !0 }),
          0,
          0,
          l > 0 ? 0.095 : -0.016,
        )
        ;((c.rotation.y = l > 0 ? 0 : PI), (c.castShadow = !1))
      }
    }
    Wi(br, 0, 0.009, 0, 1, 0.65)
    const photoX = -3.98,
      photoZ = 4.11
    const cameraScale = 0.79
    var cn = ve(landmarks[6], photoX, sandHeight(photoX, photoZ), photoZ)
    cn.scale.setScalar(cameraScale)
    cn.rotation.y = -0.53
    for (let i = 0; i < 3; i++) {
      let t = cos((i * 2 * PI) / 3 + 0.49),
        e = sin((i * 2 * PI) / 3 + 0.49)
      // Each foot meets the actual slope of the sand, keeping the camera level.
      const foot = vec(t * 0.43, 0, e * 0.43)
        .applyEuler(cn.rotation)
        .multiplyScalar(cameraScale)
      const footY = (sandHeight(photoX + foot.x, photoZ + foot.z) - cn.position.y) / cameraScale
      ;(rod(cn, [t * 0.43, footY - 0.018, e * 0.43], [t * 0.046, 1.13, e * 0.046], 0.035, We),
        rod(cn, [t * 0.32, 0.32 + footY * 0.72, e * 0.32], [t * 0.046, 1.13, e * 0.046], 0.043, oe))
    }
    cylinder(cn, 0, 1.17, 0, 0.124, 0.103, 0.19, We)
    box(cn, 0, 1.48, 0, 0.82, 0.48, 0.29, "#222939", 0.035)
    box(cn, 0, 1.69, 0, 0.85, 0.103, 0.316, "#a8b5b8", 0.025)
    box(cn, 0.22, 1.68, 0.164, 0.145, 0.078, 0.021, We)
    box(cn, 0, 1.47, -0.15, 0.58, 0.31, 0.022, "#365476")
    for (let [i, t, e, n] of [
      [0.224, 0.216, 0.173, oe],
      [0.329, 0.209, 0.123, We],
      [0.395, 0.184, 0.022, "#acbac4"],
      [0.412, 0.156, 0.023, We],
      [0.427, 0.111, 0.014, "#1b687d"],
    ])
      cylinder(cn, -0.063, 1.475, i, t, t, e, n, 28).rotation.x = PI / 2
    cylinder(cn, -0.26, 1.786, 0.018, 0.085, 0.085, 0.088, oe)
    tube(
      cn,
      [
        [-0.389, 1.58, 0],
        [-0.49, 1.22, 0],
        [-0.27, 0.95, 0],
        [0.399, 1.52, 0],
      ],
      0.018,
      _i,
    )

    var Sx = new ur({ vertexColors: !0, side: He })
    function mergeStaticMeshes(i, t = []) {
      i.updateWorldMatrix(!0, !0)
      let e = i.matrixWorld.clone().invert(),
        n = new Map()
      function s(r) {
        if (!t.includes(r))
          if (r.isMesh && !r.material.transparent) {
            let o = r.geometry.index ? r.geometry.toNonIndexed() : r.geometry.clone()
            o.applyMatrix4(e.clone().multiply(r.matrixWorld))
            let a = r.material
            if (a.isMeshLambertMaterial) {
              let l = new Float32Array(o.attributes.position.count * 3)
              for (let c = 0; c < l.length; c += 3) a.color.toArray(l, c)
              ;(o.setAttribute("color", new Ne(l, 3)), o.deleteAttribute("uv"), (a = Sx))
            }
            ;(n.has(a) || n.set(a, []), n.get(a).push(o), r.removeFromParent())
          } else for (let o of [...r.children]) s(o)
      }
      s(i)
      for (let [r, o] of n) (addMesh(i, Bu(o), r), o.forEach((a) => a.dispose()))
    }
    const tools = {
      island,
      group: ve,
      box,
      cylinder,
      rod,
      tube,
      pointLight: (color, distance) => new Bo(color, 0, distance, 1.6),
      softSpot: Oc,
      Sprite: bo,
      SpriteMaterial: nr,
      invalidate: () => {
        dirty = true
      },
      lamp,
      lettering: qu,
      glow,
      shadow: Wi,
      merge: mergeStaticMeshes,
      face: Fc,
      random: randomBetween,
      choose,
      texture,
      addMesh,
      PlaneGeometry,
      BasicMaterial,
      // Unlike the original rock helper, keep the long axis of an ellipsoid aligned.
      oval(parent, x, y, z, rx, ry, rz, color, level = 1) {
        const mesh = rock(parent, x, y, z, rx, ry, rz, color, level)
        mesh.rotation.y = 0
        return mesh
      },
    }
    const sounds = createMemorySounds()
    const countryside = buildCountryside({ ...tools, sounds })
    const cottage = buildCottage(childhoodHouse, tools)
    const drawReplay = buildWorkshop(pitgunRoom, tools)
    mergeStaticMeshes(island, [...landmarks, ...countryside.sets])
    mergeStaticMeshes(landmarks[5])
    mergeStaticMeshes(landmarks[6])
    mergeStaticMeshes(garage)
    mergeStaticMeshes(grid)
    mergeStaticMeshes(lighthouse, [beacon, childhoodHouse])
    mergeStaticMeshes(workshop)
    mergeStaticMeshes(chassis)
    wheels.forEach((i) => mergeStaticMeshes(i))
    mergeStaticMeshes(yr)
    renderer.localClippingEnabled = !0
    var As = [-1, 1].map((i) =>
        new Qe().setFromNormalAndCoplanarPoint(
          vec(...Cr(i)),
          vec(i * 7.5, 0, 0.62).addScaledVector(vec(...Cr(i)), -Qn + 0.004),
        ),
      ),
      Pc = new Map()
    car.traverse((i) => {
      if (((i.castShadow = !1), !i.isMesh)) return
      let t = i.material
      if (!Pc.has(t)) {
        let e = t.clone()
        ;((e.clippingPlanes = As),
          e.transparent ||
            (e.onBeforeCompile = (n) => {
              ;((n.uniforms.boreA = { value: new $t(...As[0].normal.toArray(), As[0].constant) }),
                (n.uniforms.boreB = { value: new $t(...As[1].normal.toArray(), As[1].constant) }),
                (n.vertexShader =
                  `uniform vec4 boreA,boreB; varying float clearance;
` +
                  n.vertexShader.replace(
                    "#include <project_vertex>",
                    `#include <project_vertex>
    vec4 trackPos=modelMatrix*vec4(transformed,1.);
    clearance=min(dot(boreA,trackPos),dot(boreB,trackPos));`,
                  )),
                (n.fragmentShader =
                  `varying float clearance;
` +
                  n.fragmentShader.replace(
                    "#include <colorspace_fragment>",
                    `#include <colorspace_fragment>
    gl_FragColor.rgb=mix(vec3(24.,24.,40.)/255.,gl_FragColor.rgb,smoothstep(.0,.77,clearance));`,
                  )))
            }),
          Pc.set(t, e))
      }
      i.material = Pc.get(t)
    })
    yr.traverse((i) => (i.castShadow = !1))
    // Follow the same Catmull-Rom curves as the wires, after the static meshes have been merged.
    const pulses = powerLines.map((path, index) => {
      const light = new bo(
        new nr({
          map: Oc,
          transparent: true,
          depthWrite: false,
          color: index % 2 ? "#fff5be" : "#80fff1",
          blending: Js,
        }),
      )
      light.scale.setScalar(0.38)
      grid.add(light)
      return { path, light }
    })
    var controls = new OrbitControls(camera, canvas)
    controls.enableDamping = !0
    controls.dampingFactor = 0.1
    controls.enablePan = !0
    controls.panSpeed = 0.65
    controls.minPolarAngle = 0.44
    controls.maxPolarAngle = 1.47
    controls.minZoom = 0.68
    controls.maxZoom = 3.1
    controls.autoRotateSpeed = 0.86
    var zu = vec(0, 1.26, -1.45)
    function resize() {
      let i = innerWidth,
        t = innerHeight,
        e = i / t,
        n = Math.max(i < 710 && e < 0.85 ? 22.6 : 24.12, 18.3 * e)
      ;(Object.assign(camera, { left: -n / 2, right: n / 2, top: n / e / 2, bottom: -n / e / 2 }),
        renderer.setPixelRatio(Math.min(devicePixelRatio, 2)),
        renderer.setSize(i, t, !1),
        camera.updateProjectionMatrix())
    }
    function resetView() {
      ;((controls.enableDamping = !1),
        controls.update(0),
        (controls.enableDamping = !0),
        controls.target.copy(zu),
        camera.position.copy(zu).add(vec(4.3, 19.8, 33)),
        (camera.zoom = 1),
        camera.updateProjectionMatrix(),
        controls.update())
    }
    resize()
    resetView()
    addEventListener("resize", resize)
    lamp(grid, 7.8, 3.7, -2.46, 16758873, 5.9, 4)
    lamp(island, -7.11, 2.94, 0.26, 16754261, 3, 4)
    var animating = !matchMedia("(prefers-reduced-motion: reduce)").matches,
      pinsShown = !0,
      Hc = (i, t) => select(i).setAttribute("aria-pressed", t)
    function rotate(i) {
      ;((controls.autoRotate = i), Hc("#orbit", i))
    }
    controls.addEventListener("start", () => rotate(!1))
    select("#orbit").onclick = () => rotate(!controls.autoRotate)
    select("#home").onclick = () => {
      ;(rotate(!1), resetView())
    }
    select("#pins").onclick = () => {
      ;((pinsShown = !pinsShown), Hc("#pins", pinsShown))
    }
    function id() {
      ;(Hc("#pause", !animating),
        (select("#pause").title = animating ? site.labels.pause : site.labels.resume),
        select("#pause").setAttribute("aria-label", select("#pause").title))
    }
    id()
    select("#pause").onclick = () => {
      ;((animating = !animating), id(), animating || rotate(!1))
    }
    let takingPhoto = false,
      initialView,
      activeView
    const views = {
      // Target, minimum field of view in world units, camera offset.
      farm: [[-0.81, 0.54, -8.24], 9.38, 5.82, [-1, 24, 33]],
      house: [[-6.65, 2.66, -2.91], 2.02, 1.94, [11, 6, 33]],
      garden: [[-6.85, 2.58, -0.4], 2.75, 2.55, [7, 9, 33]],
      beach: [[-5.9, -0.02, 4.3], 7, 4.8, [3, 24, 33]],
      garage: [[2.18, 1.48, -0.35], 4.45, 4.7, [3, 6, 33]],
    }
    const actions = select("#actions")
    const objects = { tractor: "farm", cow: "farm", modem: "house", tv: "house" }
    const roots = () => {
      if (takingPhoto) endPhoto()
      site.show(7)
    }
    function interact(key) {
      if (key === "roots") return roots()
      if (key === "tractor" || key === "cow") countryside.activate(key, time, animating)
      else if (key === "modem" || key === "tv") {
        cottage.play(key, time, animating)
        sounds.play(key)
      } else return
      select("#framing").textContent = site.labels.captions[key]
      dirty = true
    }
    function offerActions(name) {
      actions.replaceChildren()
      actions.hidden = name !== "farm" && name !== "house"
      if (actions.hidden) return
      for (const key of [...Object.keys(objects).filter((k) => objects[k] === name), "roots"]) {
        const button = document.createElement("button")
        button.dataset.action = key
        button.textContent =
          key === "roots" ? site.stops[7].name + " ↗" : site.labels.actions[key] + " ♪"
        button.onclick = () => interact(key)
        actions.append(button)
      }
    }
    const picker = select("#views")
    picker.setAttribute("aria-label", site.labels.views.title)
    for (const name of Object.keys(views)) {
      const button = document.createElement("button")
      button.dataset.view = name
      button.textContent = site.labels.views[name]
      button.onclick = () => framePhoto(name)
      picker.append(button)
    }
    function selectView(name) {
      activeView = name
      offerActions(name)
      if (name || !takingPhoto) cottage.open(name === "house")
      canvas.style.cursor = "grab"
      petButton.hidden = name !== "garden"
      const caption = select("#framing")
      caption.classList.toggle("caption", !!name)
      caption.textContent = name ? site.labels.captions[name] : site.labels.framing
      for (const button of picker.children)
        button.setAttribute("aria-pressed", button.dataset.view === name)
    }
    function framePhoto(name) {
      if (name !== activeView) sounds.stop()
      const [target, width, height, offset] = views[name]
      selectView(name)
      // Flush any remaining drag before changing the camera.
      controls.enableDamping = false
      controls.update(0)
      controls.enableDamping = true
      controls.target.set(...target)
      camera.position.copy(controls.target).add(vec(...offset))
      camera.zoom = Math.min(
        controls.maxZoom,
        (camera.right - camera.left) / width,
        (camera.top - camera.bottom) / height,
      )
      camera.updateProjectionMatrix()
      controls.update(0)
      dirty = true
    }
    controls.addEventListener("start", () => {
      if (activeView && !objectPointer) selectView()
    })
    addEventListener("resize", () => {
      if (activeView) framePhoto(activeView)
    })
    window.startPhoto = (name) => {
      site.camera.restore(true)
      select("dialog").close()
      rotate(false)
      initialView = {
        position: camera.position.clone(),
        target: controls.target.clone(),
        zoom: camera.zoom,
        maxZoom: controls.maxZoom,
      }
      controls.maxZoom = 12
      takingPhoto = true
      document.body.classList.add("shooting")
      select("#finder").hidden = false
      if (name) {
        framePhoto(objects[name] || name)
        if (objects[name]) interact(name)
      } else selectView()
      select("#save").focus()
    }
    function endPhoto() {
      if (!takingPhoto) return
      takingPhoto = false
      sounds.stop()
      selectView()
      document.body.classList.remove("shooting")
      select("#finder").hidden = true
      controls.enableDamping = false
      controls.update(0)
      controls.enableDamping = true
      controls.maxZoom = initialView.maxZoom
      controls.target.copy(initialView.target)
      camera.position.copy(initialView.position)
      camera.zoom = initialView.zoom
      camera.updateProjectionMatrix()
      controls.update(0)
      dirty = true
      select(".exp").focus()
    }
    select("#exit").onclick = endPhoto
    addEventListener("keydown", (i) => {
      if (i.key === "Escape") endPhoto()
    })
    select("#save").onclick = () => {
      let i = document.createElement("canvas"),
        t = (i.width = canvas.width),
        e = (i.height = canvas.height),
        n = i.getContext("2d")
      function s(o) {
        let a = n.createLinearGradient(0, 0, 0, e)
        for (let [l, c] of o) a.addColorStop(l, c)
        ;((n.fillStyle = a), n.fillRect(0, 0, t, e))
      }
      if (
        (s([
          [0, "#a9cde3"],
          [0.47, "#e0e8ec"],
          [0.88, "#ffe6ce"],
          [1, "#fce6da"],
        ]),
        night > 0)
      ) {
        ;((n.globalAlpha = night),
          s([
            [0, "#081935"],
            [0.48, "#203252"],
            [0.85, "#535779"],
            [1, "#666383"],
          ]),
          (n.fillStyle = "white"))
        for (let o of document.querySelectorAll(".star"))
          ((n.globalAlpha = Number(o.style.opacity) * night),
            n.beginPath(),
            n.arc(
              (parseFloat(o.style.left) * t) / 100,
              (parseFloat(o.style.top) * e) / 100,
              renderer.getPixelRatio(),
              0,
              2 * PI,
            ),
            n.fill())
        n.globalAlpha = 1
      }
      ;(renderer.render(scene, camera), n.drawImage(canvas, 0, 0))
      let r = document.createElement("a")
      ;((r.href = i.toDataURL("image/png")),
        (r.download = "Loic-Belec-" + Date.now() + ".png"),
        r.click(),
        matchMedia("(prefers-reduced-motion: reduce)").matches ||
          select("#finder").animate(
            [{ backgroundColor: "#fffc" }, { backgroundColor: "transparent" }],
            220,
          ))
    }
    var ku = new ko()
    function pickLandmark(i) {
      // Picking can precede the first render after leaving a close-up.
      camera.updateMatrixWorld()
      ku.setFromCamera(
        { x: (2 * i.clientX) / innerWidth - 1, y: 1 - (2 * i.clientY) / innerHeight },
        camera,
      )
      function visible(object) {
        for (let node = object; node; node = node.parent) if (!node.visible) return false
        return true
      }
      let e = ku
        .intersectObject(island, !0)
        .find(
          (n) =>
            n.object.isMesh &&
            visible(n.object) &&
            !n.object.material.transparent &&
            (!n.object.material.clippingPlanes ||
              (car.visible && As.every((s) => s.distanceToPoint(n.point) >= 0))),
        )?.object
      for (; e && e.userData.stop === void 0; ) e = e.parent
      return e?.userData.stop
    }
    // In close-up mode reserve clicks on props, keeping the rest of the canvas free to orbit.
    const petButton = select("#pet")
    petButton.textContent = "♡ " + site.labels.pet + " ♪"
    let objectPointer = null
    let lastPet = -Infinity
    function petDog() {
      if (!takingPhoto || performance.now() - lastPet < 750) return
      lastPet = performance.now()
      countryside.pet()
      dirty = true
    }
    petButton.onclick = petDog
    canvas.addEventListener(
      "pointerdown",
      (event) => {
        if (!takingPhoto || !event.isPrimary || event.button !== 0) return
        const hit = pickLandmark(event)
        if (hit !== "dog" && !objects[hit] && hit !== "roots") return
        event.stopImmediatePropagation()
        objectPointer = { id: event.pointerId, hit, x: event.clientX, y: event.clientY }
        canvas.setPointerCapture(event.pointerId)
        if (hit === "dog" && event.pointerType === "mouse") petDog()
      },
      true,
    )
    canvas.addEventListener(
      "pointerup",
      (event) => {
        if (event.pointerId !== objectPointer?.id) return
        event.stopImmediatePropagation()
        const { hit, x, y } = objectPointer
        objectPointer = null
        if (!takingPhoto) return
        if (hit === "dog") {
          if (event.pointerType !== "mouse") petDog()
        } else if (Math.hypot(event.clientX - x, event.clientY - y) < 8) interact(hit)
      },
      true,
    )
    canvas.addEventListener("lostpointercapture", (event) => {
      if (event.pointerId === objectPointer?.id) objectPointer = null
    })
    var gr = null
    canvas.onpointerdown = (i) => {
      gr = i.isPrimary ? [i.clientX, i.clientY] : null
    }
    canvas.onpointermove = (i) => {
      if (i.buttons || site.camera.busy) return
      const hit = pickLandmark(i)
      canvas.style.cursor = (
        takingPhoto ? hit === "dog" || hit === "roots" || objects[hit] : hit !== undefined
      )
        ? "pointer"
        : "grab"
    }
    canvas.onpointerup = (i) => {
      if (
        !takingPhoto &&
        !site.camera.busy &&
        gr &&
        Math.hypot(i.clientX - gr[0], i.clientY - gr[1]) < 5
      ) {
        let t = pickLandmark(i)
        if (t === "roots") roots()
        else if (typeof t === "string") window.startPhoto(t === "dog" ? "garden" : t)
        else if (t !== undefined) site.show(t)
      }
      gr = null
    }
    // A menu entry can have a camera view without a pin (e.g. Guilers).
    // Bind each marker once, never index into a parallel list during rendering.
    const anchors = new Map([
      ["renault", vec(0, -0.04, 3.86)],
      ["alpine", vec(-2.12, 2.84, 0)],
      ["pitgun", vec(2.23, 3.75, -0.82)],
      ["rte", vec(8.46, 6.08, -0.5)],
      ["cv", vec(-8.34, 5.03, -0.14)],
      ["formation", vec(-5.46, 2.7, 0.02)],
      ["photo", vec(photoX, 1.61, photoZ)],
    ])
    const markers = []
    select("#scene").querySelectorAll(".pin").forEach((pin, index) => {
      // Older cached UI scripts created unlabelled pins for all menu entries.
      const id = pin.dataset.anchor ?? site.ids[index]
      const position = anchors.get(id)
      if (!position) {
        pin.hidden = true
        return
      }
      markers.push({ pin, id, position })
    })
    const projected = new Vector3()
    function projectPins() {
      const visible = []
      for (const { pin, id, position } of markers) {
        projected.copy(position).project(camera)
        const x = ((1 + projected.x) * innerWidth) / 2 + (id === "photo" && innerWidth < 380 ? 10 : 0)
        const y = ((1 - projected.y) * innerHeight) / 2
        pin.hidden =
          !pinsShown ||
          x < 19 || x > innerWidth - 19 ||
          y < 81 || y > innerHeight - 95 ||
          visible.some(([px, py]) => Math.hypot(x - px, y - py) < 42)
        if (pin.hidden) continue
        pin.style.transform = `translate3d(${Math.round(x - 22)}px,${Math.round(y - 22)}px,0)`
        visible.push([x, y])
      }
    }
    function animateScene(i, carTime) {
      countryside.animate(i, night)
      cottage.animate(i)
      let { x: t, z: e, yaw: n, visible: s } = carPose(carTime)
      ;((car.visible = s),
        car.position.set(t, 0.028, e),
        (car.rotation.y = n),
        wheels.forEach((r) => (r.rotation.z = -carTime * 9.57)),
        (beacon.rotation.y = -i * 0.77),
        (Vi.position.y = -0.69 + 0.056 * sin(2.5 * i)),
        (Vi.rotation.z = 0.14 * sin(2 * i)),
        (yr.position.y = -0.701 + 0.032 * cos(2 * i)),
        (yr.position.z = 0.054 * sin(2 * i)))
      for (let r = 0; r < Bi.count; r++) {
        let o = Bi.getX(r),
          a = Bi.getZ(r)
        Bi.setY(
          r,
          0.038 * sin(3.52 * o + 5 * a + i * 2) +
            0.034 * cos(9 * a + i * 2.42 + o * 0.86) +
            0.017 * sin(8 * o - 4 * a + i),
        )
      }
      ;((Bi.needsUpdate = !0),
        Sr.computeVertexNormals(),
        td.forEach(({ g: r, wings: o }, a) => {
          let l = i * 0.32 + a * 0.38
          ;(r.position.set(
            5 * sin(l) - 0.5,
            6.83 + countryside.flight(a) + 0.48 * sin(2 * l) + a * 0.37,
            -4.56 + 2 * cos(l) + a * 0.5,
          ),
            (r.rotation.y = Math.atan2(2 * sin(l), 5 * cos(l))),
            o.forEach((c, h) => (c.rotation.x = (h ? 1 : -1) * (0.32 * sin(i * 4.5 + a) + 0.16))))
        }),
        Math.floor(i * 15) !== Vu && (drawTelemetry(i), (Vu = Math.floor(i * 15))))
    }
    var night = Number(document.documentElement.classList.contains("dark")),
      Vu = -1
    function updateLighting(i) {
      countryside.updateNight(i)
      ;($o.color.set(16775935).lerp(new Color(8560627), i),
        $o.groundColor.set(15188401).lerp(new Color(6703223), i),
        ($o.intensity = 1.92 - 0.73 * i),
        $n.color.set(16773082).lerp(new Color(9679615), i),
        ($n.intensity = 2.23 - 0.98 * i),
        ki.emissive.set(16750388),
        (ki.emissiveIntensity = 0.4 + 0.8 * i),
        (ju.material.uniforms.strength.value = i * 0.28),
        Zu.forEach((t) => (t.material.opacity = 0.07 + 0.81 * i)),
        Ju.forEach(([t, e]) => (t.intensity = e * (0.09 + i * 0.91))))
    }
    var dirty = !0
    controls.addEventListener("change", () => (dirty = !0))
    addEventListener("resize", () => (dirty = !0))
    select("#pins").addEventListener("click", () => (dirty = !0))
    let lastFrame = performance.now(),
      time = 0.03,
      carTime = 0.03,
      boost = 0,
      previousIndex
    site.camera = createCameraDirector(camera, controls, car, rotate, () => animating)
    updateLighting(night)
    animateScene(time, carTime)
    function renderFrame(now) {
      if (!site.camera) return
      const dt = Math.min(0.09, Math.max(0, (now - lastFrame) / 1000))
      lastFrame = now
      const targetNight = document.documentElement.classList.contains("dark") ? 1 : 0
      if (night !== targetNight) {
        night = Wo.clamp(night + (targetNight ? 1 : -1) * dt * 1.25, 0, 1)
        updateLighting(night)
        dirty = true
      }
      const index = site.camera.index
      const changed = index !== previousIndex
      if (changed) {
        previousIndex = index
        if (index === 0 && animating) boost = 2
        dirty = true
      }
      const reading = select("dialog").open
      const running =
        animating &&
        !site.tour.paused &&
        (!reading || (index !== undefined && !(index === 4 && innerWidth <= 575)))
      if (running) {
        time += dt
        boost = Math.max(0, boost - dt)
        carTime += dt * (1 + 1.45 * Math.sin((boost * Math.PI) / 2))
        animateScene(time, carTime)
        dirty = true
      }
      if (changed || running || dirty) {
        pulses.forEach(({ path, light }, n) => {
          const phase = (time * 0.47 + n * 0.23) % 1
          path.getPointAt(phase, light.position)
          light.material.opacity = (index === 3 ? 1 : 0.58) * Math.min(1, phase * 10, (1 - phase) * 10)
        })
        drawReplay(time)
      }
      if (site.camera.update(now)) dirty = true
      if (!site.camera.busy && !reading) controls.update(dt)
      if (dirty) {
        camera.updateMatrixWorld()
        projectPins()
        renderer.render(scene, camera)
        dirty = false
      }
      sounds.update(car, td[0].g, camera, running, night, activeView, reading || site.tour.paused)
      if (!document.body.classList.contains("no-3d")) requestAnimationFrame(renderFrame)
    }
    requestAnimationFrame(renderFrame)
  })()
}
