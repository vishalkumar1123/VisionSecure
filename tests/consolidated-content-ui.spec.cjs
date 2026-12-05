const {test,expect}=require('@playwright/test')
test.use({launchOptions:{executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--no-sandbox']}})
const base=process.env.SEO_TEST_BASE_URL||'http://localhost:3031'
const articleQuotes = [
  ['how-to-choose-the-right-cctv-camera', 'cctv-surveillance', 'CCTV Surveillance', 3],
  ['biometric-attendance-vs-manual-attendance', 'biometric-attendance', 'Biometric Attendance', 2],
  ['top-5-home-automation-features', 'home-automation', 'Home Automation', 2],
  ['understanding-ip-vs-analog-cctv', 'cctv-surveillance', 'CCTV Surveillance', 2],
  ['fire-safety-tips-commercial-buildings', 'emergency-alarm-system', 'Emergency Alarm System', 2],
  ['benefits-of-access-control-systems', 'access-control-system', 'Access Control System', 2],
  ['networking-structured-cabling-and-server-setup-guide', 'networking-solutions', 'Networking Solutions', 4],
]
const articles = articleQuotes.map(([slug]) => slug)
const quoteLabel = article => article === 'fire-safety-tips-commercial-buildings'
  ? 'Discuss emergency alarm requirements'
  : 'Discuss related requirements'
test.beforeEach(async({page})=>{await page.route('**/*',r=>new URL(r.request().url()).origin===base&&r.request().method()==='GET'?r.continue():r.abort())})
test.describe('FAQ without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('all FAQ categories and native answers are available without scripts', async ({ page }) => {
    await page.goto(base + '/faq', { waitUntil: 'domcontentloaded' })
    await expect(page.locator('#faq-answers > section:visible')).toHaveCount(6)
    const cameraQuestion = page.locator('#faq-cctv summary').first()
    await cameraQuestion.press('Enter')
    await expect(cameraQuestion.locator('..')).toHaveAttribute('open', '')
  })
})
test('legacy Home URLs permanently redirect to the canonical homepage', async ({ request }) => {
  for (const path of ['/home', '/home/']) {
    const response = await request.get(base + path, { maxRedirects: 0 })
    expect(response.status()).toBe(308)

    const destination = await request.get(base + path)
    expect(destination.status()).toBe(200)
    expect(destination.url()).toBe(base + '/')
    const html = await destination.text()
    const canonicals = [...html.matchAll(/<link\b[^>]*\brel="canonical"[^>]*\bhref="([^"]+)"/g)]
    expect(canonicals.map(([, href]) => href.replace(/\/$/, ''))).toEqual(['https://visionsecuretech.in'])
  }

  const www = await request.get(base + '/home', {
    headers: { Host: 'www.visionsecuretech.in' },
    maxRedirects: 0,
  })
  expect(www.status()).toBe(308)
  expect(www.headers().location).toBe('https://visionsecuretech.in/')
})
test('all seven articles retain one H1, real links, social metadata and shared schema identity',async({page})=>{
 for(const slug of articles){await page.goto(base+'/blog/'+slug);await expect(page.locator('main h1')).toHaveCount(1);await expect(page.locator('article.prose p').first()).not.toBeEmpty();const title=await page.title();expect(await page.locator('meta[property="og:title"]').getAttribute('content')).toBe(title);expect(await page.locator('meta[name="twitter:title"]').getAttribute('content')).toBe(title);const entities=await page.locator('script[type="application/ld+json"]').evaluateAll(nodes=>nodes.flatMap(n=>{const d=JSON.parse(n.textContent);return d['@graph']||[d]}));expect(entities.filter(e=>e['@type']==='LocalBusiness')).toHaveLength(1);const article=entities.find(e=>e['@type']==='BlogPosting');expect(article.headline).toBe(await page.locator('h1').textContent());expect(article.publisher['@id']).toBe('https://visionsecuretech.in/#business');expect(entities.filter(e=>e['@type']==='BreadcrumbList')).toHaveLength(1);expect(await page.getByRole('link',{name:quoteLabel(slug),exact:true}).getAttribute('href')).toMatch(/^\/contact\?service=/)}
})
for(const width of [320,390,1440])test(`priority content and scrollable comparisons at ${width}px`,async({page})=>{
 await page.setViewportSize({width,height:900})
 for(const slug of [articles[0],articles[6]]){await page.goto(base+'/blog/'+slug);const table=page.getByRole('table');await table.scrollIntoViewIfNeeded();await expect(table).toHaveCount(1);await expect(table.locator('th[scope="col"]')).toHaveCount(3);expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);const region=page.getByRole('region',{name:slug===articles[0]?'Camera styles at a glance':'Planning inputs and agreed outputs'});if(width<600){await region.focus();await page.keyboard.press('ArrowRight');expect(await region.evaluate(el=>el.scrollWidth)).toBeGreaterThan(await region.evaluate(el=>el.clientWidth))}await region.evaluate(el=>{el.scrollLeft=0});await page.screenshot({path:`docs/seo/screenshots/consolidated-table-${width}-${slug}.png`,animations:'disabled'})}
 await page.goto(base+'/services/access-control-system');await expect(page.getByRole('heading',{name:'Readers and credentials',exact:true})).toHaveCount(1);await expect(page.getByRole('heading',{name:'Permissions, logs and exit',exact:true})).toHaveCount(1);expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
 await page.goto(base+'/services/it-support-amc');await expect(page.getByRole('heading',{name:'From equipment review to agreed maintenance.',exact:true})).toHaveCount(1);await expect(page.getByRole('heading',{name:'Agreeing your maintenance scope',exact:true})).toHaveCount(1);await expect(page.getByRole('heading',{name:'Agreeing your maintenance scope',exact:true}).locator('..')).not.toContainText('installation');await expect(page.getByText('Maintenance records',{exact:true})).toHaveCount(1)
})
for (const [article, service, label, quoteLinks] of articleQuotes) {
  test(`blog quote links preselect ${service} from ${article}`, async ({ page, request }) => {
    const destination = `/contact?service=${service}`
    const legacyDestination = `/contact?service=${encodeURIComponent(label)}`
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 900 })
      await page.goto(`${base}/blog/${article}`, { waitUntil: 'domcontentloaded' })
      const links = page.locator('a[href^="/contact?service="]')
      await expect(links).toHaveCount(quoteLinks)
      expect(await links.evaluateAll(nodes => nodes.map(link => link.getAttribute('href')))).toEqual(
        Array(quoteLinks).fill(destination)
      )
      await page.getByRole('link', { name: quoteLabel(article), exact: true }).click()
      await expect(page).toHaveURL(base + destination)
      await expect(page.locator('#contact-service')).toHaveText(label)
    }
    await page.goto(base + legacyDestination, { waitUntil: 'domcontentloaded' })
    await expect(page.locator('#contact-service')).toHaveText(label)

    for (const path of [destination, legacyDestination]) {
      const response = await request.get(base + path)
      expect(response.status()).toBe(200)
      const html = await response.text()
      const canonicals = [...html.matchAll(/<link\b[^>]*\brel="canonical"[^>]*\bhref="([^"]+)"/g)]
      expect(canonicals.map(([, href]) => href)).toEqual(['https://visionsecuretech.in/contact'])
    }
  })
}
test('workbook contextual links appear in the article body and server planning', async ({ page }) => {
  const bodyLinks = [
    ['biometric-attendance-vs-manual-attendance', 'biometric-attendance'],
    ['top-5-home-automation-features', 'home-automation'],
    ['fire-safety-tips-commercial-buildings', 'emergency-alarm-system'],
    ['benefits-of-access-control-systems', 'access-control-system'],
  ]
  for (const [article, service] of bodyLinks) {
    await page.goto(`${base}/blog/${article}`, { waitUntil: 'domcontentloaded' })
    await expect(page.locator(`article a[href="/services/${service}"]`)).toHaveCount(1)
  }
  await page.goto(base + '/services/server-networking-infrastructure', { waitUntil: 'domcontentloaded' })
  const guide = page.locator('section[aria-labelledby="selection-heading"]').getByRole('link', {
    name: 'structured cabling and server room guide', exact: true,
  })
  await expect(guide).toHaveAttribute('href', '/blog/networking-structured-cabling-and-server-setup-guide')
  await guide.click()
  await expect(page).toHaveURL(base + '/blog/networking-structured-cabling-and-server-setup-guide')
})
test('consultation opens on request and keeps keyboard focus inside until close', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(base)
  const trigger = page.getByRole('button', { name: 'Open Consultation Form' })
  const dialog = page.getByRole('dialog', { name: 'Security consultation' })
  await expect(page.getByRole('link', { name: 'Request a CCTV Quote' })).toBeVisible()
  await page.waitForTimeout(5000)
  await expect(dialog).toBeHidden()
  await trigger.focus()
  await trigger.press('Enter')
  await expect(dialog).toBeVisible()
  await expect.poll(() => page.locator('#home h1').evaluate(element => Boolean(element.closest('[aria-hidden="true"]')))).toBe(true)
  await expect.poll(() => page.locator('body').evaluate(element => getComputedStyle(element).pointerEvents)).toBe('none')
  const close = dialog.getByRole('button', { name: 'Close consultation' })
  const submit = dialog.getByRole('button', { name: 'Submit enquiry', exact: true })
  await expect(submit).toBeVisible()
  await expect(close).toBeFocused()
  await close.press('Shift+Tab')
  expect(await page.evaluate(() => !!document.activeElement.closest('[role="dialog"]'))).toBe(true)
  await submit.scrollIntoViewIfNeeded()
  const box = await submit.boundingBox()
  expect(box.y).toBeGreaterThanOrEqual(0)
  expect(box.y + box.height).toBeLessThanOrEqual(844)
  await page.screenshot({ path: testInfo.outputPath('consultation-mobile.png'), animations: 'disabled' })
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
  await trigger.click()
  await close.click()
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})
