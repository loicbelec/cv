// Frame the actual 3D landmarks in the part of the viewport left by the panel.
function createCameraDirector(camera, controls, car, rotate, canMove) {
  const locations = [
    [0, 0.58, 1.9, 15.8, 5],
    [-2.18, 1.14, -0.85, 7, 4.6],
    [2.18, 1.48, -0.5, 5.4, 4.7],
    [6.75, 3.9, -2, 9, 8.5],
    [-8, 4.6, -0.5, 6.8, 7.5],
    [-5.46, 1.3, 0, 5.2, 4.2],
    [-4.77, 0.23, 4.08, 5.6, 4],
    [-0.81, 0.54, -8.24, 9.38, 5.82],
  ]
  const reduced = matchMedia("(prefers-reduced-motion: reduce)")
  let saved = null,
    current = null,
    transition = null
  const state = () => ({
    target: controls.target.clone(),
    offset: camera.position.clone().sub(controls.target),
    zoom: camera.zoom,
    x: camera.view?.enabled ? camera.view.offsetX : 0,
    y: camera.view?.enabled ? camera.view.offsetY : 0,
  })
  function frame(index, element) {
    const rect = element.getBoundingClientRect()
    const side = element.tagName === "DIALOG" && rect.width < innerWidth * 0.9
    const w = side ? rect.left : innerWidth
    const h = side ? innerHeight : rect.top
    const [x, y, z, width, height] = locations[index]
    const zoom = Math.min(
      ((camera.right - camera.left) * w) / innerWidth / width,
      ((camera.top - camera.bottom) * h) / innerHeight / height,
    )
    return {
      target: camera.position.clone().set(x, y, z),
      offset: camera.position
        .clone()
        .set(
          index === 7 ? -1 : index === 3 ? 13 : 4,
          index === 7 ? 24 : index === 6 ? 19 : index === 1 || index === 2 ? 8 : 12,
          33,
        ),
      zoom: Math.max(0.75, Math.min(4.5, zoom)),
      x: (innerWidth - w) / 2,
      y: (innerHeight - h) / 2,
    }
  }
  function move(to, instant = false) {
    transition = {
      from: state(),
      to,
      start: performance.now(),
      duration: instant || reduced.matches || !canMove() ? 0 : 850,
    }
    controls.enabled = false
    if (!transition.duration) update(transition.start)
  }
  function focus(index, element) {
    if (!saved) {
      saved = state()
      saved.orbit = controls.autoRotate
      rotate(false)
      controls.enableDamping = false
      controls.update(0)
      controls.enableDamping = true
    }
    current = { index, element }
    move(frame(index, element))
  }
  function restore(instant = false) {
    if (!saved) return
    current = null
    move(saved, instant)
  }
  function update(now) {
    // Ease the tracking shot back to centre as the car disappears into either tunnel.
    if (current?.index === 0 && !reduced.matches && canMove()) {
      const x = 2.2 * Math.sin((car.position.x * Math.PI) / 9.77)
      if (transition) transition.to.target.x = x
      else if (x !== controls.target.x) {
        camera.position.x += x - controls.target.x
        controls.target.x = x
        return true
      }
    }
    if (!transition) return false
    const { from, to, start, duration } = transition
    const u = duration ? Math.min(1, Math.max(0, (now - start) / duration)) : 1
    const t = u * u * (3 - 2 * u)
    const mix = (a, b) => a + (b - a) * t
    controls.target.lerpVectors(from.target, to.target, t)
    // Follow the shortest orbit, including when the visitor started behind the model.
    const yaw = (v) => Math.atan2(v.x, v.z)
    const angle = yaw(to.offset) - yaw(from.offset)
    const azimuth = yaw(from.offset) + t * Math.atan2(Math.sin(angle), Math.cos(angle))
    const radius = mix(Math.hypot(from.offset.x, from.offset.z), Math.hypot(to.offset.x, to.offset.z))
    camera.position
      .set(radius * Math.sin(azimuth), mix(from.offset.y, to.offset.y), radius * Math.cos(azimuth))
      .add(controls.target)
    camera.zoom = mix(from.zoom, to.zoom)
    camera.lookAt(controls.target)
    camera.setViewOffset(
      innerWidth,
      innerHeight,
      mix(from.x, to.x),
      mix(from.y, to.y),
      innerWidth,
      innerHeight,
    )
    if (u === 1) {
      transition = null
      if (!current) {
        camera.clearViewOffset()
        controls.enabled = true
        controls.update(0)
        rotate(saved.orbit && !document.body.classList.contains("shooting"))
        saved = null
      }
    }
    return true
  }
  addEventListener("resize", () => {
    if (current) move(frame(current.index, current.element), true)
    else if (saved) restore(true)
  })
  return {
    focus,
    restore,
    update,
    get busy() {
      return !!saved
    },
    get index() {
      return current?.index
    },
  }
}
