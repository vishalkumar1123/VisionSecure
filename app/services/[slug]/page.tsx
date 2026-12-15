import { serviceContent } from "@/lib/service-content"
import { JsonLd } from "@/components/json-ld"
import { serviceSchema, breadcrumbSchema } from "@/lib/schema"
import { serviceBuyerGuides } from "@/lib/service-buyer-guides"
import { servicePlanning } from "@/lib/service-planning"
import { pageHeading, pageMetadata, SITE_ORIGIN } from "@/lib/seo"
import { serviceHeroCopy } from "@/lib/service-hero-copy"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowRight, CheckCircle2, ChevronRight, ClipboardCheck, Cable, Settings2 } from "lucide-react"

import { serviceBySlug, services } from "@/lib/services"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ServiceDetailHero } from "@/components/service-detail-hero"
import { ServiceTechnologyVisual } from "@/components/service-technology-visual"
import { RelatedServices, ServicePlanningLinks } from "@/components/service-links"

const priorityScopes: Partial<Record<string, { heading: string; introduction: string; quoteInputs: string }>> = {
  "cctv-surveillance": {
    heading: "What’s included in a CCTV installation?",
    introduction: "For a Lucknow home, shop or office, the written quote confirms the camera positions, cable routes, recording storage and any supported mobile viewing setup.",
    quoteInputs: "Share your Lucknow locality, property type, areas to monitor and how long you need to keep recordings. Include the models of any cameras or recorder you want to keep.",
  },
  "networking-solutions": {
    heading: "What You Get With an Office LAN Installation",
    introduction: "Agree which wired points will be installed and what records you’ll receive at handover. Confirm any Wi-Fi coverage or server work separately.",
    quoteInputs: "For a quote, share your locality, floor plan, the number of points per room and the switches, rack or other equipment you want to keep.",
  },
  "it-support-amc": {
    heading: "CCTV AMC in Lucknow",
    introduction: "List the cameras and DVRs or NVRs your CCTV annual maintenance contract will cover. Ask for a separate scope for computers or office networks so you can see the work included for each system.",
    quoteInputs: "For a quote, share the site locality, equipment models and condition, any current faults, and what you need checked or maintained.",
  },
  "access-control-system": {
    heading: "What’s included in door access control installation?",
    introduction: "For a Lucknow property, the quote can cover the agreed doors, supported entry methods and permissions for staff or visitors. The existing door and lock affect the equipment choice.",
    quoteInputs: "For a quote, share the number and type of doors, existing locks or readers, who needs access and when, and whether you need entry logs.",
  },
  "biometric-attendance": {
    heading: "What’s Included in Your Biometric Attendance Setup?",
    introduction: "These steps apply where included in your agreed quotation. The selected device and software determine which options are available.",
    quoteInputs: "For a quote, share your Lucknow locality, staff count, shift patterns and report formats. Include the model of any device you want to keep and the name and version of the attendance or payroll software you use.",
  },
}

const selectionHeadings: Partial<Record<string, string>> = {
  "biometric-attendance": "Fingerprint vs Face Recognition Attendance",
  "access-control-system": "Single-Door vs Multi-Door Access Control",
  "wifi-mesh-networking": "Mesh Wi-Fi vs Wired Access Points",
  "server-networking-infrastructure": "What’s Included in a Server Room Setup?",
  "video-door-phone": "Wired vs Wi-Fi Video Door Phones",
  "smart-door-locks": "Will a Smart Lock Fit My Existing Door?",
  "home-automation": "Existing Flat Retrofit vs New-Home Wiring",
  "speaker-solutions": "PA Announcements vs Background Music",
  "glass-break-alarm-system": "Can a Glass Break Detector Work With My Alarm Panel?",
  "emergency-alarm-system": "How Will an Emergency Alert Reach Your Team?",
}

const quoteGuides: Partial<Record<string, { heading: string; factors: string; checks: string }>> = {
  "cctv-surveillance": {
    heading: "What Affects CCTV Installation Cost in Lucknow?",
    factors: "The quote depends on the cameras you choose, how long you need to keep recordings, cable routes and access to the mounting points. Outdoor mounting or working at height can add installation work.",
    checks: "A shop covering its entrance and till may need shorter cable runs and less storage than a site monitoring a yard and several entrances.",
  },
  "it-support-amc": {
    heading: "Agreeing your maintenance scope",
    factors: "Ask for an itemised quote based on the number and condition of supported devices, site access and the time needed for the agreed visits. Confirm which tasks need an onsite visit and which can be handled remotely.",
    checks: "Agree how to report a fault and record any response terms in the written contract. Confirm what needs separate approval before the technician carries out extra work.",
  },
}

const attendanceScope = [
  { title: "Device setup", description: "Set up the agreed fingerprint or face-recognition terminal and check its power and connection requirements." },
  { title: "Staff enrolment", description: "Set up the agreed users and test how staff clock in and out." },
  { title: "Shifts and reporting", description: "Configure the agreed shift rules and check the reports or export formats supported by the selected setup." },
  { title: "Testing and handover", description: "Review sample attendance records with your team and show the nominated administrator how to run reports and handle missed punches." },
]

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const service = serviceBySlug((await params).slug)

  if (!service) return {}

  const metadata = pageMetadata(`/services/${service.slug}`)
  return { ...metadata, alternates: { ...metadata.alternates, canonical: null } }
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const service = serviceBySlug((await params).slug)
  if (!service) notFound()

  const servicePath = `/services/${service.slug}`
  const quoteHref = `/contact?service=${service.slug}`
  const hero = serviceHeroCopy[service.slug]
  const cctv = service.slug === "cctv-surveillance"
  const attendance = service.slug === "biometric-attendance"
  const details = serviceContent[service.slug]
  const scope = priorityScopes[service.slug]
  const quoteGuide = quoteGuides[service.slug]
  const componentsInScope = !!scope && !attendance
  const scopeItems = attendance
    ? attendanceScope
    : componentsInScope ? details.components : service.solutions.map(title => ({ title, description: "" }))
  const maintenance = service.slug === "it-support-amc"
  const process = maintenance
    ? ["Equipment inventory", "Existing fault review", "Covered tasks and exclusions", "Visit and access arrangements", "Agreed preventive checks", "Fault findings and approval", "Service records", "Scope review and renewal"]
    : ["Requirement discussion", "Site assessment", "Solution design", "Technology selection", "Installation", "Configuration and testing", "Handover", "Support and AMC"]

  return (
    <main className="min-h-screen bg-background">
      {/* Keep the canonical in the same hydration boundary as the service links. React hoists it to the head. */}
      <link rel="canonical" href={SITE_ORIGIN + servicePath} />
      <JsonLd data={serviceSchema(service)} />
      <JsonLd data={breadcrumbSchema(`/services/${service.slug}`, [{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: service.title, path: `/services/${service.slug}` }])} />
      <Navbar quoteHref={quoteHref} />
      <ServiceDetailHero
        label={service.title}
        heading={pageHeading(servicePath) ?? service.title}
        description={hero.description}
        image={service.image}
        imageAlt={service.imageAlt}
        quoteHref={quoteHref}
        quoteLabel={hero.action}
      />

      <nav aria-label="Breadcrumb" className="page-container py-5 text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link href="/" className="hover:text-brand-green">Home</Link></li>
          <li className="flex items-center gap-2">
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            <Link href="/services" className="hover:text-brand-green">Services</Link>
          </li>
          <li aria-current="page" className="flex items-center gap-2 text-foreground">
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            {service.title}
          </li>
        </ol>
      </nav>

      <section id="service-scope" tabIndex={-1} aria-labelledby="service-scope-heading" className="page-container scroll-mt-24 section-space grid gap-8 lg:grid-cols-[.75fr_1.25fr] lg:gap-12">
        <div>
          <h2 id="service-scope-heading" className="font-display text-3xl font-bold">{scope?.heading ?? "What’s included"}</h2>
          <p className="mt-4 leading-7 text-muted-foreground">{scope?.introduction ?? service.summary}</p>
          {!cctv && <p className="mt-3 leading-7 text-muted-foreground">{scope?.quoteInputs ?? `Typical sites: ${service.applications.join(", ").toLowerCase()}.`}</p>}
          {attendance && <ServicePlanningLinks slug={service.slug} />}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {scopeItems.map(({ title, description }) => (
            <div key={title} className="rounded-xl border border-border bg-card p-5">
              <CheckCircle2 className="h-5 w-5 text-brand-green" aria-hidden="true" />
              <h3 className="mt-3 font-semibold">{title}</h3>
              {description && <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-background text-foreground"><div className="page-container section-space"><p className="text-sm font-semibold uppercase tracking-[.18em] text-brand-green">How it works</p><h2 className="mt-3 font-display text-3xl font-bold">{maintenance ? "From equipment review to agreed maintenance." : "From requirement to reliable handover."}</h2><div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{process.map((step, index) => <article key={step} className="relative rounded-2xl border border-border bg-card/[.04] p-5"><span className="text-xs font-bold tracking-[.18em] text-brand-green">{String(index + 1).padStart(2, "0")}</span><h3 className="mt-3 font-semibold">{step}</h3>{index < process.length - 1 && <ArrowRight className="absolute -right-3 top-1/2 hidden h-5 w-5 text-highlight-ink/70 lg:block" aria-hidden="true" />}</article>)}</div></div></section>

      {!componentsInScope && (
        <section className="page-container section-space">
          <div className="grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[.18em] text-brand-green">System components</p>
              <h2 className="mt-3 font-display text-3xl font-bold">The building blocks behind the solution.</h2>
              <p className="mt-4 leading-7 text-muted-foreground">Final components are selected after site assessment and compatibility checks.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {details.components.map((item, index) => {
                const Icon = [Cable, Settings2, ClipboardCheck, CheckCircle2][index]
                return (
                  <article key={item.title} className="group rounded-xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:border-accent/60">
                    <Icon className="h-6 w-6 text-brand-green" aria-hidden="true" />
                    <h3 className="mt-4 font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
                  </article>
                )
              })}
            </div>
          </div>
        </section>
      )}

      <section className="bg-secondary/35">
        <div className="page-container section-space">
          <p className="text-sm font-semibold uppercase tracking-[.18em] text-brand-green">Why it matters</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {service.benefits.map((item, index) => (
              <article key={item} className="rounded-xl border border-border bg-card p-6">
                <h3 className="font-semibold">{item}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{details.benefits[index]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {servicePlanning[service.slug] && (
        <section className="page-container section-space" aria-labelledby="selection-heading">
          <h2 id="selection-heading" className="scroll-mt-24 text-3xl font-bold">{selectionHeadings[service.slug] ?? "Selection and handover"}</h2>
          {servicePlanning[service.slug].map(paragraph => <p key={paragraph} className="mt-4 leading-7 text-muted-foreground">{paragraph}</p>)}
          {!attendance && <ServicePlanningLinks slug={service.slug} />}
        </section>
      )}
      <section className="page-container section-space">
        <h2 className="text-3xl font-bold">{quoteGuide?.heading ?? (scope ? "What affects your installation quote?" : `Planning your ${service.title.toLowerCase()} installation`)}</h2>
        {!scope && <p className="mt-4 leading-7 text-muted-foreground">Start with {service.solutions.join(", ").toLowerCase()}. For {service.applications.join(", ").toLowerCase()}, confirm the number of devices or points, existing equipment and cable routes before selecting a system.</p>}
        <p className="mt-4 leading-7 text-muted-foreground">{quoteGuide?.factors ?? "Ask for an itemised scope covering equipment, installation, configuration, testing and handover. Cost depends on site size, device capacity, cable lengths, access and compatibility. Confirm civil work, internet subscriptions, software licences, replacement parts and recurring charges separately where applicable."}</p>
        <p className="mt-4 leading-7 text-muted-foreground">{quoteGuide?.checks ?? "Warranty depends on the selected equipment and written quotation. Agree maintenance visits, covered systems, exclusions and support terms before approving an AMC; no response time or replacement cover is assumed."}</p>
        {cctv && (
          <div className="mt-8 rounded-xl border border-border bg-card p-5 sm:p-6">
            <h3 id="cctv-quote-checklist" tabIndex={-1} className="scroll-mt-24 text-xl font-semibold">
              What’s Included in a Four-Camera CCTV Quote?
            </h3>
            <p className="mt-3 leading-7 text-muted-foreground">Ask for each item in writing and check which work will be quoted separately.</p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
              <li><strong>Cameras and recorder</strong> — four camera models and a compatible DVR or NVR, including any equipment you plan to reuse.</li>
              <li><strong>Recording storage</strong> — drive capacity and estimated recording days at the agreed settings.</li>
              <li><strong>Cabling and power</strong> — cable lengths, connectors, power supplies and any extra points needed.</li>
              <li><strong>Mounting, fitting and testing</strong> — camera positions, access for fitting, and checks for each camera view and recorded playback.</li>
              <li><strong>Mobile viewing</strong> — whether compatible app setup and handover are included or quoted as an option.</li>
            </ul>
            <h4 className="mt-6 font-semibold">What to Share for a Quote</h4>
            <p className="mt-2 leading-7 text-muted-foreground">{scope?.quoteInputs}</p>
          </div>
        )}
      </section>
      {serviceBuyerGuides[service.slug] && (
        <section className="page-container section-space" aria-labelledby="buyer-guide-heading">
          <h2 id="buyer-guide-heading" className="text-3xl font-bold">Before requesting a quotation in Lucknow</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {serviceBuyerGuides[service.slug].map(({ question, answer }) => (
              <article key={question} className="rounded-xl border border-border bg-card p-6">
                <h3 className="font-semibold">{question}</h3>
                <p className="mt-3 leading-7 text-muted-foreground">{answer}</p>
              </article>
            ))}
          </div>
          <Link href={quoteHref} className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-green underline underline-offset-4">Discuss your {service.title.toLowerCase()} requirements <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </section>
      )}
      <ServiceTechnologyVisual service={service} />

      <section className="page-container section-space">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[.18em] text-brand-green">Applications</p>
            <h2 className="mt-3 text-3xl font-bold">Where this solution fits.</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              {service.applications.map((item) => <span key={item} className="rounded-full border border-border bg-card px-4 py-2 text-sm">{item}</span>)}
            </div>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[.18em] text-brand-green">Frequently asked questions</h2>
            <div className="mt-5 space-y-3">
              {service.faqs.map((faq) => (
                <details key={faq.question} className="rounded-xl border border-border bg-card p-5">
                  <summary className="cursor-pointer font-semibold"><h3 className="inline">{faq.question}</h3></summary>
                  <p className="mt-3 leading-7 text-muted-foreground">{faq.answer}</p>
                </details>
              ))}
            </div>
            {(attendance || cctv) && (
              <Link href="/faq" className="mt-5 inline-flex font-semibold text-brand-green underline underline-offset-4">Read more security and installation FAQs</Link>
            )}
          </div>
        </div>
      </section>

      <section className="bg-muted text-foreground"><div className="page-container section-space"><p className="text-sm font-semibold uppercase tracking-[.18em] text-highlight-ink">{maintenance ? "Maintenance records" : "Installation standards"}</p><div className="mt-5 grid gap-5 md:grid-cols-3"><article className="rounded-xl border border-border bg-card p-6"><h3 className="font-semibold">{maintenance ? "Asset condition" : "Clean infrastructure"}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{maintenance ? "Record the supported equipment, existing faults and work excluded from cover." : "Planned routes, termination and equipment placement for a serviceable installation."}</p></article><article className="rounded-xl border border-border bg-card p-6"><h3 className="font-semibold">{maintenance ? "Agreed checks" : "Configuration and testing"}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{maintenance ? "Carry out the authorised preventive tasks and document findings for the supported systems." : "Functional checks, user configuration and verification before handover."}</p></article><article className="rounded-xl border border-border bg-card p-6"><h3 className="font-semibold">{maintenance ? "Findings and next steps" : "Clear handover"}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{maintenance ? "Record approved actions and quote any repairs or replacements outside the agreed scope." : "Practical guidance for operation, maintenance and support options."}</p></article></div></div></section>

      <RelatedServices slug={service.slug} />

      <section className="bg-background px-4 py-20 text-foreground sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold">Need the right security or IT solution?</h2>
          <p className="mt-4 text-muted-foreground">Tell us about your requirement and our team can help plan the right solution.</p>
          <Link href={quoteHref} className="mt-7 inline-flex rounded-xl bg-accent px-5 py-3 font-semibold text-accent-foreground shadow-[0_8px_22px_rgba(121,201,20,.25)] transition hover:-translate-y-0.5 hover:bg-brand-hover">Discuss Your Requirements</Link>
        </div>
      </section>
      <Footer quoteHref={quoteHref} />
    </main>
  )
}
