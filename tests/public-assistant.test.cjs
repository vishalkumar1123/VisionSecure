const assert = require("node:assert/strict")
const fs = require("node:fs")
const path = require("node:path")
const test = require("node:test")
const ts = require("typescript")
const vm = require("node:vm")

const cache = new Map()
function load(name) {
  const file = path.resolve(name)
  if (cache.has(file)) return cache.get(file)
  const source = ts.transpileModule(fs.readFileSync(file, "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true } }).outputText
  const mod = { exports: {} }
  const req = request => {
    if (!request.startsWith("@/") && !request.startsWith(".")) return require(request)
    const base = request.startsWith("@/") ? path.resolve(request.slice(2)) : path.resolve(path.dirname(file), request)
    return load([base, `${base}.ts`, `${base}.tsx`].find(candidate => fs.existsSync(candidate) && fs.statSync(candidate).isFile()))
  }
  vm.runInThisContext(`(function(require,module,exports){${source}\n})`, { filename: file })(req, mod, mod.exports)
  cache.set(file, mod.exports)
  return mod.exports
}

const { services } = load("lib/services.ts")
const { assistantServiceOptions } = load("lib/assistant-service-options.ts")
const { detectAssistantLanguage } = load("lib/assistant-language.ts")
const { assistantServiceAction, findAssistantService, localAssistantDecision, publicAssistantInstructions, redactAssistantText } = load("lib/public-assistant.ts")

test("public assistant options match all 13 real services without duplicate slugs", () => {
  assert.deepEqual(assistantServiceOptions.map(service => service.slug), services.map(service => service.slug))
  assert.equal(new Set(assistantServiceOptions.map(service => service.slug)).size, 13)
  for (const service of assistantServiceOptions) {
    const action = assistantServiceAction(service.slug)
    assert.deepEqual(action, { slug: service.slug, title: service.title, href: `/services/${service.slug}`, contactHref: `/contact?service=${service.slug}` })
  }
})

test("service intent routing covers every supported service", () => {
  const examples = {
    "cctv-surveillance": "Need CCTV camera recording",
    "biometric-attendance": "Fingerprint attendance for staff",
    "access-control-system": "RFID access control for doors",
    "networking-solutions": "LAN structured cabling for office",
    "wifi-mesh-networking": "Weak Wi-Fi needs mesh coverage",
    "it-support-amc": "Need preventive maintenance AMC",
    "server-networking-infrastructure": "Server rack and patch panel setup",
    "video-door-phone": "Video door phone for visitors",
    "smart-door-locks": "Need a keyless smart door lock",
    "home-automation": "Plan home automation and smart lighting",
    "speaker-solutions": "PA speaker announcement system",
    "glass-break-alarm-system": "Glass break sensor for showroom",
    "emergency-alarm-system": "Emergency panic alarm requirement",
  }
  for (const [slug, message] of Object.entries(examples)) assert.equal(findAssistantService(message), slug, message)
  assert.equal(findAssistantService("मुझे घर में सीसीटीवी कैमरा लगवाना है"), "cctv-surveillance")
  assert.equal(findAssistantService("ऑफिस में बायोमेट्रिक हाजिरी चाहिए"), "biometric-attendance")
  assert.equal(findAssistantService("घर में कमजोर सिग्नल के लिए वाईफाई चाहिए"), "wifi-mesh-networking")
})

test("guided replies naturally follow English, Hindi and Hinglish input", () => {
  const english = localAssistantDecision("I need CCTV for my office")
  const hindi = localAssistantDecision("मुझे घर में सीसीटीवी कैमरा लगवाना है")
  const hinglish = localAssistantDecision("Mujhe ghar me CCTV lagwana hai")
  assert.equal(detectAssistantLanguage("I need CCTV"), "english")
  assert.equal(detectAssistantLanguage("मुझे CCTV चाहिए"), "hindi")
  assert.equal(detectAssistantLanguage("Mujhe CCTV lagwana hai"), "hinglish")
  assert.match(english.reply, /Tell me the property type/i)
  assert.match(hindi.reply, /[\u0900-\u097f]/)
  assert.match(hindi.reply, /संपत्ति|उपकरण/)
  assert.match(hinglish.reply, /aap|bata dein/i)
  assert.doesNotMatch(hinglish.reply, /[\u0900-\u097f]/)
})

test("guided quotation response avoids invented prices and requires explicit enquiry submission", () => {
  const decision = localAssistantDecision("CCTV price and quotation")
  assert.equal(decision.serviceSlug, "cctv-surveillance")
  assert.equal(decision.showContact, true)
  assert.match(decision.reply, /layout|capacity|cabling|equipment|compatibility/i)
  assert.doesNotMatch(decision.reply, /₹|\$|free visit|guarantee|appointment confirmed/i)
})

test("provider input redacts secrets, email addresses and Indian phone numbers", () => {
  const cleaned = redactAssistantText("Secret sk-proj-example123456789, email person@example.com, phone +91 98765 43210")
  assert.equal(cleaned.includes("sk-proj-example123456789"), false)
  assert.equal(cleaned.includes("person@example.com"), false)
  assert.equal(cleaned.includes("98765"), false)
  assert.match(cleaned, /\[secret removed\].*\[email removed\].*\[phone removed\]/)
})

test("AI policy is grounded in every service and forbids unsupported promises", () => {
  const instructions = publicAssistantInstructions()
  for (const service of assistantServiceOptions) assert.match(instructions, new RegExp(service.slug))
  for (const guard of ["Never invent", "free visits", "appointments", "service areas", "Never request or reveal"]) assert.match(instructions, new RegExp(guard))
  for (const languageRule of ["natural English", "Devanagari Hindi", "Roman Hindi/English", "helpful human advisor"]) assert.match(instructions, new RegExp(languageRule))
})
