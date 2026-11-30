// Usage: node tests/lcp-audit.cjs http://localhost:4185 [http://localhost:4186]
// For separate sessions, set LCP_STAGE=before/after. Set CHROME_PATH for a different browser path.
const assert = require("node:assert/strict")
const fs = require("node:fs/promises")
const path = require("node:path")
const { chromium } = require("@playwright/test")

const [baseline, candidate] = process.argv.slice(2)
const stage = process.env.LCP_STAGE || "before"
const origins = candidate ? [["before", baseline], ["after", candidate]] : [[stage, baseline]]
assert(["before", "after"].includes(stage), "LCP_STAGE must be before or after")
assert(origins.every(([, origin]) => /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin)), "Only loopback production previews are allowed")

const routes = ["/", "/services/cctv-surveillance", "/services/networking-solutions"]
const profiles = [
  { name: "mobile", viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, cpu: 4, latency: 150, down: 1_600_000, up: 750_000 },
  { name: "desktop", viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, isMobile: false, hasTouch: false, cpu: 1, latency: 40, down: 10_000_000, up: 2_000_000 },
]
const runs = 3
const observationMs = 8500
const output = process.env.LCP_OUTPUT || path.join("test-results", `lcp-audit-${candidate ? "paired" : stage}.json`)
const chromePath = process.env.CHROME_PATH || (process.platform === "win32" ? "C:/Program Files/Google/Chrome/Application/chrome.exe" : undefined)

async function newContext(browser, origin, { viewport, deviceScaleFactor, isMobile, hasTouch }) {
  const context = await browser.newContext({ viewport, deviceScaleFactor, isMobile, hasTouch, serviceWorkers: "block", locale: "en-IN" })
  await context.route("**/*", route => {
    const request = route.request()
    const url = new URL(request.url())
    return url.origin === origin && request.method() === "GET" && !url.pathname.startsWith("/api/")
      ? route.continue()
      : route.abort()
  })
  return context
}

async function warm(browser, origin, route, profile) {
  const context = await newContext(browser, origin, profile)
  try {
    const page = await context.newPage()
    const response = await page.goto(origin + route, { waitUntil: "domcontentloaded" })
    assert.equal(response.status(), 200)
    await page.locator('main section img[loading="eager"]').first().evaluate(image => image.decode())
  } finally {
    await context.close()
  }
}

async function measure(browser, origin, route, profile, run, variant) {
  const context = await newContext(browser, origin, profile)
  try {
    const page = await context.newPage()
    const cdp = await context.newCDPSession(page)
    const imageRequests = []
    cdp.on("Network.requestWillBeSent", ({ type, request }) => {
      if (type === "Image" && request.url.startsWith(origin + "/")) imageRequests.push({ url: request.url, priority: request.initialPriority })
    })
    await cdp.send("Network.enable")
    await cdp.send("Network.setCacheDisabled", { cacheDisabled: true })
    await cdp.send("Network.emulateNetworkConditions", {
      offline: false,
      latency: profile.latency,
      downloadThroughput: profile.down / 8,
      uploadThroughput: profile.up / 8,
    })
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: profile.cpu })
    await context.addInitScript(() => {
      const audit = { candidates: [], shifts: [], longTasks: [], popupAt: null }
      window.lcpAudit = audit
      new PerformanceObserver(list => {
        for (const entry of list.getEntries()) {
          const element = entry.element
          audit.candidates.push({
            at: entry.startTime,
            renderTime: entry.renderTime,
            loadTime: entry.loadTime,
            size: entry.size,
            url: entry.url || element?.currentSrc || null,
            tag: element?.tagName || null,
            id: element?.id || null,
            hint: element?.tagName === "IMG" ? element.alt : element?.textContent?.trim().slice(0, 100),
            inPopup: !!element?.closest('[role="dialog"]'),
          })
        }
      }).observe({ type: "largest-contentful-paint", buffered: true })
      new PerformanceObserver(list => {
        for (const entry of list.getEntries()) if (!entry.hadRecentInput) audit.shifts.push({ at: entry.startTime, value: entry.value })
      }).observe({ type: "layout-shift", buffered: true })
      new PerformanceObserver(list => {
        for (const entry of list.getEntries()) audit.longTasks.push({ at: entry.startTime, duration: entry.duration })
      }).observe({ type: "longtask", buffered: true })
      const popupObserver = new MutationObserver(() => {
        if (!document.querySelector('[role="dialog"][data-state="open"]')) return
        audit.popupAt = performance.now()
        popupObserver.disconnect()
      })
      popupObserver.observe(document, { childList: true, subtree: true })
    })

    const response = await page.goto(origin + route, { waitUntil: "commit", timeout: 40_000 })
    assert.equal(response.status(), 200)
    await page.waitForFunction(cutoff => performance.now() >= cutoff && !!window.lcpAudit, observationMs, { timeout: 30_000, polling: 150 })
    const metrics = await page.evaluate(cutoff => {
      const audit = window.lcpAudit
      const nav = performance.getEntriesByType("navigation")[0]
      const resources = performance.getEntriesByType("resource")
      const num = value => Number.isFinite(value) ? Math.round(value) : null
      const candidateEvents = audit.candidates.filter(entry => entry.at <= cutoff)
      const last = candidateEvents.at(-1)
      const lcpResource = last?.url ? resources.find(entry => entry.name === last.url) : null
      const requestStart = lcpResource ? lcpResource.requestStart || lcpResource.startTime : null
      const heroImage = document.querySelector('main section img[loading="eager"], main section img[fetchpriority="high"]')
      const heroTiming = heroImage?.currentSrc ? resources.find(entry => entry.name === heroImage.currentSrc) : null
      return {
        fcp: num(performance.getEntriesByName("first-contentful-paint")[0]?.startTime),
        lcp: num(last?.at),
        cls: audit.shifts.filter(entry => entry.at <= cutoff).reduce((sum, entry) => sum + entry.value, 0),
        ttfb: num(nav?.responseStart),
        phases: {
          requestDelay: lcpResource ? num(Math.max(0, requestStart - nav.responseStart)) : last?.url ? null : 0,
          transfer: lcpResource ? num(lcpResource.responseEnd - requestStart) : last?.url ? null : 0,
          renderDelay: last && (!last.url || lcpResource) ? num(Math.max(0, last.at - (lcpResource?.responseEnd ?? nav.responseStart))) : null,
        },
        hero: heroImage ? {
          url: heroImage.currentSrc,
          start: num(heroTiming?.startTime),
          requestStart: num(heroTiming?.requestStart),
          responseEnd: num(heroTiming?.responseEnd),
          bytes: heroTiming?.encodedBodySize ?? null,
          priority: heroImage.fetchPriority,
          loading: heroImage.loading,
        } : null,
        lcpElement: last || null,
        lcpCandidates: candidateEvents,
        popupAt: audit.popupAt !== null && audit.popupAt <= cutoff ? num(audit.popupAt) : null,
        criticalResources: resources.filter(entry => entry.startTime < (last?.at ?? cutoff) &&
          (["css", "script"].includes(entry.initiatorType) || /\.(css|woff2)(?:$|\?)/.test(entry.name)))
          .map(entry => ({ url: entry.name, type: entry.initiatorType, start: num(entry.startTime), end: num(entry.responseEnd), bytes: entry.encodedBodySize })),
        longTasksBeforeLcp: audit.longTasks.filter(entry => entry.at < (last?.at ?? cutoff)),
      }
    }, observationMs)
    assert(metrics.lcpElement, `No LCP observed for ${variant} ${profile.name} ${route} run ${run}`)
    return { variant, profile: profile.name, route, run, ...metrics, imageRequests }
  } finally {
    await context.close()
  }
}

function summary(results) {
  const median = values => {
    const numbers = values.filter(Number.isFinite).sort((a, b) => a - b)
    return numbers.length ? numbers[Math.floor(numbers.length / 2)] : null
  }
  return origins.flatMap(([variant]) => profiles.flatMap(({ name: profile }) => routes.map(route => {
    const rows = results.filter(result => result.variant === variant && result.profile === profile && result.route === route)
    return {
      variant, profile, route, runs: rows.length,
      ...Object.fromEntries(["fcp", "lcp", "cls", "ttfb", "popupAt"].map(key => [key, median(rows.map(row => row[key]))])),
      ...Object.fromEntries(["requestDelay", "transfer", "renderDelay"].map(key => [key, median(rows.map(row => row.phases[key]))])),
      heroBytes: median(rows.map(row => row.hero?.bytes)),
      heroRequestStart: median(rows.map(row => row.hero?.requestStart)),
      lcpElements: rows.map(row => ({ tag: row.lcpElement.tag, url: row.lcpElement.url, hint: row.lcpElement.hint })),
    }
  })))
}

async function main() {
  const browser = await chromium.launch({ executablePath: chromePath })
  try {
    await fs.mkdir(path.dirname(output), { recursive: true })
    const results = []
    for (const profile of profiles) {
      for (const route of routes) for (const [, origin] of origins) await warm(browser, origin, route, profile)
      for (let run = 1; run <= runs; run++) {
        for (const route of routes) {
          const order = run % 2 === 1 ? origins : [...origins].reverse()
          for (const [variant, origin] of order) {
            const row = await measure(browser, origin, route, profile, run, variant)
            results.push(row)
            console.log(JSON.stringify({ variant, profile: profile.name, route, run, lcp: row.lcp, ttfb: row.ttfb,
              phases: row.phases, tag: row.lcpElement.tag, image: row.lcpElement.url, hint: row.lcpElement.hint,
              hero: row.hero, popupAt: row.popupAt, cls: row.cls }))
          }
        }
      }
    }
    await fs.writeFile(output, JSON.stringify({
      browser: browser.version(), profiles, observationMs, method: {
        warmup: "One untimed navigation and eager hero decode per route, profile and build, to warm the optimizer cache.",
        measured: "Three serial navigations per route, profile and build, each in a fresh context with cache disabled, no input, and the same CDP profile. When both origins are supplied, variant order alternates by run.",
        isolation: "External requests, API calls and non-GET requests blocked. Popup behavior is observed normally in each fresh session.",
        phases: "Milliseconds from navigation start. TTFB is nav.responseStart. Image request delay ends at resource.requestStart, transfer ends at responseEnd, and render delay ends at LCP. Text LCP assigns all post-TTFB time to render delay. Missing resource timings are null.",
        cls: "Sum of initial-window layout shifts without recent input, over the same 8.5s window.",
      }, summary: summary(results), results,
    }, null, 2) + "\n")
    console.log(`Wrote ${results.length} runs to ${output}`)
  } finally {
    await browser.close()
  }
}

main().catch(error => { console.error(error); process.exitCode = 1 })
