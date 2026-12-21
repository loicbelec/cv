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
  if (type && /^\/(?:(?:fr|en|zh)\/index\.html|index\.html|(?:src|assets)\/[a-zA-Z0-9_\/.-]+)$/.test(path)) {
    try {
      const bytes = await readFile("." + path)
      res.writeHead(200, { "Content-Type": type }).end(bytes)
      return
    } catch {}
  }
  res.writeHead(404).end()
})
if (!process.env.SITE_URL) {
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve))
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
  return p
}
try {
  const p = await page()
  await p.goto(url())
  const pins = p.locator(".pin")
  await p.waitForSelector(".pin:visible")
  assert.equal(await p.locator(".pin:visible").count(), 7)
  const close = async () => {
    await p.keyboard.press("Escape")
    await p.waitForFunction(() => !document.querySelector("dialog").open && !location.hash)
  }
  const slugs = ["renault", "alpine", "pitgun", "rte", "cv", "formation", "photo"]
  for (const [i, slug] of slugs.entries()) {
    await pins.nth(i).click()
    assert.equal(new URL(p.url()).hash, "#" + slug)
    assert.equal(await p.locator("dialog section").count(), [1, 2, 1, 1, 5, 0, 0][i])
    await close()
  }
  await p.click(".exp")
  assert.equal(await p.locator(".item").count(), 6)
  await p.locator(".item").nth(2).click()
  assert.equal(await p.getAttribute("dialog .project a", "href"), "https://pitgun.com/")
  await p.click(".tools .solid")
  assert.equal(new URL(p.url()).hash, "#rte")
  await p.goBack()
  await p.waitForSelector("dialog[open]", { state: "hidden" })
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
  await f.close()
  const n = await page({ javaScriptEnabled: false, viewport: { width: 360, height: 740 } })
  for (const code of ["fr", "en", "zh"]) {
    await n.goto(url(code + "/"))
    assert.equal(await n.locator("main section:visible").count(), 5)
    assert.equal(await n.locator("link[hreflang]").count(), 4)
    assert.equal(
      await n.getAttribute("link[rel=canonical]", "href"),
      "https://loicbelec.com/" + code + "/",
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
