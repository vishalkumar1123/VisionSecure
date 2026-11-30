const assert = require("node:assert/strict")
const fs = require("node:fs")
const path = require("node:path")
const test = require("node:test")
const ts = require("typescript")
const vm = require("node:vm")

let providerInput = null
let providerError = null
let providerResult = { output_parsed: { reply: "Use the CCTV service planning guidance.", serviceSlug: "cctv-surveillance", showContact: false } }
let rateError = null
let rateCalls = []

class CenterError extends Error {
  constructor(code, status = 400) { super(code); this.code = code; this.status = status }
}

const mocks = {
  "server-only": {},
  "openai": { __esModule: true, default: class { constructor(options) { this.options = options; this.responses = { parse: async input => { providerInput = input; if (providerError) throw providerError; return providerResult } } } } },
  "openai/helpers/zod": { zodTextFormat: () => ({ type: "json_schema" }) },
  "next/server": { NextResponse: { json: (body, init = {}) => new Response(JSON.stringify(body), { status: init.status || 200, headers: { "Content-Type": "application/json", ...(init.headers || {}) } }) } },
  "@/lib/mongodb": { connectDB: async () => undefined },
  "@/lib/customer-center/security": {
    CenterError,
    boundedBody: request => request.text(),
    limitRequest: async (...args) => { rateCalls.push(args); if (rateError) throw rateError },
  },
}

const cache = new Map()
function load(name) {
  if (Object.hasOwn(mocks, name)) return mocks[name]
  const file = path.resolve(name)
  if (cache.has(file)) return cache.get(file)
  const source = ts.transpileModule(fs.readFileSync(file, "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true } }).outputText
  const mod = { exports: {} }
  const req = request => {
    if (Object.hasOwn(mocks, request)) return mocks[request]
    if (!request.startsWith("@/") && !request.startsWith(".")) return require(request)
    const base = request.startsWith("@/") ? path.resolve(request.slice(2)) : path.resolve(path.dirname(file), request)
    return load([base, `${base}.ts`, `${base}.tsx`].find(candidate => fs.existsSync(candidate) && fs.statSync(candidate).isFile()))
  }
  vm.runInThisContext(`(function(require,module,exports){${source}\n})`, { filename: file })(req, mod, mod.exports)
  cache.set(file, mod.exports)
  return mod.exports
}

const route = load("app/api/assistant/route.ts")
const original = { key: process.env.OPENAI_API_KEY, model: process.env.OPENAI_MODEL, enabled: process.env.VISIONSECURE_PUBLIC_AI_ENABLED, name: process.env.VISIONSECURE_AI_INTEGRATION_NAME }
test.after(() => {
  for (const [key, value] of Object.entries({ OPENAI_API_KEY: original.key, OPENAI_MODEL: original.model, VISIONSECURE_PUBLIC_AI_ENABLED: original.enabled, VISIONSECURE_AI_INTEGRATION_NAME: original.name })) {
    if (value === undefined) delete process.env[key]
    else process.env[key] = value
  }
})

function request(body) {
  return new Request("http://localhost/api/assistant", { method: "POST", headers: { "Content-Type": "application/json", "x-forwarded-for": "203.0.113.8" }, body: JSON.stringify(body) })
}

test("provider call is server-only, bounded, non-stored and receives redacted customer text", async () => {
  process.env.VISIONSECURE_PUBLIC_AI_ENABLED = "true"
  process.env.OPENAI_API_KEY = "fixture-only"
  process.env.OPENAI_MODEL = "fixture-model"
  process.env.VISIONSECURE_AI_INTEGRATION_NAME = "VisionSecureTech"
  providerInput = null; providerError = null; rateError = null; rateCalls = []
  providerResult = { output_parsed: { reply: "Use the CCTV service planning guidance.", serviceSlug: "cctv-surveillance", showContact: false } }

  const response = await route.POST(request({ message: "CCTV for person@example.com +91 98765 43210 sk-proj-example123456789", history: [] }))
  const body = await response.json()
  assert.equal(response.status, 200)
  assert.equal(body.mode, "ai")
  assert.equal(body.service.href, "/services/cctv-surveillance")
  assert.equal(body.service.contactHref, "/contact?service=cctv-surveillance")
  assert.equal(providerInput.model, "fixture-model")
  assert.equal(providerInput.store, false)
  assert.equal(providerInput.max_output_tokens, 500)
  assert.equal(providerInput.metadata.integration, "VisionSecureTech")
  const serialized = JSON.stringify(providerInput.input)
  for (const secret of ["person@example.com", "98765", "sk-proj-example123456789", "fixture-only"]) assert.equal(serialized.includes(secret), false)
  assert.equal(rateCalls.length, 2)
})

test("provider failure returns deterministic guidance without exposing the provider error", async () => {
  providerError = Object.assign(new Error("sensitive provider detail"), { status: 503 })
  const response = await route.POST(request({ message: "Need mesh Wi-Fi coverage", history: [] }))
  const body = await response.json()
  assert.equal(response.status, 200)
  assert.equal(body.mode, "guided")
  assert.equal(body.service.slug, "wifi-mesh-networking")
  assert.equal(JSON.stringify(body).includes("sensitive provider detail"), false)
  providerError = null
})

test("public AI opt-in defaults to deterministic guidance", async () => {
  process.env.VISIONSECURE_PUBLIC_AI_ENABLED = "false"
  providerInput = null
  const response = await route.POST(request({ message: "Need biometric attendance", history: [] }))
  const body = await response.json()
  assert.equal(body.mode, "guided")
  assert.equal(body.service.slug, "biometric-attendance")
  assert.equal(providerInput, null)
})

test("rate limiting and invalid input return bounded visitor-safe errors", async () => {
  process.env.VISIONSECURE_PUBLIC_AI_ENABLED = "true"
  rateError = new CenterError("RATE_LIMITED", 429)
  let response = await route.POST(request({ message: "Need CCTV", history: [] }))
  assert.equal(response.status, 429)
  assert.deepEqual(await response.json(), { error: "Please wait a moment before asking another question." })
  rateError = null
  response = await route.POST(request({ message: "", history: [] }))
  assert.equal(response.status, 400)
})
