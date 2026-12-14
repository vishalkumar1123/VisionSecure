const { test, expect } = require("@playwright/test")
const seoPages = require("../lib/seo-pages.json")

test.use({ launchOptions: { executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", args: ["--no-sandbox"] } })
const base = process.env.TEST_BASE_URL || "http://localhost:3000"

test.beforeEach(async ({ page }) => {
  await page.route("**/*", route => {
    const request = route.request()
    const sameOrigin = new URL(request.url()).origin === base
    return sameOrigin && request.method() === "GET" ? route.continue() : route.abort()
  })
})

test("Contact and service pages share the Home footer copy and service links", async ({ page }) => {
  await page.goto(base, { waitUntil: "domcontentloaded" })
  const paragraphs = page.locator("footer p")
  await expect(paragraphs).toHaveCount(4)
  await expect(paragraphs.first()).toContainText("provides security, networking and smart technology services")
  const homeCopy = await paragraphs.allTextContents()
  const links = paragraphs.locator('a[href^="/services/"]')
  const readLinks = () => links.evaluateAll(anchors => anchors.map(anchor => [anchor.textContent, anchor.getAttribute("href")]))
  await expect(links).toHaveCount(13)
  const homeLinks = await readLinks()

  for (const path of ["/contact", "/blog/how-to-choose-the-right-cctv-camera", "/services/cctv-surveillance"]) {
    await page.goto(base + path, { waitUntil: "domcontentloaded" })
    await expect(paragraphs).toHaveCount(4)
    expect(await paragraphs.allTextContents()).toEqual(homeCopy)
    expect(await readLinks()).toEqual(homeLinks)
  }

  const quote = page.getByRole("navigation", { name: "Footer support" }).getByRole("link", { name: "Request a Quote" })
  await expect(quote).toHaveAttribute("href", "/contact?service=cctv-surveillance")
})

for (const width of [320, 390, 640, 1440]) {
  test(`homepage content remains visible and responsive at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto(base)
    for (const heading of ["CCTV, Networking and Smart Technology Services in Lucknow", "Plan the Right System for Your Lucknow Property", "Security and Networking Planned Around Your Needs", "What Our Clients Say", "Brands We Work With", "Ready to Secure Your Property?"]) {
      await expect(page.getByRole("heading", { name: heading, exact: true })).toBeVisible()
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    const consultation = page.getByRole("button", { name: "Open Consultation Form" })
    expect(await consultation.evaluate(button => [...button.parentElement.children].every(control => {
      const box = control.getBoundingClientRect()
      return box.x >= 0 && box.right <= innerWidth
    }))).toBe(true)
    await expect(page.locator('footer nav[aria-label^="Footer "] a[href^="/services/"]')).toHaveCount(13)
    await expect(page.locator('footer p a[href="/"]', { hasText: "VisionSecure Smart Technologies" })).toHaveCount(1)
  })
}

test("homepage planning and footer use distinct labels and clean service URLs", async ({ page }) => {
  await page.goto(base)
  const planning = page.getByRole("region", { name: "Plan the Right System for Your Lucknow Property" })
  const links = [
    ["CCTV Installation Planning", "/services/cctv-surveillance"],
    ["LAN & Structured Cabling", "/services/networking-solutions"],
    ["Biometric Attendance Setup", "/services/biometric-attendance"],
    ["Maintenance Scope & AMC Options", "/services/it-support-amc"],
    ["Access Control", "/services/access-control-system"],
    ["Wi-Fi & Mesh Coverage", "/services/wifi-mesh-networking"],
    ["your enquiry", "/contact"],
  ]
  for (const [label, href] of links) {
    await expect(planning.getByRole("link", { name: label, exact: true })).toHaveAttribute("href", href)
  }
  await expect(planning.getByRole("link")).toHaveCount(links.length)
  const servicePaths = seoPages.filter(page => page.type === "service").map(page => page.path).sort()
  const footerLinks = page.locator('footer p a[href^="/services/"]')
  await expect(footerLinks).toHaveCount(servicePaths.length)
  const footerPaths = await footerLinks.evaluateAll(links => links.map(link => link.getAttribute("href")).sort())
  expect(footerPaths).toEqual(servicePaths)
  await expect(page.locator('a[href*="utm_source=chatgpt.com"]')).toHaveCount(0)
  await expect(page.getByRole("link", { name: "Customized Solutions", exact: true })).toHaveCount(1)
  await expect(page.locator("#services").getByText("Explore Wi-Fi & Mesh Networking", { exact: true })).toBeVisible()
  await expect(page.locator("#services").getByText("Explore IT Support & AMC", { exact: true })).toBeVisible()
})

test("four service slides retain matching content and destinations", async ({ page }) => {
  await page.goto(base)
  for (const [label, headline, slug] of [["CCTV", "CCTV Camera Installation In Lucknow", "cctv-surveillance"], ["Networking", "Office Networking & Wi-Fi Solutions In Lucknow", "networking-solutions"], ["Home Automation", "Home Automation Installation In Lucknow", "home-automation"], ["Attendance", "Biometric Attendance System Installation In Lucknow", "biometric-attendance"]]) {
    await page.getByRole("button", { name: label, exact: true }).click()
    const panel = page.locator("#home-service-panel")
    await expect(panel.getByRole("heading", { name: headline, exact: true })).toBeVisible()
    await expect(panel.locator(`a[href="/services/${slug}"]`)).toHaveCount(1)
    await expect(panel.locator(`a[href="/contact?service=${slug}"]`)).toHaveCount(1)
  }
})

test("first hero is eager and unselected backgrounds wait for their slide", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto(base)
  const hero = page.locator("#home")
  const first = hero.locator('img')
  await expect(first).toHaveCount(1)
  await expect(first).toHaveAttribute("loading", "eager")
  await expect(first).toHaveAttribute("fetchpriority", "high")

  await hero.getByRole("button", { name: "Networking", exact: true }).click()
  const label = "Networking service details from banner image"
  const background = hero.locator(`a[aria-label="${label}"]`)
  await expect(background).toHaveAttribute("href", "/services/networking-solutions")
  const networkImage = background.locator("img")
  await expect(networkImage).toBeAttached()
  await expect.poll(() => networkImage.evaluate(image => image.complete && image.naturalWidth > 0), {
    timeout: 15_000,
  }).toBe(true)
  await expect(hero.getByRole("link", { name: label })).toBeVisible()
  await expect(hero.locator("img")).toHaveCount(2)
  await expect(hero.locator('img[fetchpriority="high"]')).toHaveCount(1)
})

test("service slider advances automatically without playback controls", async ({ page }) => {
  await page.goto(base)
  const panel = page.locator("#home-service-panel")
  await expect(panel.getByRole("heading", { name: "CCTV Camera Installation In Lucknow", exact: true })).toBeVisible()
  await expect(page.locator("#home").getByRole("button", { name: /previous|next|play|pause/i })).toHaveCount(0)
  await expect(panel.getByRole("heading", { name: "Office Networking & Wi-Fi Solutions In Lucknow", exact: true })).toBeVisible({ timeout: 7500 })
})

test("dark homepage sections share the dashboard navy canvas and the wave paints in view", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto(base)
  const nav = page.getByRole("navigation", { name: "Primary navigation" })
  await nav.getByRole("button", { name: "Switch to dark mode" }).click()
  await expect(page.locator("html")).toHaveClass(/\bdark\b/)
  const whyChoose = page.getByRole("region", { name: /Security and Networking Planned Around/ })
  const canvas = whyChoose.locator("canvas.home-wave")
  await expect(page.locator("main")).toHaveCSS("background-color", "rgb(16, 23, 34)")
  await expect(whyChoose).toHaveCSS("background-color", "rgb(16, 23, 34)")
  await expect(whyChoose).toHaveCSS("border-top-color", "rgba(0, 0, 0, 0)")
  await expect(page.locator("footer")).toHaveCSS("background-color", "rgb(16, 23, 34)")
  await expect(canvas).toHaveAttribute("aria-hidden", "true")
  await expect(canvas).toHaveCSS("pointer-events", "none")
  expect(await canvas.getAttribute("data-rendered")).toBeNull()

  await canvas.scrollIntoViewIfNeeded()
  await expect(canvas).toHaveAttribute("data-rendered", "true")
  const firstFrame = await canvas.evaluate(element => element.toDataURL())
  await expect.poll(() => canvas.evaluate(element => element.toDataURL())).not.toBe(firstFrame)
  await expect(whyChoose.getByRole("link", { name: "Professional Technical Support" })).toHaveAttribute("href", "/services/it-support-amc")
})

for (const mode of ["mobile", "reduced motion"]) {
  test(`the wave uses its static backdrop with ${mode}`, async ({ page }) => {
    await page.setViewportSize({ width: mode === "mobile" ? 390 : 1440, height: 900 })
    if (mode === "reduced motion") await page.emulateMedia({ reducedMotion: "reduce" })
    await page.goto(base)
    const canvas = page.locator("canvas.home-wave")
    await canvas.scrollIntoViewIfNeeded()
    expect(await canvas.getAttribute("data-rendered")).toBeNull()
    await expect(canvas).toHaveCSS("background-size", "24px 24px")
  })
}

test("desktop consultation motion loads on scroll and supports pausing", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  const videoRequests = []
  page.on("request", request => {
    if (new URL(request.url()).pathname === "/images/consultation-background.mp4") videoRequests.push(request.url())
  })
  await page.goto(base)
  const banner = page.getByRole("region", { name: "Ready to Secure Your Property?" })
  const video = banner.locator("video")
  expect(await video.getAttribute("src")).toBeNull()
  expect(videoRequests).toHaveLength(0)
  await banner.scrollIntoViewIfNeeded()

  const pause = banner.getByRole("button", { name: "Pause background animation" })
  const play = banner.getByRole("button", { name: "Play background animation" })
  await expect(pause).toBeVisible({ timeout: 15_000 })
  await expect.poll(() => video.evaluate(el => el.currentTime > 0 && el.videoWidth === 1280)).toBe(true)
  expect(videoRequests.length).toBeGreaterThan(0)
  await expect(banner.getByRole("link", { name: "Discuss Your Requirements" })).toHaveAttribute("href", "/contact")
  await expect(banner.getByRole("link", { name: "Call Now" })).toHaveAttribute("href", "tel:+919872133840")
  await expect(banner.getByRole("button", { name: "Open Consultation Form" })).toBeEnabled()

  await pause.click()
  await expect(play).toBeVisible()
  expect(await video.evaluate(el => el.paused)).toBe(true)
  await play.press("Enter")
  await expect(pause).toBeVisible()

  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }))
  await expect.poll(() => video.evaluate(el => el.paused)).toBe(true)
})

for (const mode of ["mobile", "reduced motion", "data saver"]) {
  test(`consultation motion uses only its poster with ${mode}`, async ({ page }) => {
    await page.setViewportSize({ width: mode === "mobile" ? 390 : 1440, height: 900 })
    if (mode === "reduced motion") await page.emulateMedia({ reducedMotion: "reduce" })
    if (mode === "data saver") {
      await page.addInitScript(() => {
        Object.defineProperty(navigator, "connection", { value: Object.assign(new EventTarget(), { saveData: true }) })
      })
    }
    const videoRequests = []
    page.on("request", request => {
      if (new URL(request.url()).pathname === "/images/consultation-background.mp4") videoRequests.push(request.url())
    })
    await page.goto(base)
    const banner = page.getByRole("region", { name: "Ready to Secure Your Property?" })
    await banner.scrollIntoViewIfNeeded()
    await expect.poll(() => banner.locator("img").evaluate(img => img.complete && img.naturalWidth === 1280)).toBe(true)
    expect(await banner.locator("video").getAttribute("src")).toBeNull()
    expect(videoRequests).toHaveLength(0)
    await expect(banner.getByRole("button", { name: /background animation/ })).toHaveCount(0)
  })
}

test("Connect With Us uses accessible icon-only social links", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 })
  await page.goto(base)
  for (const [platform, href] of [["Facebook", "https://www.facebook.com/profile.php?id=61584897029759"], ["Instagram", "https://www.instagram.com/visionsecure_tech/"], ["YouTube", "https://www.youtube.com/@vishalkumar9004"], ["WhatsApp", "https://wa.me/919872133840"]]) {
    const link = page.getByRole("link", { name: `Visit VisionSecure on ${platform}`, exact: true })
    await expect(link).toHaveAttribute("href", href)
    await expect(link).toHaveAttribute("target", "_blank")
    await expect(link).toHaveAttribute("rel", /noopener/)
    await expect(link).toHaveText("")
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
})

test("VisionSecure assistant returns validated service actions before an explicit enquiry", async ({ page }) => {
  let assistantRequests = 0
  let leadRequests = 0
  await page.route("**/api/assistant", async route => {
    assistantRequests += 1
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ reply: "CCTV planning depends on entrances, coverage areas, cabling and recording needs.", service: { slug: "cctv-surveillance", title: "CCTV Surveillance", href: "/services/cctv-surveillance", contactHref: "/contact?service=cctv-surveillance" }, showContact: false, mode: "guided" }) })
  })
  await page.route("**/api/leads", async route => { leadRequests += 1; await route.fulfill({ status: 201, contentType: "application/json", body: JSON.stringify({ success: true }) }) })
  await page.goto(base)
  await page.getByRole("button", { name: "Ask VisionSecure AI", exact: true }).click()
  const assistant = page.getByLabel("VisionSecure AI Assistant")
  await expect(assistant.getByText("Do not share passwords, OTPs or API keys.", { exact: false })).toHaveCount(0)
  await expect(assistant.getByText("English, हिंदी या Hinglish", { exact: false })).toBeVisible()
  await expect(assistant.getByRole("textbox", { name: "Ask VisionSecure AI", exact: true })).toHaveAttribute("placeholder", "Ask in English, हिंदी or Hinglish")
  await assistant.getByRole("button", { name: "CCTV", exact: true }).click()
  await expect(assistant.getByText("CCTV planning depends on entrances", { exact: false })).toBeVisible()
  await expect(assistant.getByRole("link", { name: "Explore CCTV Surveillance", exact: true })).toHaveAttribute("href", "/services/cctv-surveillance")
  await expect(assistant.getByRole("link", { name: "Send an enquiry", exact: true })).toHaveAttribute("href", "/contact?service=cctv-surveillance")
  expect(assistantRequests).toBe(1)
  expect(leadRequests).toBe(0)
})

test("assistant enquiry handoff keeps personal details behind explicit submission", async ({ page }) => {
  let leadPayload = null
  await page.route("**/api/assistant", route => route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ reply: "Please complete the enquiry form when you are ready.", service: null, showContact: true, mode: "guided" }) }))
  await page.route("**/api/leads", async route => { leadPayload = route.request().postDataJSON(); await route.fulfill({ status: 201, contentType: "application/json", body: JSON.stringify({ success: true }) }) })
  await page.goto(base)
  await page.getByRole("button", { name: "Ask VisionSecure AI", exact: true }).click()
  const assistant = page.getByLabel("VisionSecure AI Assistant")
  await assistant.getByRole("button", { name: "Send an Enquiry", exact: true }).click()
  await expect(assistant.getByRole("textbox", { name: "Full name", exact: true })).toBeVisible()
  expect(leadPayload).toBeNull()
  await assistant.getByRole("textbox", { name: "Full name", exact: true }).fill("Mock Customer")
  await assistant.getByRole("textbox", { name: "Mobile number", exact: true }).fill("9876543210")
  await expect(assistant.getByRole("combobox", { name: "Service required", exact: true }).locator("option")).toHaveCount(14)
  await assistant.getByRole("combobox", { name: "Service required", exact: true }).selectOption({ label: "CCTV Surveillance" })
  await assistant.getByRole("textbox", { name: "Full Address", exact: true }).fill("Mock House, Mock Road, Lucknow")
  await assistant.getByRole("textbox", { name: "Requirement details", exact: true }).fill("Mock CCTV planning request")
  await assistant.getByRole("button", { name: "Send enquiry", exact: true }).click()
  await expect(assistant.getByText("Your enquiry has been received", { exact: false })).toBeVisible()
  expect(leadPayload).toMatchObject({ name: "Mock Customer", phone: "9876543210", address: "Mock House, Mock Road, Lucknow", service: "CCTV Surveillance", source: "AI Assistant" })
})
