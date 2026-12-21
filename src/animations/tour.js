site.tour = (() => {
  const $ = (selector) => document.querySelector(selector)
  const { labels, stops } = site
  const sequence = [5, 0, 1, 2, 3, 4]
  const card = $("#tour")
  const trigger = $("#tour-start")
  const back = $("#tour-back"),
    next = $("#tour-next"),
    pause = $("#tour-pause")
  const duration = 7500
  let index = 0,
    elapsed = 0,
    last = 0,
    paused = false,
    raf
  trigger.querySelector("span").textContent = labels.tour
  card.setAttribute("aria-label", labels.tour)
  $("#tour-end").textContent = labels.exit
  back.setAttribute("aria-label", labels.prev)
  function setPaused(value) {
    paused = value
    pause.textContent = paused ? labels.play : labels.hold
    last = performance.now()
  }
  function slide(to) {
    if (to >= sequence.length) {
      end(false)
      site.show(4)
      return
    }
    index = Math.max(0, to)
    elapsed = 0
    last = performance.now()
    const id = sequence[index],
      stop = stops[id]
    $("#step").textContent = "0" + (index + 1) + " / 06  ·  " + stop.place
    $("#tour h2").textContent = id === 4 || id === 5 ? stop.title : stop.name
    $("#tour p").textContent = labels.story[index]
    back.disabled = !index
    next.textContent = id === 4 ? labels.cv + " →" : "→"
    next.setAttribute("aria-label", id === 4 ? labels.cv : labels.next)
    $("#tour i").style.transform = "scaleX(" + index / sequence.length + ")"
    site.camera.focus(id, card)
  }
  function tick(now) {
    if (card.hidden) return
    if (!paused && !document.hidden) elapsed += Math.max(0, now - last)
    last = now
    if (elapsed >= duration) slide(index + 1)
    if (card.hidden) return
    $("#tour i").style.transform = "scaleX(" + (index + elapsed / duration) / sequence.length + ")"
    raf = requestAnimationFrame(tick)
  }
  function end(restore = true) {
    if (card.hidden) return
    cancelAnimationFrame(raf)
    card.hidden = true
    document.body.classList.remove("touring")
    if (restore) site.camera?.restore()
    trigger.focus({ preventScroll: true })
  }
  trigger.onclick = () => {
    if (!site.camera) return
    document.body.classList.add("touring")
    card.hidden = false
    setPaused(false)
    slide(0)
    pause.focus({ preventScroll: true })
    raf = requestAnimationFrame(tick)
  }
  pause.onclick = () => setPaused(!paused)
  next.onclick = () => slide(index + 1)
  back.onclick = () => slide(index - 1)
  $("#tour-end").onclick = () => end()
  document.addEventListener("visibilitychange", () => {
    last = performance.now()
  })
  addEventListener("keydown", (e) => {
    if (card.hidden || e.altKey || e.ctrlKey || e.metaKey) return
    if (e.key === "Escape") end()
    if (e.key === "ArrowRight") slide(index + 1)
    if (e.key === "ArrowLeft") slide(index - 1)
  })
  return {
    end,
    get active() {
      return !card.hidden
    },
    get paused() {
      return !card.hidden && paused
    },
  }
})()
