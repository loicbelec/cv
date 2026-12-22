// Render the four entry points for static hosting. No JavaScript is needed to read the CV.
import { createHash } from "node:crypto"
import { readFileSync, mkdirSync, writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import assert from "node:assert/strict"
process.chdir(fileURLToPath(new URL("..", import.meta.url)))
const languages = { fr: "fr", en: "en", zh: "zh-Hans" }
const origin = "https://loicbelec.com/"
const socialLocales = { fr: "fr_FR", en: "en_GB", zh: "zh_CN" }
const shell = readFileSync("src/components/diorama.html", "utf8")
const locales = {}
for (const key in languages) {
  const data = JSON.parse(readFileSync("src/locales/" + key + ".json", "utf8"))
  assert.equal(data.stops.length, 8)
  assert.equal(data.stops[7].chapters.length, 3)
  assert.equal(data.labels.story.length, 6)
  assert.equal(data.roles.length, 5)
  locales[key] = data
}
const alternate = Object.entries(languages)
  .map(([code, lang]) => '<link rel="alternate" hreflang="' + lang + '" href="' + origin + code + '/">')
  .join("\n")
const esc = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;")
// Stable per-file URLs prevent an old script from being reused after a rebuild.
function asset(path) {
  const version = createHash("sha256").update(readFileSync(path)).digest("hex").slice(0, 12)
  return path + "?v=" + version
}
const css = asset("src/styles/site.css")
const preview = origin + asset("assets/diorama.jpg")
const scripts = [
  "components/site",
  "animations/camera",
  "animations/tour",
  "scene/three.min",
  "scene/ambience",
  "scene/memories",
  "scene/countryside",
  "scene/workshop",
  "scene/diorama",
].map((name) => asset("src/" + name + ".js"))
const entrypoints = ["", "fr", "en", "zh"]
for (const route of entrypoints) {
  const code = route || "fr"
  const { labels: l, stops, roles } = locales[code]
  const path = route ? route + "/" : ""
  const base = route ? "../" : "./"
  const title = "Loïc Bélec | " + stops[4].description
  const profile = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": origin + path + "#profile",
    url: origin + path,
    name: title,
    description: l.description,
    inLanguage: languages[code],
    primaryImageOfPage: { "@type": "ImageObject", contentUrl: preview, width: 1200, height: 630 },
    mainEntity: {
      "@type": "Person",
      "@id": origin + "#loic-belec",
      name: "Loïc Bélec",
      url: origin,
      description: stops[4].description,
      jobTitle: "Lead Data Architect",
      worksFor: {
        "@type": "Organization",
        name: "RTE",
        alternateName: "Réseau de Transport d’Électricité",
      },
      alumniOf: l.schools.map(([school]) => ({
        "@type": "CollegeOrUniversity",
        name: school.split(" · ")[0],
      })),
      sameAs: ["https://www.linkedin.com/in/loicbelec/"],
    },
  }
  const summary = stops[4].roles
    .map((i) => {
      const role = roles[i]
      return `<section>
  <small>${esc(role.date)}</small><h2>${esc(role.title)}</h2>
  <div class="company">${esc(role.company)}</div>
  <p>${esc(role.body)}</p>
  <div class="tags">${role.tags.map((t) => "<span>" + esc(t) + "</span>").join("")}</div>
</section>`
    })
    .join("\n")
  const schools = l.schools
    .map(
      ([name, date, degree]) =>
        `<div class="school"><strong>${esc(name)}</strong><span>${esc(degree)} · ${esc(date)}</span></div>`,
    )
    .join("\n")
  const html = `<!doctype html>
<html lang="${languages[code]}" data-route="${route}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(l.description)}">
<meta name="robots" content="max-image-preview:large">
<link rel="canonical" href="${origin + path}">
<link rel="alternate" hreflang="x-default" href="${origin}">
${alternate}
<link rel="icon" href="${base}assets/phare.svg" type="image/svg+xml">
<link rel="stylesheet" href="${base}${css}">
<meta property="og:type" content="profile">
<meta property="og:url" content="${origin + path}">
<meta property="og:site_name" content="Loïc Bélec">
<meta property="og:locale" content="${socialLocales[code]}">
${Object.keys(languages)
  .filter((key) => key !== code)
  .map((key) => `<meta property="og:locale:alternate" content="${socialLocales[key]}">`)
  .join("\n")}
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(l.description)}">
<meta property="og:image" content="${preview}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(l.alt)}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">
${JSON.stringify(profile, null, 2).replaceAll("<", "\\u003c")}
</script>
${scripts.map((name) => '<script src="' + base + name + '" defer></script>').join("\n")}
</head>
<body>
<main id="cv">
<h1>Loïc Bélec</h1>
<p>${esc(stops[4].description)}</p>
<p><a href="mailto:network@loicbelec.com">network@loicbelec.com</a> · <a href="https://www.linkedin.com/in/loicbelec/">linkedin.com/in/loicbelec</a> · <a href="https://pitgun.com/">pitgun.com</a></p>
<p class="static-links"><a download href="${base}assets/Loic-Belec-CV-${code}.pdf">${l.pdf}</a> · <span class="cv-languages"><a lang="fr" href="${base}fr/#cv">Français</a> · <a lang="en" href="${base}en/#cv">English</a> · <a lang="zh-Hans" href="${base}zh/#cv">简体中文</a></span></p>
${summary}
<div class="extra"><small>${l.education}</small><div>${schools}</div></div>
</main>
${shell}
<script id="translations" type="application/json">${JSON.stringify(route ? { [code]: locales[code] } : locales).replaceAll("<", "\\u003c")}</script>
</body>
</html>
`
  if (route) mkdirSync(route, { recursive: true })
  writeFileSync(path + "index.html", html)
}
writeFileSync(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entrypoints.map((code) => "  <url><loc>" + origin + (code ? code + "/" : "") + "</loc></url>").join("\n")}
</urlset>
`,
)
