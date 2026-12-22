// URL and language handling are independent of WebGL.
const site = (() => {
  const $ = (s) => document.querySelector(s)
  const root = document.documentElement
  const panel = $("dialog")
  const article = $("article")
  const route = root.dataset.route
  const base = route ? "../" : "./"
  const language = $("#lang")
  const prefs = {
    read(key, valid) {
      try {
        const value = localStorage.getItem("belec." + key)
        if (valid.includes(value)) return value
      } catch {}
      return "auto"
    },
    save(key, value) {
      try {
        if (value === "auto") localStorage.removeItem("belec." + key)
        else localStorage.setItem("belec." + key, value)
      } catch {}
    },
  }
  const supported = ["fr", "en", "zh"]
  const browserLanguage = () =>
    [...(navigator.languages || []), navigator.language]
      .map((s) => s?.split("-")[0].toLowerCase())
      .find((s) => supported.includes(s)) || "en"
  language.value = route || prefs.read("language", supported)
  const code = language.value === "auto" ? browserLanguage() : language.value
  const { labels, roles, stops } = JSON.parse($("#translations").textContent)[code]
  const ids = ["renault", "alpine", "pitgun", "rte", "cv", "formation", "photo", "guilers"]
  const scheme = matchMedia("(prefers-color-scheme: dark)")
  let mode = prefs.read("theme", ["day", "night"])
  function setMode(value) {
    mode = value
    const dark = mode === "auto" ? scheme.matches : mode === "night"
    root.classList.toggle("dark", dark)
    document.querySelectorAll("[data-mode]").forEach((button) => {
      button.setAttribute("aria-pressed", button.dataset.mode === mode)
      button.dataset.effective = button.dataset.mode === (dark ? "night" : "day")
    })
  }
  scheme.addEventListener("change", () => {
    if (mode === "auto") setMode(mode)
  })
  document.querySelectorAll("[data-mode]").forEach(
    (b) =>
      (b.onclick = () => {
        prefs.save("theme", b.dataset.mode)
        setMode(b.dataset.mode)
      }),
  )
  setMode(mode)
  language.onchange = () => {
    const next = language.value
    prefs.save("language", next)
    const file = location.protocol === "file:" ? "index.html" : ""
    location.assign(base + (next === "auto" ? "" : next + "/") + file + location.search + location.hash)
  }
  addEventListener("languagechange", () => {
    if (language.value === "auto") location.reload()
  })
  root.lang = code === "zh" ? "zh-Hans" : code
  document.title = "Loïc Bélec | " + stops[4].description
  $("#langText").textContent = code === "zh" ? "中文" : code.toUpperCase()
  language.options[0].textContent = labels.auto + " (" + browserLanguage().toUpperCase() + ")"
  language.setAttribute("aria-label", labels.lang)
  $(".identity .kicker").textContent = labels.job
  $("[data-mode=auto]").textContent = labels.shortAuto
  $("#save").textContent = labels.capture
  $("#exit").textContent = labels.exit
  $("#framing").textContent = labels.framing
  const network = $("nav a[target]")
  network.textContent = code === "zh" ? "领英 ↗" : "LinkedIn ↗"
  $(".exp").textContent = labels.exp
  $("nav .solid").textContent = labels.cv
  $(".hint").textContent = labels.hint
  $("#notice").textContent = labels.notice
  $("canvas").setAttribute("aria-label", labels.scene + " · " + labels.hint)
  $(".close").setAttribute("aria-label", labels.close)
  for (const key of ["day", "night"]) $("[data-mode=" + key + "]").lastChild.textContent = labels[key]
  for (const key of ["orbit", "pins", "pause", "ambience", "home", "follow"]) {
    const button = key === "follow" ? $("[data-mode=auto]") : $("#" + key)
    button.title = labels[key]
    button.setAttribute("aria-label", button.title)
  }
  const api = { labels, stops, ids, active: -1, show, menu, openLink, disableScene }
  const rows = []
  stops.forEach(({ name, sub, place }, i) => {
    const id = i === 7 ? "✳" : i === 4 ? (code === "zh" ? "简历" : "CV") : "0" + (i > 4 ? i : i + 1)
    if (ids[i] !== "guilers") {
      const pin = document.createElement("button")
      pin.className = "pin"
      pin.dataset.anchor = ids[i]
      pin.hidden = true
      pin.setAttribute("aria-label", place + " · " + name)
      pin.innerHTML = '<span class="dot">' + id + '</span><span class="tip">' + name + "</span>"
      pin.onclick = () => show(i)
      $("#scene").append(pin)
    }
    if (i === 4) return
    const row = document.createElement("button")
    row.className = "item"
    row.innerHTML =
      '<span class="id">' +
      id +
      "</span><span><b>" +
      name +
      "</b><em>" +
      sub +
      '</em></span><span class="arr">→</span>'
    row.onclick = () => show(i)
    rows[i] = row
  })
  const contact = '<a href="mailto:network@loicbelec.com">' + labels.email + " ↗</a>"
  const linkedin = network.outerHTML
  const languages = $(".cv-languages")
  const project =
    '<a href="https://pitgun.com/" target="_blank" rel="noopener">' + labels.project + " ↗</a>"
  const download =
    '<a class="solid download" download href="' +
    base +
    "assets/Loic-Belec-CV-" +
    code +
    '.pdf">' +
    labels.pdf +
    " ↓</a>"
  const button = (i, title, style = "") =>
    '<button class="' + style + '" data-stop="' + i + '">' + title + "</button>"
  function present(i) {
    api.active = i
    panel.classList.toggle("detail", i >= 0 && i !== 4 && !!api.camera)
    document.body.classList.toggle("focused", i >= 0 && !!api.camera)
    if (!panel.open) panel.showModal()
    panel.scrollTop = 0
    $(".close").focus({ preventScroll: true })
    if (i >= 0) api.camera?.focus(i, panel)
    else api.camera?.restore()
  }
  function show(i, fromURL = false) {
    if (!fromURL && location.hash !== "#" + ids[i]) {
      const method = ids.includes(location.hash.slice(1)) ? "replaceState" : "pushState"
      history[method](null, "", "#" + ids[i])
    }
    render(i)
    present(i)
  }
  function render(i) {
    const { name, place, title, description, roles: indices } = stops[i]
    $("#where").textContent = place + " / " + (i === 4 ? labels.title : name)
    const education =
      '<div class="extra"><small>' +
      (i === 5 ? stops[5].sub : labels.education) +
      "</small><div>" +
      labels.schools
        .map(
          ([school, date, diploma]) =>
            '<div class="school"><strong>' +
            school +
            "</strong><span>" +
            diploma +
            " · " +
            date +
            "</span></div>",
        )
        .join("") +
      "</div></div>"
    const next = [1, 2, 3, 5, 0, 6, 0, 0][i]
    const links = i === 4 ? '<div class="contact">' + download + contact + linkedin + "</div>" : ""
    const tools =
      i === 4
        ? project + '<button class="solid" id="print">' + labels.print + "</button>"
        : button(4, labels.cv) + button(next, stops[next].name + " →", "solid")
    let extra = ""
    if (i === 4) extra = education
    if (i === 5)
      extra = education + "<p>" + labels.research + '</p><p class="award">' + labels.scholarship + "</p>"
    if (i === 2) extra = '<div class="project">' + project + "</div>"
    if (i === 7) {
      extra = stops[i].chapters
        .map(([heading, text, link], index) => {
          const scene = ["farm", "modem", "tv"][index]
          const action = window.startPhoto
            ? `<button class="memory-link" data-memory="${scene}">${link} ↗</button>`
            : ""
          return `<section><h3>${heading}</h3><p>${text}</p>${action}</section>`
        })
        .join("")
    }
    if (i === 6 && window.startPhoto) extra = '<button class="solid shoot">' + labels.open + "</button>"
    article.innerHTML =
      '<h2 id="heading">' +
      title +
      "</h2><p>" +
      description +
      "</p>" +
      links +
      '<div class="printonly">network@loicbelec.com · linkedin.com/in/loicbelec · pitgun.com</div>' +
      indices
        .map((k) => {
          const job = roles[k]
          return (
            "<section><small>" +
            job.date +
            "</small><h3>" +
            job.title +
            '</h3><div class="company">' +
            job.company +
            "</div><p>" +
            job.body +
            '</p><div class="tags">' +
            job.tags.map((t) => "<span>" + t + "</span>").join("") +
            "</div></section>"
          )
        })
        .join("") +
      extra +
      '<div class="tools">' +
      tools +
      "</div>"
    if (i === 4) article.append(languages)
  }
  function menu() {
    $("#where").textContent = labels.exp
    article.innerHTML =
      '<h2 id="heading">Loïc Bélec</h2><p>' +
      labels.intro +
      '</p><div id="list"></div><div class="tools">' +
      contact +
      linkedin +
      button(4, labels.cv, "solid") +
      "</div>"
    const more = document.createElement("h3")
    more.className = "kicker"
    more.textContent = labels.beyond
    $("#list").append(...rows.slice(0, 4), more, rows[7], ...rows.slice(5, 7))
    present(-1)
  }
  $(".exp").onclick = menu
  $("nav .solid").onclick = (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    show(4)
  }
  $(".close").onclick = () => panel.close()
  panel.onclick = (e) => {
    if (e.target === panel) {
      const r = panel.getBoundingClientRect()
      if (e.clientX < r.left || e.clientY < r.top) panel.close()
    }
    const target = e.target.closest("button")
    if (!target) return
    if (target.dataset.stop !== undefined) show(+target.dataset.stop)
    if (target.id === "print") window.print()
    if (target.dataset.memory) window.startPhoto?.(target.dataset.memory)
    if (target.matches(".shoot")) window.startPhoto?.()
  }
  panel.addEventListener("close", () => {
    if (panel.open) return
    api.active = -1
    document.body.classList.remove("focused")
    api.camera?.restore()
    if (ids.includes(location.hash.slice(1)))
      history.replaceState(null, "", location.pathname + location.search)
  })
  function openLink() {
    const i = ids.indexOf(location.hash.slice(1))
    if (i >= 0) {
      if (api.tour?.active) api.tour.end()
      if (document.body.classList.contains("shooting")) $("#exit").click()
      show(i, true)
    } else if (panel.open) panel.close()
  }
  addEventListener("hashchange", openLink)
  let printState
  addEventListener("beforeprint", () => {
    if ((panel.open && api.active === 4) || printState) return
    printState = { open: panel.open, index: api.active, scroll: panel.scrollTop }
    show(4, true)
  })
  addEventListener("afterprint", () => {
    if (!printState) return
    if (!printState.open) panel.close()
    else if (printState.index === -1) menu()
    else show(printState.index, true)
    panel.scrollTop = printState.scroll
    printState = null
  })
  function disableScene() {
    if (document.body.classList.contains("shooting")) $("#exit").click()
    api.tour?.end()
    api.camera = null
    document.body.classList.add("no-3d")
    $("#notice").hidden = false
    window.startPhoto = undefined
    document.querySelectorAll(".shoot,.memory-link").forEach((b) => b.remove())
    panel.classList.remove("detail")
  }
  for (let j = 0; j < 155; j++) {
    const star = document.createElement("i")
    star.className = "star"
    star.style.cssText =
      "left:" + Math.random() * 100 + "%;top:" + Math.random() * 62 + "%;opacity:" + Math.random()
    $("#sky").append(star)
  }
  root.classList.add("interactive")
  // Keep the localized CV in the document before the first click, even with JavaScript.
  render(4)
  $("#cv").replaceChildren(panel)
  $(".wrap").hidden = false
  const canvas = $("canvas")
  canvas.addEventListener("webglcontextlost", disableScene)
  if (
    !canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "high-performance" })
  )
    disableScene()
  addEventListener("DOMContentLoaded", () => {
    if (!api.camera) disableScene()
    openLink()
  })
  return api
})()
