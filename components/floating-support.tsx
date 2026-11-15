"use client"

import { FormEvent, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { CheckCircle2, Loader2, Send, Sparkles, X } from "lucide-react"
import { FaWhatsapp } from "react-icons/fa"

import { assistantServiceOptions, type AssistantServiceSlug } from "@/lib/assistant-service-options"
import { detectAssistantLanguage, networkFallbackReply } from "@/lib/assistant-language"

type ServiceAction = {
  slug: AssistantServiceSlug
  title: string
  href: string
  contactHref: string
}
type Message = { from: "agent" | "user"; text: string; service?: ServiceAction | null }
type Lead = { name: string; phone: string; email: string; address: string; service: string; message: string }
type QuickOption = {
  label: string
  prompt?: string
  serviceSlug?: AssistantServiceSlug
  followUps?: string
  showContact?: boolean
  reset?: boolean
}
type AssistantResponse = {
  reply: string
  service: ServiceAction | null
  showContact: boolean
  mode: "ai" | "guided"
}

const whatsappUrl = "https://wa.me/919872133840"
const initialOptions: QuickOption[] = [
  { label: "CCTV", prompt: "I need help planning CCTV.", serviceSlug: "cctv-surveillance", followUps: "CCTV" },
  { label: "Networking / Wi-Fi", prompt: "I need help with networking or Wi-Fi.", followUps: "Networking" },
  { label: "Biometric / Access", prompt: "I need help with attendance or entry access.", followUps: "Access" },
  { label: "Smart Home / Locks", prompt: "I need help with smart technology for my property.", followUps: "Smart" },
  { label: "IT Support / AMC", prompt: "I need IT support or AMC guidance.", serviceSlug: "it-support-amc", followUps: "Support" },
  { label: "Alarms / Safety", prompt: "I need help choosing an alarm system.", followUps: "Alarms" },
  { label: "Send an Enquiry", prompt: "I want to contact the VisionSecure team about a requirement.", showContact: true },
]
const followUpOptions: Record<string, QuickOption[]> = {
  CCTV: [
    { label: "Camera Coverage", prompt: "How should CCTV camera coverage be planned?", serviceSlug: "cctv-surveillance" },
    { label: "Recording", prompt: "What should I consider for CCTV recording and storage?", serviceSlug: "cctv-surveillance" },
    { label: "Get a Quote", prompt: "I need a CCTV quotation.", serviceSlug: "cctv-surveillance", showContact: true },
    { label: "All Services", reset: true },
  ],
  Networking: [
    { label: "LAN / Cabling", prompt: "I need LAN networking and structured cabling.", serviceSlug: "networking-solutions" },
    { label: "Wi-Fi / Mesh", prompt: "I have weak Wi-Fi and need mesh coverage guidance.", serviceSlug: "wifi-mesh-networking" },
    { label: "Server / Rack", prompt: "I need server rack and network infrastructure planning.", serviceSlug: "server-networking-infrastructure" },
    { label: "All Services", reset: true },
  ],
  Access: [
    { label: "Attendance", prompt: "I need a biometric attendance system.", serviceSlug: "biometric-attendance" },
    { label: "Access Control", prompt: "I need an access control system.", serviceSlug: "access-control-system" },
    { label: "Video Door Phone", prompt: "I need a video door phone for visitor communication.", serviceSlug: "video-door-phone" },
    { label: "All Services", reset: true },
  ],
  Smart: [
    { label: "Home Automation", prompt: "I need home automation planning.", serviceSlug: "home-automation" },
    { label: "Smart Door Locks", prompt: "I need help choosing a smart door lock.", serviceSlug: "smart-door-locks" },
    { label: "Speaker Solutions", prompt: "I need speaker or announcement system planning.", serviceSlug: "speaker-solutions" },
    { label: "All Services", reset: true },
  ],
  Support: [
    { label: "Troubleshooting", prompt: "I need technical troubleshooting for an existing system.", serviceSlug: "it-support-amc" },
    { label: "AMC Scope", prompt: "What information is needed to discuss an AMC?", serviceSlug: "it-support-amc" },
    { label: "Talk to the Team", prompt: "I need to contact the technical team.", serviceSlug: "it-support-amc", showContact: true },
    { label: "All Services", reset: true },
  ],
  Alarms: [
    { label: "Glass Break Alarm", prompt: "I need a glass-break alarm system.", serviceSlug: "glass-break-alarm-system" },
    { label: "Emergency Alarm", prompt: "I need an emergency alarm system.", serviceSlug: "emergency-alarm-system" },
    { label: "Talk to the Team", prompt: "I need to discuss an alarm requirement with the team.", showContact: true },
    { label: "All Services", reset: true },
  ],
}

function serviceAction(slug?: AssistantServiceSlug): ServiceAction | null {
  if (!slug) return null
  const service = assistantServiceOptions.find(option => option.slug === slug)
  return service ? { ...service, href: `/services/${slug}`, contactHref: `/contact?service=${slug}` } : null
}

function networkFallback(message: string, slug?: AssistantServiceSlug): AssistantResponse {
  const service = serviceAction(slug)
  return {
    reply: networkFallbackReply(detectAssistantLanguage(message), service?.title),
    service,
    showContact: false,
    mode: "guided",
  }
}

export function FloatingSupport() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState("")
  const [typing, setTyping] = useState(false)
  const [showLeadForm, setShowLeadForm] = useState(false)
  const [leadStatus, setLeadStatus] = useState<"idle" | "sending" | "success" | "error">("idle")
  const [lead, setLead] = useState<Lead>({ name: "", phone: "", email: "", address: "", service: "", message: "" })
  const [quickOptions, setQuickOptions] = useState<QuickOption[]>(initialOptions)
  const [messages, setMessages] = useState<Message[]>([
    { from: "agent", text: "Namaste! Hi! Aap English, हिंदी या Hinglish में पूछ सकते हैं. Choose a service or tell me what you need, and I’ll guide you naturally." },
  ])

  if (pathname.startsWith("/admin")) return null

  const send = async (event?: FormEvent, text = input, suggestedSlug?: AssistantServiceSlug, forceContact = false) => {
    event?.preventDefault()
    const value = text.trim()
    if (!value || typing) return

    const history = messages.slice(-6).map(message => ({ role: message.from === "agent" ? "assistant" as const : "user" as const, content: message.text }))
    setMessages(current => [...current, { from: "user", text: value }])
    setInput("")
    setTyping(true)

    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 18_000)
    let result = networkFallback(value, suggestedSlug)
    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: value, history }),
        signal: controller.signal,
      })
      if (!response.ok) throw new Error("Assistant unavailable")
      result = await response.json() as AssistantResponse
    } catch {
      // Deterministic guidance keeps the widget useful when the provider,
      // network or rate limit is unavailable.
    } finally {
      window.clearTimeout(timeout)
    }

    const recommendation = result.service || serviceAction(suggestedSlug)
    setMessages(current => [...current, { from: "agent", text: result.reply, service: recommendation }])
    setTyping(false)
    if (recommendation) setLead(current => ({ ...current, service: current.service || recommendation.title }))
    if (result.showContact || forceContact) setShowLeadForm(true)
  }

  const chooseOption = (option: QuickOption) => {
    if (option.reset) {
      setQuickOptions(initialOptions)
      return
    }
    if (option.followUps) setQuickOptions(followUpOptions[option.followUps])
    void send(undefined, option.prompt || option.label, option.serviceSlug, option.showContact)
  }

  const submitLead = async (event: FormEvent) => {
    event.preventDefault()
    setLeadStatus("sending")
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...lead, source: "AI Assistant" }),
      })
      if (!response.ok) throw new Error("Unable to submit")
      setLeadStatus("success")
    } catch {
      setLeadStatus("error")
    }
  }

  return <div className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-5 z-[60] flex flex-col items-end gap-3">
    {open && <section className="fixed inset-x-3 bottom-24 max-h-[min(78dvh,42rem)] overflow-hidden rounded-xl border border-border bg-card shadow-2xl sm:static sm:w-[24rem]" aria-label="VisionSecure AI Assistant">
      <header className="flex items-center justify-between bg-primary px-4 py-3 text-primary-foreground">
        <div className="flex items-center gap-2">
          <Image src="/images/Vision.png" alt="VisionSecure" width={36} height={36} className="h-9 w-9 rounded-full bg-white object-contain p-1" />
          <div><span className="flex items-center gap-2 font-semibold"><Sparkles className="h-4 w-4" />VisionSecure AI Assistant</span><p className="mt-0.5 text-xs text-primary-foreground/80">Security, Networking & Smart Technology Advisor</p></div>
        </div>
        <button type="button" onClick={() => { sessionStorage.setItem("visionsecure-ai-intro-shown", "true"); setOpen(false) }} aria-label="Close VisionSecure AI Assistant" className="rounded p-1 transition hover:bg-card/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"><X className="h-4 w-4" /></button>
      </header>

      <div className="max-h-52 space-y-3 overflow-y-auto p-4 sm:max-h-64" aria-live="polite">
        {messages.map((message, index) => <div key={`${message.from}-${index}`} className={`w-fit max-w-[92%] ${message.from === "user" ? "ml-auto" : ""}`}>
          <p className={`rounded-lg px-3 py-2 text-sm leading-6 ${message.from === "agent" ? "bg-secondary text-foreground" : "bg-primary text-primary-foreground"}`}>{message.text}</p>
          {message.service && <div className="mt-1 flex flex-wrap gap-3 px-1 text-xs font-semibold">
            <Link href={message.service.href} className="text-brand-ink underline underline-offset-4">Explore {message.service.title}</Link>
            <Link href={message.service.contactHref} className="text-brand-ink underline underline-offset-4">Send an enquiry</Link>
          </div>}
        </div>)}
        {typing && <p className="w-fit rounded-lg bg-secondary px-3 py-2 text-xs text-muted-foreground" role="status">Checking the service information...</p>}
      </div>

      {!showLeadForm && <>
        <div className="flex flex-wrap gap-2 px-4 pb-3">{quickOptions.map(option => <button key={option.label} type="button" disabled={typing} onClick={() => chooseOption(option)} className="rounded-full border border-border px-3 py-1.5 text-xs font-medium transition hover:border-primary hover:text-brand-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-50">{option.label}</button>)}</div>
      </>}

      {showLeadForm && <form onSubmit={submitLead} className="max-h-[24rem] space-y-2 overflow-y-auto border-t border-border p-3">
        {leadStatus === "success" ? <p className="flex items-center gap-2 rounded-md bg-accent/10 p-3 text-sm text-brand-green"><CheckCircle2 className="h-4 w-4" />Thank you. Your enquiry has been received.</p> : <>
          <div className="flex items-center justify-between gap-3"><p className="text-xs font-semibold">Send an enquiry</p><button type="button" onClick={() => setShowLeadForm(false)} className="text-xs text-brand-ink underline underline-offset-4">Back to guidance</button></div>
          <input required maxLength={100} autoComplete="name" value={lead.name} onChange={event => setLead({ ...lead, name: event.target.value })} placeholder="Full name *" aria-label="Full name" className="h-9 w-full rounded border border-border bg-background px-3 text-sm outline-none focus:border-accent" />
          <input required inputMode="tel" autoComplete="tel" pattern="[6-9][0-9]{9}" value={lead.phone} onChange={event => setLead({ ...lead, phone: event.target.value.replace(/\D/g, "").slice(0, 10) })} placeholder="10-digit mobile number *" aria-label="Mobile number" className="h-9 w-full rounded border border-border bg-background px-3 text-sm outline-none focus:border-accent" />
          <input type="email" maxLength={254} autoComplete="email" value={lead.email} onChange={event => setLead({ ...lead, email: event.target.value })} placeholder="Email (optional)" aria-label="Email (optional)" className="h-9 w-full rounded border border-border bg-background px-3 text-sm outline-none focus:border-accent" />
          <select required value={lead.service} onChange={event => setLead({ ...lead, service: event.target.value })} aria-label="Service required" className="h-9 w-full rounded border border-border bg-background px-3 text-sm outline-none focus:border-accent">
            <option value="">Select service *</option>
            {assistantServiceOptions.map(service => <option key={service.slug} value={service.title}>{service.title}</option>)}
          </select>
          <textarea required aria-label="Full Address" autoComplete="street-address" minLength={10} maxLength={600} value={lead.address} onChange={event => setLead({ ...lead, address: event.target.value })} placeholder="Full site address and landmark *" className="min-h-16 w-full rounded border border-border bg-background px-3 py-2 text-sm outline-none focus:border-accent" />
          <textarea required minLength={3} maxLength={3000} value={lead.message} onChange={event => setLead({ ...lead, message: event.target.value })} placeholder="Tell us about your requirement *" aria-label="Requirement details" className="min-h-16 w-full rounded border border-border bg-background px-3 py-2 text-sm outline-none focus:border-accent" />
          <p className="text-[11px] leading-4 text-muted-foreground">Your details are submitted only when you press Send enquiry. The team will confirm the appropriate next step.</p>
          <button disabled={leadStatus === "sending"} className="inline-flex h-9 w-full items-center justify-center gap-2 rounded bg-primary text-sm font-semibold text-primary-foreground disabled:opacity-60">{leadStatus === "sending" ? <><Loader2 className="h-4 w-4 animate-spin" />Sending...</> : "Send enquiry"}</button>
          {leadStatus === "error" && <p className="text-xs text-destructive">The enquiry could not be sent. Please check the details or contact us on WhatsApp.</p>}
        </>}
      </form>}

      <form onSubmit={event => void send(event)} className="flex border-t border-border p-3">
        <input maxLength={500} disabled={typing} value={input} onChange={event => setInput(event.target.value)} className="min-w-0 flex-1 bg-transparent px-2 text-sm outline-none disabled:opacity-60" placeholder="Ask in English, हिंदी or Hinglish" aria-label="Ask VisionSecure AI" />
        <button disabled={typing || !input.trim()} aria-label="Send message" className="rounded bg-primary p-2 text-primary-foreground disabled:opacity-50"><Send className="h-4 w-4" /></button>
      </form>
      <Link href="/contact" className="block border-t border-border px-4 py-3 text-center text-xs font-semibold text-brand-ink hover:underline">Open contact form</Link>
    </section>}

    <div className="flex flex-col items-center gap-3">
      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" title="Chat on WhatsApp" className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg shadow-green-500/30 transition hover:scale-105 hover:bg-accent motion-reduce:transition-none"><FaWhatsapp className="h-7 w-7" /></a>
      <button type="button" onClick={() => setOpen(value => !value)} aria-label={open ? "Close VisionSecure AI" : "Ask VisionSecure AI"} title="Ask VisionSecure AI" aria-expanded={open} className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 transition hover:scale-105 hover:bg-primary/90 motion-reduce:transition-none"><Image src="/images/Vision.png" alt="VisionSecure" width={44} height={44} className="h-11 w-11 rounded-full bg-white object-contain p-1" /></button>
    </div>
  </div>
}
