const assert = require("node:assert/strict")
const fs = require("node:fs")
const http = require("node:http")
const path = require("node:path")
const seoPages = require("../lib/seo-pages.json")

// Usage: node tests/search-indexing-audit.cjs http://localhost:4184 test-results/local-indexing-audit.json
const [origin, output] = process.argv.slice(2)
assert.match(origin ?? "", /^http:\/\/(localhost|127\.0\.0\.1):\d+$/, "Use a localhost preview")
const canonicalOrigin = "https://visionsecuretech.in"
const authoringBase = path.join(__dirname, "..")
const observedPaths = ["/", "/contact?service=Biometric%20Attendance", "/about"]
const blogSource = fs.readFileSync(path.join(authoringBase, "lib/blogs.ts"), "utf8")
const expectedPaths = [
  ...seoPages.map(page => page.path),
  ...[...blogSource.matchAll(/^\s*slug: "([^"]+)",\s*$/gm)].map(match => "/blog/" + match[1]),
]
const expectedSitemap = expectedPaths.map(path => new URL(path, canonicalOrigin).href)

function read(route, host) {
  return new Promise((resolve, reject) => {
    const req = http.get(origin + route, {
      headers: { "accept-encoding": "identity", ...(host ? { host } : {}) },
      timeout: 15_000,
    }, response => {
      let body = ""
      response.setEncoding("utf8")
      response.on("data", chunk => {
        body += chunk
        if (body.length > 2_000_000) req.destroy(new Error("Response exceeded audit limit: " + route))
      })
      response.on("end", () => resolve({ body, status: response.statusCode, headers: response.headers }))
      response.on("error", reject)
    })
    req.on("timeout", () => req.destroy(new Error("Request timed out: " + route)))
    req.on("error", reject)
  })
}

function attribute(tag, name) {
  return new RegExp(`(?:^|\\s)${name}=(["'])(.*?)\\1`, "i").exec(tag)?.[2] ?? ""
}

function inspect(body) {
  const canonicals = [...body.matchAll(/<link\b[^>]+>/gi)]
    .map(match => match[0])
    .filter(tag => attribute(tag, "rel").split(/\s+/).includes("canonical"))
    .map(tag => new URL(attribute(tag, "href")).href)
  const robots = [...body.matchAll(/<meta\b[^>]+>/gi)]
    .map(match => match[0])
    .filter(tag => /^(robots|googlebot|bingbot)$/i.test(attribute(tag, "name")))
    .map(tag => attribute(tag, "content"))
  const title = body.match(/<title>(.*?)<\/title>/i)?.[1]
  const h1 = [...body.matchAll(/<h1\b[^>]*>(.*?)<\/h1>/gis)].map(match =>
    match[1].replace(/<[^>]+>/g, "").replaceAll("&amp;", "&").replace(/\s+/g, " ").trim())
  return { canonicals, robots, title, h1 }
}

async function main() {
  const sitemap = await read("/sitemap.xml")
  assert.equal(sitemap.status, 200)
  assert.equal(expectedSitemap.length, 28)
  const published = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map(match => new URL(match[1]).href)
  assert.deepEqual(published.sort(), [...expectedSitemap].sort())

  const robots = await read("/robots.txt")
  assert.equal(robots.status, 200)
  const disallowed = [...robots.body.matchAll(/^Disallow:\s*(\S+)\s*$/gmi)].map(match => match[1])
  assert.deepEqual(disallowed.sort(), ["/admin/", "/api/", "/profile", "/register"])
  assert.match(robots.body, /^Allow:\s*\/\s*$/mi)
  assert.match(robots.body, /^Sitemap:\s*https:\/\/visionsecuretech\.in\/sitemap\.xml\s*$/mi)

  const publicPages = []
  for (const route of expectedPaths) {
    const { body, status, headers } = await read(route)
    const info = inspect(body)
    const xRobots = headers["x-robots-tag"] ?? ""
    assert.equal(status, 200, route)
    assert.deepEqual(info.canonicals, [new URL(route, canonicalOrigin).href], route)
    assert.doesNotMatch([...info.robots, xRobots].join(" "), /\b(?:noindex|none)\b/i, route)
    assert.equal(info.h1.length, 1, route)
    if (route === "/") {
      assert.equal(info.title?.replaceAll("&amp;", "&"), "Security & Networking in Lucknow | VisionSecure")
      assert.deepEqual(info.h1, ["Security, Networking & Smart Solutions in Lucknow"])
    }
    publicPages.push({ route, status, ...info, xRobots, sitemap: true, googleIndexStatus: "Not verified" })
  }

  const observedExamples = []
  for (const route of observedPaths) {
    const observedUrl = "https://www.visionsecuretech.in" + route
    const redirect = await read(route, "www.visionsecuretech.in")
    assert.equal(redirect.status, 308, observedUrl)
    assert.equal(new URL(redirect.headers.location).href, new URL(route, canonicalOrigin).href, observedUrl)
    const end = await read(route)
    assert.equal(end.status, 200, observedUrl)
    const cleanPath = new URL(route, canonicalOrigin).pathname
    const canonical = new URL(cleanPath, canonicalOrigin).href
    assert.deepEqual(inspect(end.body).canonicals, [canonical], observedUrl)
    observedExamples.push({
      observedUrl, redirect: redirect.status, location: redirect.headers.location,
      finalStatus: end.status, canonical, canonicalInSitemap: published.includes(canonical),
      isExactSitemapEntry: published.includes(new URL(observedUrl).href),
      googleIndexStatus: "Not verified",
    })
  }

  const exclusions = []
  for (const route of ["/admin/login", "/profile", "/register", "/inquiry", "/api/leads"]) {
    const { status, headers } = await read(route)
    const xRobots = headers["x-robots-tag"] ?? ""
    assert.match(xRobots, /\bnoindex\b/i, route)
    assert(!published.includes(canonicalOrigin + route), route)
    if (route === "/api/leads") assert.equal(status, 401, route)
    exclusions.push({ route, status, xRobots, sitemap: false })
  }

  const admin = await read("/admin/leads")
  assert.equal(admin.status, 307)
  assert.equal(new URL(admin.headers.location, origin).pathname, "/admin/login")
  exclusions.push({ route: "/admin/leads", status: admin.status, location: admin.headers.location, sitemap: false })

  const report = {
    origin, method: "Local read-only HTTP responses", publicPages, observedExamples, exclusions,
    sitemapCount: published.length, robotsDisallow: disallowed,
    searchConsole: "Workbook supplied observed URL variants. Selected canonical, index verdict, and affected exclusion examples were not supplied.",
  }
  if (output) {
    const resolved = path.resolve(output)
    const evidenceDir = path.join(authoringBase, "test-results") + path.sep
    assert(resolved.startsWith(evidenceDir), "Write only below test-results")
    fs.mkdirSync(path.dirname(resolved), { recursive: true })
    fs.writeFileSync(resolved, JSON.stringify(report, null, 2) + "\n")
  }
  console.log(`PASS ${publicPages.length} canonical public pages, ${observedExamples.length} observed www variants, ${exclusions.length} exclusions.`)
}

main().catch(error => {
  console.error(error)
  process.exitCode = 1
})
