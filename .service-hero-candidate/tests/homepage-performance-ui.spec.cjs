const { test, expect } = require("@playwright/test")

test.use({ launchOptions: { executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", args: ["--no-sandbox"] } })
const base = process.env.TEST_BASE_URL || "http://localhost:3000"

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("leadPopupShown", "true"))
  await page.route("**/*", route => {
    const request = route.request()
    const sameOrigin = new URL(request.url()).origin === base
    return sameOrigin && request.method() === "GET" ? route.continue() : route.abort()
  })
})

for (const width of [320, 390, 1440]) {
  test(`homepage content remains visible and responsive at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto(base)
    for (const heading of ["CCTV, Networking and Smart Technology Services in Lucknow", "Security and Networking Planned Around Your Needs", "What Our Clients Say About VisionSecure Smart Technologies.", "We Work With The Best Brands", "Ready to Secure Your Property?"]) {
      await expect(page.getByRole("heading", { name: heading, exact: true })).toBeVisible()
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    await expect(page.locator('footer nav[aria-label^="Footer "] a[href^="/services/"]')).toHaveCount(13)
    await expect(page.locator('footer p a[href="/"]', { hasText: "VisionSecure Smart Technologies" })).toHaveCount(1)
  })
}

test("four service slides retain matching content and destinations", async ({ page }) => {
  await page.goto(base)
  for (const [label, headline, slug] of [["CCTV", "CCTV Camera Installation in Lucknow", "cctv-surveillance"], ["Networking", "Office Networking & Wi-Fi Solutions in Lucknow", "networking-solutions"], ["Home Automation", "Home Automation Installation in Lucknow", "home-automation"], ["Attendance", "Biometric Attendance System Installation in Lucknow", "biometric-attendance"]]) {
    await page.getByRole("button", { name: label, exact: true }).click()
    const panel = page.locator("#home-service-panel")
    await expect(panel.getByRole("heading", { name: headline, exact: true })).toBeVisible()
    await expect(panel.locator(`a[href="/services/${slug}"]`)).toHaveCount(1)
    await expect(panel.locator(`a[href="/contact?service=${slug}"]`)).toHaveCount(1)
  }
})

test("service slider advances automatically without playback controls", async ({ page }) => {
  await page.goto(base)
  const panel = page.locator("#home-service-panel")
  await expect(panel.getByRole("heading", { name: "CCTV Camera Installation in Lucknow", exact: true })).toBeVisible()
  await expect(page.locator("#home").getByRole("button", { name: /previous|next|play|pause/i })).toHaveCount(0)
  await expect(panel.getByRole("heading", { name: "Office Networking & Wi-Fi Solutions in Lucknow", exact: true })).toBeVisible({ timeout: 7500 })
})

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
