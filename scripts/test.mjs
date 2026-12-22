import { chromium } from "playwright-core"
import { PDFDocument } from "pdf-lib"
import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"

import { createServer } from "node:http"
import { extname } from "node:path"

// Serve the public assets on a loopback port so Chrome can download the PDFs.
const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
  ".pdf": "application/pdf",
  ".jpg": "image/jpeg",
}
const server = createServer(async (req, res) => {
  const path = new URL(req.url, "http://localhost").pathname.replace(/\/$/, "/index.html")
  const type = mime[extname(path)]
  if (
    type &&
    /^\/(?:(?:fr|en|zh)\/index\.html|index\.html|(?:src|assets)\/[a-zA-Z0-9_\/.-]+)$/.test(path)
  ) {
    try {
      const bytes = await readFile("." + path)
      res.writeHead(200, { "Content-Type": type }).end(bytes)
      return
    } catch {}
  }
  res.writeHead(404).end()
})
if (!process.env.SITE_URL) {
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve))
  server.unref()
}
const base = new URL(process.env.SITE_URL || "http://127.0.0.1:" + server.address().port + "/")
const url = (route = "", fragment = "") => new URL(route + fragment, base).href
const browser = await chromium.launch({ channel: "chrome", args: ["--enable-unsafe-swiftshader"] })
const errors = []
async function page(options = {}) {
  const p = await browser.newPage({
    locale: "fr-FR",
    viewport: { width: 1280, height: 800 },
    reducedMotion: "reduce",
    ...options,
  })
  p.setDefaultTimeout(10000)
  p.on("pageerror", (e) => errors.push(e.message))
  p.on("response", (r) => {
    if (r.status() >= 400) errors.push([r.url(), r.status()])
  })
  // Check actual Web Audio playback without relying on an audio output device.
  await p.addInitScript(() => {
    window.playedSounds = []
    const start = AudioBufferSourceNode.prototype.start
    AudioBufferSourceNode.prototype.start = function (...args) {
      const result = start.apply(this, args)
      if (!this.loop && this.buffer?.getChannelData(0).some((sample) => Math.abs(sample) > 0.01))
        window.playedSounds.push(this.buffer.duration)
      return result
    }
  })
  return p
}
try {
  // Simulate a cached UI that still created a pin for every entry, including Guilers.
  const stale = await page()
  await stale.route("**/src/components/site.js*", async (route) => {
    const response = await route.fetch()
    const body =
      (await response.text()) +
      `
      ;(() => {
        const scene = document.querySelector("#scene")
        for (const pin of scene.querySelectorAll(".pin")) delete pin.dataset.anchor
        scene.append(scene.querySelector(".pin").cloneNode(true))
      })()
    `
    await route.fulfill({ response, body })
  })
  await stale.goto(url())
  await stale.waitForSelector(".pin:visible")
  assert.equal(await stale.locator(".pin").count(), 8)
  assert.equal(await stale.locator(".pin:visible").count(), 7)
  // Pins can be visible even if the first WebGL frame failed. Sample only the scene.
  const frame = await stale.screenshot({
    style: ".wrap {background:white!important} .wrap > :not(canvas) {visibility:hidden!important}",
  })
  const colors = await stale.evaluate(async (png) => {
    const image = new Image()
    image.src = "data:image/png;base64," + png
    await image.decode()
    const ctx = new OffscreenCanvas(80, 50).getContext("2d")
    ctx.drawImage(image, 0, 0, 80, 50)
    return new Set(new Uint32Array(ctx.getImageData(0, 0, 80, 50).data.buffer)).size
  }, frame.toString("base64"))
  assert(colors > 300, "Le diorama devrait être visible derrière les repères")
  await stale.close()
  console.log("OK — rendu 3D avec un repère sans position")

  const p = await page()
  // Meter the ambience at its output, independently of the foreground sounds.
  await p.addInitScript(() => {
    const connect = GainNode.prototype.connect
    GainNode.prototype.connect = function (target, ...args) {
      if (target === this.context.destination) {
        const meter = this.context.createAnalyser()
        connect.call(this, meter)
        const samples = new Float32Array(meter.fftSize)
        window.ambientLevel = () => {
          meter.getFloatTimeDomainData(samples)
          return Math.max(...samples)
        }
      }
      return connect.call(this, target, ...args)
    }
  })
  await p.goto(url())
  const pins = p.locator(".pin")
  await p.waitForSelector(".pin:visible")
  assert.equal(await p.locator(".pin:visible").count(), 7)
  assert.equal(await p.getAttribute("nav a.solid", "href"), "#cv")
  assert.equal(await p.locator("main section").count(), 5)
  assert.equal(await p.locator("main .cv-languages a").count(), 3)
  const ambience = p.getByRole("button", { name: "Ambiance sonore" })
  assert.equal(await ambience.getAttribute("aria-pressed"), "false")
  assert(await p.evaluate(() => !window.ambientLevel))
  await ambience.press("Enter")
  await p.waitForFunction(() => window.ambientLevel?.() > 0.005)
  assert.equal(await ambience.getAttribute("aria-pressed"), "true")
  await ambience.click()
  await p.waitForFunction(() => window.ambientLevel() === 0)
  assert.equal(await ambience.getAttribute("aria-pressed"), "false")
  console.log("OK — ambiance sonore sur demande et retour au silence")
  // Switch directly between subjects, including clicks before the next rendered frame.
  for (const [x, y, name] of [
    [484, 268, "farm"],
    [336, 353, "garden"],
    [326, 568, "beach"],
  ]) {
    await p.mouse.click(x, y)
    await p.waitForSelector("#finder:visible")
    assert.equal(await p.getAttribute('#views [aria-pressed="true"]', "data-view"), name)
    if (name === "garden") {
      assert.equal(await p.evaluate(() => window.playedSounds.length), 0)
      await p.mouse.move(652, 357)
      await p.mouse.down()
      await p.mouse.move(550, 369, { steps: 4 })
      await p.mouse.up()
      await p.waitForFunction(() => window.playedSounds.length === 1)
      assert(await p.isVisible("#pet"))
      assert.equal(await p.getAttribute('[data-view="garden"]', "aria-pressed"), "true")
    }
    await p.click("#exit")
  }
  await p.waitForFunction(() => document.querySelectorAll(".pin:not([hidden])").length === 7)
  const close = async () => {
    await p.keyboard.press("Escape")
    await p.waitForFunction(() => !document.querySelector("dialog").open && !location.hash)
  }
  await p.mouse.click(563, 267)
  await p.waitForFunction(() => window.playedSounds.length === 2)
  assert.match(await p.innerText("#framing"), /quatorze/)
  await p.click("#exit")
  await p.mouse.click(736, 241)
  await p.waitForURL(/#guilers$/)
  await close()
  await p.mouse.click(432, 534)
  await p.waitForURL(/#photo$/)
  await close()
  const slugs = ["renault", "alpine", "pitgun", "rte", "cv", "formation", "photo"]
  for (const [i, slug] of slugs.entries()) {
    await pins.nth(i).click()
    assert.equal(new URL(p.url()).hash, "#" + slug)
    assert.equal(await p.locator("dialog section").count(), [1, 2, 1, 1, 5, 0, 0][i])
    await close()
  }
  await p.click(".exp")
  assert.equal(await p.locator(".item").count(), 7)
  await p.locator(".item").nth(2).click()
  assert.equal(await p.getAttribute("dialog .project a", "href"), "https://pitgun.com/")
  await p.click(".tools .solid")
  assert.equal(new URL(p.url()).hash, "#rte")
  await p.goBack()
  await p.waitForSelector("dialog[open]", { state: "hidden" })
  // The memoir is not an eighth pin. The objects are also operable by keyboard.
  await p.goto(url("fr/", "#guilers"))
  await p.waitForSelector("dialog[open]")
  assert.equal(await p.locator("dialog section").count(), 3)
  assert.match(await p.innerText("article"), /GAEC/)
  assert.match(await p.innerText("article"), /Michael Schumacher/)
  await p.click('[data-memory="farm"]')
  assert.equal(await p.evaluate(() => window.playedSounds.length), 0)
  await p.mouse.click(409, 346)
  await p.waitForFunction(() => window.playedSounds.length === 1)
  assert.match(await p.innerText("#framing"), /quatorze/)
  await p.mouse.click(769, 402)
  await p.waitForFunction(() => window.playedSounds.length === 2)
  assert.match(await p.innerText("#framing"), /veaux/)
  await p.click('[data-action="roots"]')
  await p.click('[data-memory="modem"]')
  await p.waitForFunction(() => window.playedSounds.length === 3)
  assert.match(await p.innerText("#framing"), /PHP/)
  await p.mouse.click(796, 323)
  await p.waitForFunction(() => window.playedSounds.length === 4)
  assert.match(await p.innerText("#framing"), /Schumacher/)
  await p.click("#exit")
  await p.mouse.click(356, 286)
  await p.waitForSelector('[data-view="house"][aria-pressed="true"]')
  await p.click("#exit")
  await p.goto(url())
  await p.waitForSelector(".pin:visible")
  await p.click("#pins")
  await p.waitForSelector(".pin:visible", { state: "detached" })
  await p.click("#pins")
  await p.click("#orbit")
  await p.mouse.move(460, 450)
  await p.mouse.down()
  await p.mouse.move(650, 480, { steps: 5 })
  await p.mouse.up()
  assert.equal(await p.getAttribute("#orbit", "aria-pressed"), "false")
  await p.click("#home")
  await p.click("[data-mode=night]")
  await p.reload()
  assert(await p.locator("html.dark").count())
  await p.click(".exp")
  await p.locator(".item").last().click()
  await p.click(".shoot")
  for (const name of ["garage", "farm", "garden", "beach"]) {
    const view = p.locator(`#views [data-view="${name}"]`)
    await view.click()
    assert.equal(await view.getAttribute("aria-pressed"), "true")
    assert((await p.innerText("#framing.caption")).length > 10)
    if (name === "garden") {
      await p.focus("#pet")
      await p.keyboard.press("Enter")
      await p.waitForFunction(() => window.playedSounds.length === 1)
    }
    assert.equal(await p.locator('#views [aria-pressed="true"]').count(), 1)
  }
  const [png] = await Promise.all([p.waitForEvent("download"), p.click("#save")])
  const photo = await readFile(await png.path())
  assert.equal(photo.toString("ascii", 1, 4), "PNG")
  assert(photo.length > 80000)
  await p.keyboard.press("Escape")
  assert(!(await p.isVisible("#finder")))
  await p.click("[data-mode=day]")
  await p.click("#tour-start")
  await p.click("#tour-pause")
  const topics = []
  for (let n = 0; n < 6; n++) {
    topics.push(await p.innerText("#tour h2"))
    await p.click("#tour-next")
  }
  assert.equal(new Set(topics).size, 6)
  await p.waitForSelector("dialog[open]")
  assert.equal(new URL(p.url()).hash, "#cv")
  assert.equal(
    await p.getAttribute('.contact a[href^="mailto"]', "href"),
    "mailto:network@loicbelec.com",
  )
  await close()
  for (const code of ["en", "zh", "fr"]) {
    await p.selectOption("#lang", code)
    await p.waitForURL(url(code + "/"))
    await p.click("nav .solid")
    assert.equal(await p.getAttribute("html", "lang"), code === "zh" ? "zh-Hans" : code)
    const [pdf] = await Promise.all([p.waitForEvent("download"), p.click(".download")])
    assert.equal(pdf.suggestedFilename(), "Loic-Belec-CV-" + code + ".pdf")
    assert.equal((await PDFDocument.load(await readFile(await pdf.path()))).getPageCount(), 1)
    assert.equal((await PDFDocument.load(await p.pdf({ preferCSSPageSize: true }))).getPageCount(), 1)
    await close()
  }
  await p.click("nav a.solid")
  await p.click('.cv-languages a[lang="en"]')
  await p.waitForURL(url("en/", "#cv"))
  await p.waitForSelector("dialog[open]")
  assert.equal(await p.locator("dialog section:visible").count(), 5)
  await p.close()
  console.log("OK — repères, navigation, photo, visite, langues, téléchargement et impression")
  const m = await page({
    viewport: { width: 375, height: 812 },
    hasTouch: true,
    isMobile: true,
    locale: "en-GB",
    reducedMotion: "no-preference",
  })
  await m.goto(url("en/", "#pitgun"))
  await m.waitForSelector("dialog[open]")
  const sheet = await m.locator("dialog").boundingBox()
  assert(sheet.y > 250)
  await m.tap(".close")
  await m.waitForFunction(() => !site.camera.busy)
  await m.locator(".pin").nth(6).tap()
  await m.tap(".shoot")
  await m.tap('[data-view="garden"]')
  await m.tap("#ambience")
  assert.equal(await m.getAttribute("#ambience", "aria-pressed"), "true")
  assert.match(await m.innerText("#framing.caption"), /Bichon/)
  await m.touchscreen.tap(192, 394)
  await m.waitForFunction(() => window.playedSounds.length === 1)
  assert(await m.isVisible("#pet"))
  for (const [width, height] of [
    [320, 640],
    [812, 375],
  ]) {
    await m.setViewportSize({ width, height })
    const views = await m.locator("#views").boundingBox()
    const shutter = await m.locator("#shutter").boundingBox()
    assert(views.x >= 0 && views.x + views.width <= width)
    assert(views.y + views.height <= shutter.y || views.x + views.width <= shutter.x)
    assert.equal(await m.getAttribute('[data-view="garden"]', "aria-pressed"), "true")
  }
  await m.tap('[data-view="farm"]')
  await m.tap("#ambience")
  assert.equal(await m.getAttribute("#ambience", "aria-pressed"), "false")
  await m.tap('[data-action="tractor"]')
  await m.waitForFunction(() => window.playedSounds.length === 2)
  await m.tap('[data-action="roots"]')
  await m.tap('[data-memory="tv"]')
  await m.waitForFunction(() => window.playedSounds.length === 3)
  assert.match(await m.innerText("#framing"), /Schumacher/)
  await m.tap("#exit")
  await m.setViewportSize({ width: 375, height: 812 })
  await m.tap("#tour-start")
  await m.tap("#tour-pause")
  await m.tap("#tour-next")
  await m.tap("#tour-back")
  await m.tap("#tour-end")
  await m.waitForFunction(() => !site.camera.busy)
  for (const [width, height] of [
    [320, 640],
    [375, 812],
    [390, 844],
    [812, 375],
    [768, 1024],
    [1440, 900],
  ]) {
    await m.setViewportSize({ width, height })
    await m.waitForFunction(() => document.querySelectorAll(".pin:not([hidden])").length === 7)
    for (const selector of [".controls", "#tour-start", "nav"]) {
      const box = await m.locator(selector).boundingBox()
      assert(box.x >= 0 && box.x + box.width <= width + 1, selector + " at " + width)
    }
  }
  await m.close()
  const f = await page({ locale: "zh-CN" })
  await f.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return type.startsWith("webgl") ? null : get.call(this, type, ...args)
    }
  })
  await f.goto(url("", "#rte"))
  assert(await f.isVisible("#notice"))
  assert(!(await f.isVisible("#tour-start")))
  assert.equal(await f.getAttribute("html", "lang"), "zh-Hans")
  await f.click(".tools button:first-child")
  assert.equal(await f.locator("dialog section").count(), 5)
  await f.goto(url("zh/", "#guilers"))
  await f.waitForSelector("dialog[open]")
  assert.equal(await f.locator("dialog section").count(), 3)
  assert.equal(await f.locator("[data-memory]").count(), 0)
  assert.match(await f.innerText("article"), /舒马赫/)
  await f.close()
  const n = await page({ javaScriptEnabled: false, viewport: { width: 360, height: 740 } })
  const origin = "https://loicbelec.com/"
  const variants = {
    "x-default": origin,
    fr: origin + "fr/",
    en: origin + "en/",
    "zh-Hans": origin + "zh/",
  }
  for (const [lang, canonical] of Object.entries(variants)) {
    await n.goto(url(new URL(canonical).pathname))
    assert.equal(await n.locator("main section:visible").count(), 5)
    const alternatives = await n
      .locator("link[hreflang]")
      .evaluateAll((links) => Object.fromEntries(links.map((link) => [link.hreflang, link.href])))
    assert.deepEqual(alternatives, variants)
    assert.equal(await n.getAttribute("link[rel=canonical]", "href"), canonical)
    assert.equal(await n.getAttribute('meta[property="og:url"]', "content"), canonical)
    const profile = JSON.parse(await n.textContent('script[type="application/ld+json"]'))
    assert.equal(profile["@type"], "ProfilePage")
    assert.equal(profile.url, canonical)
    assert.equal(profile.inLanguage, lang === "x-default" ? "fr" : lang)
    assert.equal(profile.name, await n.title())
    assert.equal(profile.mainEntity["@type"], "Person")
    assert.equal(profile.mainEntity["@id"], origin + "#loic-belec")
    assert.equal(profile.mainEntity.name, await n.innerText("main h1"))
    assert.equal(profile.mainEntity.alumniOf.length, await n.locator("main .school").count())
    assert.equal(
      profile.primaryImageOfPage.contentUrl,
      await n.getAttribute('meta[property="og:image"]', "content"),
    )
    assert(!(await n.isVisible("canvas")))
  }
  await n.close()
  assert.deepEqual(errors, [])
  console.log("OK — mobile, accès direct, référencement, sans WebGL et sans JavaScript")
} finally {
  if (errors.length) console.error(errors)
  if (server.listening) server.close()
  await browser.close()
}
