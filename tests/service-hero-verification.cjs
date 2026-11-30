// Usage: node tests/service-hero-verification.cjs http://localhost:4181 http://localhost:4182
// Set CHROME_PATH if the installed browser differs from the repo's Playwright config.
const assert = require("node:assert/strict")
const fs = require("node:fs/promises")
const path = require("node:path")
const { chromium, expect } = require("@playwright/test")
const seo = require("../lib/seo-pages.json")

const [before, after] = process.argv.slice(2)
const targets = [before, after].filter(Boolean)
assert(targets.length && targets.every(origin => /^http:\/\/(?:localhost|127\.0\.0\.1):\d+$/.test(origin)),
  "Supply isolated local baseline and candidate origins")
const expectedServices = seo.filter(page => page.type === "service")
const expectedLinks = {
  "cctv-surveillance": ["access-control-system", "it-support-amc"],
  "networking-solutions": ["wifi-mesh-networking", "server-networking-infrastructure", "it-support-amc"],
  "wifi-mesh-networking": ["networking-solutions", "home-automation"],
  "server-networking-infrastructure": ["networking-solutions", "it-support-amc"],
  "it-support-amc": ["cctv-surveillance", "networking-solutions"],
  "biometric-attendance": ["access-control-system"],
  "access-control-system": ["biometric-attendance", "video-door-phone", "smart-door-locks"],
  "video-door-phone": ["smart-door-locks", "access-control-system"],
  "smart-door-locks": ["video-door-phone", "access-control-system"],
  "home-automation": ["wifi-mesh-networking", "smart-door-locks"],
  "speaker-solutions": ["emergency-alarm-system"],
  "glass-break-alarm-system": ["cctv-surveillance", "emergency-alarm-system"],
  "emergency-alarm-system": ["glass-break-alarm-system", "speaker-solutions"],
}
const referencePaths = ["/", "/services/cctv-surveillance", "/services/networking-solutions"]
const output = path.join("test-results", "service-heroes")
const canonicalOrigin = "https://visionsecuretech.in"
const mobile = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, locale: "en-IN" }
const desktop = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, locale: "en-IN" }

async function localPage(browser, origin, options = mobile) {
  const context = await browser.newContext(options)
  await context.route("**/*", route => {
    const request = route.request()
    return new URL(request.url()).origin === origin && request.method() === "GET"
      ? route.continue()
      : route.abort()
  })
  await context.addInitScript(() => sessionStorage.setItem("leadPopupShown", "true"))
  return { context, page: await context.newPage() }
}

async function auditServices(browser, origin, candidate) {
  const { context, page } = await localPage(browser, origin)
  const failures = []
  const issues = []
  page.on("pageerror", error => issues.push(error.message))
  const rows = []
  try {
    for (const item of expectedServices) {
      issues.length = 0
      assert.equal((await page.goto(origin + item.path)).status(), 200, item.path)
      const row = await page.evaluate(candidate => {
        const headings = [...document.querySelectorAll("h1")]
        const hero = headings[0]?.closest("section")
        const image = hero?.querySelector("img")
        const crumbs = document.querySelector('nav[aria-label="Breadcrumb"]')
        const links = nodes => [...nodes].map(link => ({ text: link.textContent.trim(), href: link.getAttribute("href") }))
        const bodyLinks = document.querySelectorAll(candidate
          ? '#service-scope a[href^="/services/"], section[aria-labelledby="selection-heading"] a[href^="/services/"], section[aria-labelledby="related-service-heading"] a[href^="/services/"]'
          : 'main > section a[href^="/services/"]')
        const jsonLd = [...document.querySelectorAll('[type="application/ld+json"]')].flatMap(script => {
          const data = JSON.parse(script.textContent)
          return data["@graph"] ?? [data]
        })
        const link = document.querySelector('link[rel="canonical"]')
        const label = hero?.getAttribute("aria-roledescription")
        return {
          h1: headings.map(heading => heading.textContent.trim()),
          heroSlides: label === "carousel" || !!hero?.querySelector('button[aria-label*="slide"]'),
          title: document.title,
          description: document.querySelector('meta[name="description"]')?.content,
          canonical: link?.href,
          image: image ? {
            src: new URL(image.currentSrc || image.src).searchParams.get("url") ?? image.src,
            chosen: image.currentSrc,
            alt: image.alt,
            loaded: image.complete && image.naturalWidth > 0,
            loading: image.getAttribute("loading"),
            fetchPriority: image.fetchPriority,
            sizes: image.sizes,
          } : null,
          actions: links(hero?.querySelectorAll("a[href]") ?? []),
          bodyLinks: links(bodyLinks),
          crumbs: crumbs ? { current: crumbs.querySelector('[aria-current="page"]')?.textContent, links: links(crumbs.querySelectorAll("a[href]")) } : null,
          schema: {
            businesses: jsonLd.filter(data => data["@type"] === "LocalBusiness").map(data => data["@id"]),
            services: jsonLd.filter(data => data["@type"] === "Service").map(data => ({ url: data.url, provider: data.provider?.["@id"] })),
            breadcrumb: jsonLd.find(data => data["@type"] === "BreadcrumbList")?.itemListElement?.map(data => data.item),
          },
          overflow: document.documentElement.scrollWidth > innerWidth,
        }
      }, candidate)
      rows.push({ path: item.path, ...row, pageErrors: [...issues] })
      if (!candidate) continue
      if (referencePaths.includes(item.path)) {
        await page.screenshot({ path: path.join(output, `after-mobile-${item.path.split("/").at(-1)}.png`), animations: "disabled" })
      }

      try {
        assert.deepEqual(row.h1, [item.heading])
        assert.equal(row.title, item.title)
        assert.equal(row.description, item.description)
        assert.equal(row.canonical, canonicalOrigin + item.path)
        assert.equal(row.heroSlides, false)
        assert.equal(row.overflow, false)
        assert(row.image?.loaded)
        assert.notEqual(row.image.loading, "lazy")
        assert.deepEqual(row.crumbs.links.map(link => link.href), ["/", "/services"])
        assert.equal(row.schema.businesses.length, 1)
        assert.deepEqual(row.schema.services, [{ url: row.canonical, provider: row.schema.businesses[0] }])
        assert.deepEqual(row.schema.breadcrumb, [canonicalOrigin + "/", canonicalOrigin + "/services", row.canonical])
        assert.deepEqual(row.bodyLinks.map(link => link.href),
          expectedLinks[item.path.split("/").at(-1)].map(slug => `/services/${slug}`))
        assert.deepEqual(issues, [])

        const primary = row.actions.filter(link => link.href.startsWith("/contact?service="))
        const secondary = row.actions.filter(link => link.href.startsWith("#"))
        assert.equal(primary.length, 1)
        assert.equal(secondary.length, 1)
        const hero = page.locator("section").filter({ has: page.locator("h1") })
        const jump = hero.getByRole("link", { name: secondary[0].text, exact: true })
        const cta = hero.getByRole("link", { name: primary[0].text, exact: true })
        for (const action of [jump, cta]) {
          const box = await action.boundingBox()
          assert(box && box.height >= 44 && box.width >= 44, "CTA needs a 44px mobile tap target")
          await action.focus()
          assert.equal(await action.evaluate(el => {
            const style = getComputedStyle(el)
            return el.matches(":focus-visible") && (style.outlineStyle !== "none" || style.boxShadow !== "none")
          }), true, "CTA needs a visible keyboard focus style")
        }
        const section = page.locator(secondary[0].href)
        await expect(section).toHaveCount(1)
        await jump.press("Enter")
        await expect(page).toHaveURL(url => url.hash === secondary[0].href)
        await cta.press("Enter")
        await expect(page.locator("#contact-service")).toHaveText(row.crumbs.current)
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", canonicalOrigin + "/contact")
        await expect(page.locator("#contact-email")).toBeVisible()
        assert.equal(await page.locator("#contact-email").getAttribute("required"), null)
        rows.at(-1).cta = "Both keyboard actions and matching Contact preselection passed"
      } catch (error) {
        rows.at(-1).failure = error.message
        failures.push(`${item.path}: ${error.message}`)
      }
    }

    const sitemap = await (await context.request.get(origin + "/sitemap.xml")).text()
    const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1])
    const robots = await (await context.request.get(origin + "/robots.txt")).text()
    const auditedUrls = []
    if (candidate) {
      try {
        await page.goto(origin + "/contact?service=constructor")
        await expect(page.locator("#contact-service")).toHaveText("Select Service")
        await page.goto(origin + "/contact?service=CCTV%20Surveillance")
        await expect(page.locator("#contact-service")).toHaveText("CCTV Surveillance")
      } catch (error) {
        failures.push(`Contact compatibility: ${error.message}`)
      }
      assert.equal(new Set(urls).size, 28)
      assert.equal(urls.length, 28)
      for (const token of ["/api/", "/admin/", "/profile", "/register", canonicalOrigin + "/sitemap.xml"]) assert(robots.includes(token), token)
      const redirect = await context.request.get(origin + "/services", {
        headers: { host: "www.visionsecuretech.in" }, maxRedirects: 0,
      })
      assert.equal(redirect.status(), 308)
      assert.equal(redirect.headers().location, canonicalOrigin + "/services")
      for (const url of urls) {
        assert.equal(new URL(url).origin, canonicalOrigin)
        const response = await context.request.get(origin + new URL(url).pathname, { maxRedirects: 0 })
        assert.equal(response.status(), 200, `HTTP status for ${url}`)
        const canonicals = [...(await response.text()).matchAll(/<link rel="canonical" href="([^"]+)"\s*\/?\s*>/g)]
        assert.equal(canonicals.length, 1, `Canonical count for ${url}`)
        assert.equal(new URL(canonicals[0][1]).href, new URL(url).href, `Canonical URL for ${url}`)
        auditedUrls.push(url)
      }
      const destinations = new Set(rows.flatMap(row => row.bodyLinks.map(link => link.href)))
      for (const destination of destinations) {
        assert(urls.includes(canonicalOrigin + destination), destination)
      }
      assert.equal(new Set(rows.map(row => row.title)).size, 13)
      assert.equal(new Set(rows.map(row => row.description)).size, 13)
    }
    return { rows, urls, robots, auditedUrls, failures }
  } finally {
    await context.close()
  }
}

async function capture(browser, origin, route, stage, run) {
  const { context, page } = await localPage(browser, origin)
  try {
    const cdp = await context.newCDPSession(page)
    await cdp.send("Network.enable")
    await cdp.send("Network.setCacheDisabled", { cacheDisabled: true })
    await cdp.send("Network.emulateNetworkConditions", {
      offline: false, latency: 150, downloadThroughput: 1_600_000 / 8, uploadThroughput: 750_000 / 8,
    })
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 })
    const requests = []
    cdp.on("Network.requestWillBeSent", ({ request, type }) => {
      if (type === "Image") requests.push({ url: request.url, priority: request.initialPriority })
    })
    await page.addInitScript(() => {
      window.heroLab = { lcp: null, cls: 0 }
      new PerformanceObserver(list => {
        for (const entry of list.getEntries()) window.heroLab.lcp = Math.round(entry.startTime)
      }).observe({ type: "largest-contentful-paint", buffered: true })
      new PerformanceObserver(list => {
        for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.heroLab.cls += entry.value
      }).observe({ type: "layout-shift", buffered: true })
    })
    await page.goto(origin + route, { waitUntil: "load", timeout: 60_000 })
    await page.waitForTimeout(1000)
    const metrics = await page.evaluate(() => {
      const image = document.querySelector("h1")?.closest("section")?.querySelector("img")
      const resources = performance.getEntriesByType("resource")
      const imageUrl = image?.currentSrc
      const entry = resources.find(resource => resource.name === imageUrl)
      return {
        ...window.heroLab,
        fcp: Math.round(performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? 0),
        hero: imageUrl,
        loading: image?.getAttribute("loading"),
        fetchPriority: image?.fetchPriority,
        bytes: entry?.encodedBodySize ?? null,
        start: entry ? Math.round(entry.startTime) : null,
        imageRequests: resources.filter(resource => resource.initiatorType === "img").length,
        overflow: document.documentElement.scrollWidth > innerWidth,
      }
    })
    if (run === 1 && route !== "/") {
      await page.screenshot({ path: path.join(output, `${stage}-mobile-${route.split("/").at(-1)}.png`), animations: "disabled" })
    }
    return { route, stage, run, ...metrics, requests }
  } finally {
    await context.close()
  }
}

async function auditGallery(browser, origin, options) {
  const { context, page } = await localPage(browser, origin, options)
  try {
    await context.route("**/*.mp4", route => route.abort())
    await page.goto(origin + "/gallery")
    const firstCard = page.getByAltText("CP Plus IP CCTV Camera Installation", { exact: true })
    await firstCard.scrollIntoViewIfNeeded()
    await expect.poll(() => firstCard.evaluate(image => image.complete && image.naturalWidth > 0)).toBe(true)
    return await firstCard.evaluate(image => ({
      viewport: innerWidth,
      cardWidth: Math.round(image.getBoundingClientRect().width),
      chosenWidth: Number(new URL(image.currentSrc).searchParams.get("w")),
      sizes: image.sizes,
    }))
  } finally {
    await context.close()
  }
}

function summarize(results) {
  const medians = rows => Object.fromEntries(["fcp", "lcp", "cls", "bytes", "start", "imageRequests"].map(key => {
    const values = rows.map(row => row[key]).filter(Number.isFinite).sort((a, b) => a - b)
    return [key, values[Math.floor(values.length / 2)] ?? null]
  }))
  return referencePaths.flatMap(route => ["before", "after"].map(stage => ({
    route, stage, ...medians(results.filter(row => row.route === route && row.stage === stage)),
  })))
}

async function main() {
  await fs.mkdir(output, { recursive: true })
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe",
  })
  try {
    const baseline = await auditServices(browser, before, false)
    await fs.writeFile(path.join(output, "before.json"), JSON.stringify(baseline, null, 2))
    console.log(`Baseline: ${baseline.rows.length} service pages`)
    if (!after) return
    const candidate = await auditServices(browser, after, true)
    await fs.writeFile(path.join(output, "after.json"), JSON.stringify(candidate, null, 2))
    console.log(`Candidate: ${candidate.rows.length} service pages and ${candidate.auditedUrls.length} canonical URLs, ${candidate.failures.length} failures`)
    if (process.env.SERVICE_HERO_AUDIT_ONLY === "1") {
      assert.equal(candidate.failures.length, 0, candidate.failures.join("\n"))
      return
    }
    for (const origin of targets) {
      const { context, page } = await localPage(browser, origin)
      try {
        for (const route of referencePaths) await page.goto(origin + route)
      } finally {
        await context.close()
      }
    }
    const results = []
    for (const route of referencePaths) {
      for (let run = 1; run <= 3; run++) {
        for (const [stage, origin] of [["before", before], ["after", after]]) {
          results.push(await capture(browser, origin, route, stage, run))
        }
      }
    }
    const gallery = []
    for (const [stage, origin] of [["before", before], ["after", after]]) {
      for (const options of [mobile, { ...mobile, viewport: { width: 768, height: 900 } }, desktop]) {
        const measurement = await auditGallery(browser, origin, options)
        gallery.push({ stage, ...measurement })
        if (stage === "after") assert(!measurement.sizes.includes("max-w-"))
      }
    }
    const desktopChecks = []
    for (const route of [...expectedServices.map(item => item.path), "/gallery"]) {
      const { context, page } = await localPage(browser, after, desktop)
      try {
        await page.goto(after + route)
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)
        desktopChecks.push({ route, overflow })
        assert.equal(overflow, false, route)
      } finally {
        await context.close()
      }
    }
    await fs.writeFile(path.join(output, "performance.json"), JSON.stringify({
      browser: browser.version(),
      method: "Matched warm-up, then interleaved 3 fresh Chromium contexts per route and variant. Local webpack production builds, 390×844 at DPR 1, 4× CPU, 150ms latency, 1.6Mbps download. Disabled browser cache and blocked third-party/write requests. Observed until 1s after load. Local lab timing, not field data.",
      summary: summarize(results),
      results,
      desktopChecks,
      gallery,
    }, null, 2))
    assert.equal(candidate.failures.length, 0, candidate.failures.join("\n"))
    console.log("Verified 13 service pages, CTA preselection, and 28 sitemap canonicals.")
  } finally {
    await browser.close()
  }
}

main().catch(error => { console.error(error.message); process.exitCode = 1 })
