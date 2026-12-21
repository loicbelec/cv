import { chromium } from "playwright-core"
import { PDFDocument } from "pdf-lib"
import { writeFile } from "node:fs/promises"
const browser = await chromium.launch({ channel: "chrome" })
try {
  const page = await browser.newPage({ javaScriptEnabled: false })
  for (const code of ["fr", "en", "zh"]) {
    await page.goto(new URL("../" + code + "/index.html", import.meta.url).href)
    const bytes = await page.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true })
    const pdf = await PDFDocument.load(bytes)
    if (pdf.getPageCount() !== 1) throw Error(code + " CV exceeds one page")
    await writeFile("assets/Loic-Belec-CV-" + code + ".pdf", bytes)
  }
} finally {
  await browser.close()
}
