const { test, expect } = require("@playwright/test")
const seoPages = require("../lib/seo-pages.json")

const base = process.env.TEST_BASE_URL || "http://localhost:3000"
const canonicalOrigin = "https://visionsecuretech.in"
const servicePages = seoPages.filter(page => page.type === "service")
const servicePaths = new Set(servicePages.map(page => page.path))
const contextLinks = "#service-scope, section[aria-labelledby='selection-heading'], section[aria-labelledby='related-service-heading']"
const mobile = { width: 390, height: 844 }
const desktop = { width: 1440, height: 900 }

function openPage(page, route = "") {
  // Link assertions need the document, not below-the-fold image completion.
  return page.goto(base + route, { waitUntil: "domcontentloaded" })
}

function expectRoute(page, route) {
  return expect(page).toHaveURL(base + route, { timeout: 15_000 })
}

function expectCanonical(page, route) {
  const canonicals = page.locator('link[rel~="canonical" i]')
  return expect.poll(() => canonicals.evaluateAll(links => links.map(link => ({
    href: link.getAttribute("href"),
    inHead: document.head.contains(link),
  }))), {
    timeout: 15_000,
  }).toEqual([{ href: canonicalOrigin + route, inHead: true }])
}

async function expectServicePage(page, route) {
  await expectRoute(page, route)
  const heading = servicePages.find(service => service.path === route).heading
  await expect(page.getByRole("heading", { level: 1, name: heading, exact: true })).toBeVisible()
  await expectCanonical(page, route)
}

test.use({
  viewport: mobile,
  reducedMotion: "reduce",
  launchOptions: { executablePath: process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe" },
})

test.beforeEach(async ({ context }) => {
  expect(base).toMatch(/^http:\/\/(localhost|127\.0\.0\.1):\d+$/)
  await context.addInitScript(() => sessionStorage.setItem("leadPopupShown", "true"))
  await context.route("**/*", route => {
    const request = route.request()
    const url = new URL(request.url())
    if (url.origin === base && request.method() === "GET" && !url.pathname.startsWith("/api/")) return route.continue()
    return route.abort()
  })
})

async function expectScopeInView(page) {
  await expect(page.locator("#service-scope")).toHaveCount(1)
  const heading = page.locator("#service-scope-heading")
  await expect(heading).toBeVisible()
  await expect.poll(() => heading.evaluate(element => {
    const header = document.querySelector('nav[aria-label="Primary navigation"]').closest("header")
    const box = element.getBoundingClientRect()
    return box.top >= header.getBoundingClientRect().bottom && box.bottom <= innerHeight
  })).toBe(true)
}

async function expectContact(page, href, service) {
  await expectRoute(page, href)
  await expect(page.locator("#contact-service")).toHaveText(service)
  await expectCanonical(page, "/contact")
}

async function checkAttendanceScope(page, testInfo) {
  const scope = page.locator("#service-scope")
  await expect(scope.getByRole("heading", { name: "What’s Included in Your Biometric Attendance Setup?" })).toBeVisible()
  for (const title of ["Device setup", "Staff enrolment", "Shifts and reporting", "Testing and handover"]) {
    await expect(scope.getByRole("heading", { name: title, exact: true })).toBeVisible()
  }
  await expect(scope).toContainText("agreed quotation")
  await expect(scope.getByRole("link", { name: "door access control" })).toHaveAttribute("href", "/services/access-control-system")
  const screenshot = await page.screenshot({ path: testInfo.outputPath("attendance-scope.png"), animations: "disabled" })
  await testInfo.attach("Attendance scope after jump", { body: screenshot, contentType: "image/png" })
}

for (const { path } of servicePages) {
  test(`service links work for ${path}`, async ({ page }, testInfo) => {
    test.setTimeout(90_000)
    const href = "/contact?service=" + path.split("/").at(-1)
    const attendance = path === "/services/biometric-attendance"
    await openPage(page, path)
    await expectCanonical(page, path)
    const service = (await page.locator('nav[aria-label="Breadcrumb"] [aria-current="page"]').innerText()).trim()
    const hero = page.locator('section[aria-labelledby="service-heading"]')
    const quote = hero.getByRole("link", { name: /^Request .* Quote$/ })
    const scopeJump = hero.getByRole("link", { name: "See What’s Included" })
    const bottomQuote = page.getByRole("link", { name: "Discuss Your Requirements", exact: true })
    await expect(quote).toHaveAttribute("href", href)
    await expect(bottomQuote).toHaveAttribute("href", href)
    await expect(page.locator("header").first().locator(`a[href="${href}"]`)).toHaveCount(2)
    await expect(page.locator('footer nav[aria-label="Footer support"]').getByRole("link", { name: "Request a Quote" })).toHaveAttribute("href", href)
    await expect(scopeJump).toHaveAttribute("href", "#service-scope")
    const box = await quote.boundingBox()
    const jumpBox = await scopeJump.boundingBox()
    expect(box).not.toBeNull()
    expect(jumpBox).not.toBeNull()
    expect(Math.max(jumpBox.x - box.x - box.width, jumpBox.y - box.y - box.height)).toBeGreaterThanOrEqual(12)

    await scopeJump.click()
    await expectRoute(page, path + "#service-scope")
    await expectScopeInView(page)
    if (attendance) await checkAttendanceScope(page, testInfo)

    const relatedLinks = page.locator(contextLinks).locator('a[href^="/services/"]')
    const related = await relatedLinks.evaluateAll(links => links.map(link => ({
      href: link.getAttribute("href"),
      text: link.textContent.trim(),
    })))
    expect(related.length).toBeGreaterThan(0)
    expect(new Set(related.map(link => link.href)).size).toBe(related.length)

    await quote.click()
    await expectContact(page, href, service)
    await openPage(page, path)
    await bottomQuote.click()
    await expectContact(page, href, service)

    for (const link of related) {
      expect(servicePaths.has(link.href)).toBe(true)
      expect(link.href).not.toBe(path)
      expect(link.text).not.toMatch(/^(learn more|click here|view service)$/i)
      expect(link.text.length).toBeGreaterThan(2)
      await openPage(page, path)
      await relatedLinks.filter({ hasText: link.text }).click()
      await expectServicePage(page, link.href)
    }
    await testInfo.attach("Service link verification", {
      body: JSON.stringify({ service, quoteHref: href, topAndBottomSelected: service, scopeVisible: true, related }),
      contentType: "application/json",
    })
  })
}

for (const [source, destination] of [
  ["/services/cctv-surveillance", "/services/it-support-amc"],
  ["/services/networking-solutions", "/services/it-support-amc"],
  ["/services/networking-solutions", "/services/server-networking-infrastructure"],
  ["/services/it-support-amc", "/services/networking-solutions"],
]) {
  test(`canonical follows related navigation and browser history from ${source} to ${destination}`, async ({ page }) => {
    await openPage(page, destination)
    await expectServicePage(page, destination)

    await openPage(page, source)
    await expectServicePage(page, source)
    await page.locator(contextLinks).locator(`a[href="${destination}"]`).click()
    await expectServicePage(page, destination)

    await page.goBack()
    await expectServicePage(page, source)
    await page.goForward()
    await expectServicePage(page, destination)
  })
}

test("Attendance direct fragment and keyboard jump work on desktop", async ({ page }, testInfo) => {
  await page.setViewportSize(desktop)
  await page.emulateMedia({ reducedMotion: "no-preference" })
  const path = "/services/biometric-attendance"
  await openPage(page, path)
  const jump = page.getByRole("link", { name: "See What’s Included" })
  await jump.click()
  await expectRoute(page, path + "#service-scope")
  await expectScopeInView(page)
  await openPage(page, path)
  await jump.focus()
  await jump.press("Enter")
  await expectRoute(page, path + "#service-scope")
  await expectScopeInView(page)
  await expect(page.locator("#service-scope")).toBeFocused()
  await openPage(page, "/services")
  await openPage(page, path + "#service-scope")
  await expectScopeInView(page)
  await checkAttendanceScope(page, testInfo)
  await page.getByRole("link", { name: "Request an Attendance Quote" }).click()
  await expectContact(page, "/contact?service=biometric-attendance", "Biometric Attendance")
})

test("Home slider opens the matching service and prefills its quote", async ({ page }) => {
  test.setTimeout(90_000)
  for (const [label, slug, title] of [
    ["CCTV", "cctv-surveillance", "CCTV Surveillance"],
    ["Networking", "networking-solutions", "Networking Solutions"],
    ["Home Automation", "home-automation", "Home Automation"],
    ["Attendance", "biometric-attendance", "Biometric Attendance"],
  ]) {
    await openPage(page)
    await page.getByRole("button", { name: label, exact: true }).click()
    const panel = page.locator("#home-service-panel")
    await panel.locator(`a[href="/services/${slug}"]`).click()
    await expectRoute(page, "/services/" + slug)
    await openPage(page)
    await page.getByRole("button", { name: label, exact: true }).click()
    const href = "/contact?service=" + slug
    await panel.locator(`a[href="${href}"]`).click()
    await expectContact(page, href, title)
  }
})

test("Home and Services cards cover all 13 services and the directory opens Attendance", async ({ page }) => {
  await openPage(page)
  const home = page.locator("#services")
  const serviceHrefs = region => region.locator('a[href^="/services/"]').evaluateAll(links => links.map(link => link.getAttribute("href")).sort())
  expect(await serviceHrefs(home)).toEqual([...servicePaths].sort())
  await home.getByRole("link", { name: "View All Services" }).click()
  await expectRoute(page, "/services")
  const directory = page.locator("main > section").filter({ has: page.getByRole("tab", { name: "All solutions" }) })
  expect(await serviceHrefs(directory)).toEqual([...servicePaths].sort())
  await directory.locator('a[href="/services/biometric-attendance"]').click()
  await expectRoute(page, "/services/biometric-attendance")
})

test("Rendered internal hrefs use valid relative routes, existing fragments and clean canonicals", async ({ page, request }, testInfo) => {
  test.setTimeout(120_000)
  const links = new Set()
  for (const source of ["/", "/services", ...servicePaths]) {
    await openPage(page, source)
    const anchors = await page.locator("a[href]").evaluateAll(nodes => nodes.map(node => ({
      raw: node.getAttribute("href"),
      target: node.href,
      fragmentExists: node.getAttribute("href").startsWith("#") && !!document.getElementById(node.hash.slice(1)),
    })))
    for (const anchor of anchors) {
      const target = new URL(anchor.target)
      if (target.origin !== base && target.origin !== canonicalOrigin && !/^(localhost|127\.0\.0\.1)$|\.vercel\.app$/i.test(target.hostname)) continue
      expect(anchor.raw, source).toMatch(/^(\/(?!\/)|#[^#]+)/)
      if (anchor.raw.startsWith("#")) expect(anchor.fragmentExists, source + anchor.raw).toBe(true)
      if (target.pathname.startsWith("/services/")) {
        expect(servicePaths.has(target.pathname), anchor.raw).toBe(true)
        expect(target.search, anchor.raw).toBe("")
      }
      if (target.searchParams.has("service")) {
        expect(target.pathname).toBe("/contact")
        expect(servicePaths.has("/services/" + target.searchParams.get("service")), anchor.raw).toBe(true)
      }
      links.add(target.pathname + target.search)
    }
  }

  for (const href of links) {
    const response = await request.get(base + href, { maxRedirects: 0 })
    expect(response.status(), href).toBe(200)
  }
  const sitemap = await (await request.get(base + "/sitemap.xml")).text()
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]))
  expect(new Set(urls.map(url => url.href)).size).toBe(28)
  for (const url of urls) {
    expect(url.origin).toBe(canonicalOrigin)
    expect(url.search + url.hash).toBe("")
  }
  expect(urls.filter(url => url.pathname.startsWith("/services/")).map(url => url.pathname).sort()).toEqual([...servicePaths].sort())
  await testInfo.attach("Internal URL audit", { body: JSON.stringify({ routes: [...links].sort(), sitemapCount: urls.length }), contentType: "application/json" })
})

test("Contact accepts a legacy attendance label and keeps unknown values editable", async ({ page }) => {
  const legacy = "/contact?service=Biometric%20Attendance"
  await openPage(page, legacy)
  await expectContact(page, legacy, "Biometric Attendance")
  await openPage(page, "/contact?service=not-a-service")
  const serviceSelector = page.locator("#contact-service")
  await expect(serviceSelector).toHaveText("Select Service")
  // The server-rendered trigger can be visible before its client handler is ready.
  await expect(async () => {
    if (await serviceSelector.getAttribute("aria-expanded") !== "true") await serviceSelector.click({ timeout: 3000 })
    await expect(serviceSelector).toHaveAttribute("aria-expanded", "true", { timeout: 1000 })
  }).toPass({ timeout: 15_000 })
  await page.getByRole("option", { name: "Biometric Attendance", exact: true }).click()
  await expect(serviceSelector).toHaveText("Biometric Attendance")
})
