import Link from "next/link"
import { Award, CheckCircle2, Clock3, Headphones, ShieldCheck, Target, Users } from "lucide-react"

const features = [
  { icon: ShieldCheck, title: "Premium Quality Products", href: "/services", description: "We compare equipment based on the features you need, site conditions, compatibility and budget." },
  { icon: Headphones, title: "Professional Technical Support", href: "/services/it-support-amc", description: "Ask about troubleshooting, configuration or upgrades for supported security and IT systems." },
  { icon: Users, title: "Experienced Technical Team", href: "/about", description: "Our team plans, installs and configures CCTV, networking and access control systems." },
  { icon: Clock3, title: "Responsive Service", href: "/contact", description: "Describe the fault and the affected equipment so we can discuss the next step." },
  { icon: Award, title: "Warranty & AMC Support", href: "/services/it-support-amc", description: "Warranty assistance depends on the applicable product and service terms. Ask which checks and visits an AMC can cover." },
  { icon: Target, title: "Customized Solutions", href: "/contact", description: "We plan around how you use your property and which parts of the existing system you want to keep." },
] as const

const trustPoints = [
  ["Trusted Technology", "/services"],
  ["Professional Installation", "/services"],
  ["Discuss Your Setup", "/contact"],
  ["Responsive Support", "/services/it-support-amc"],
] as const

export function WhyChooseUs() {
  return <section aria-labelledby="why-choose-us-heading" className="relative isolate overflow-hidden border-y border-border bg-muted py-20 sm:py-24 lg:py-28">
    <div aria-hidden="true" className="pointer-events-none absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-primary/[0.07] blur-[120px]" />
    <div className="page-container relative z-10">
      <div className="mx-auto mb-14 max-w-3xl text-center sm:mb-16">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/[0.06] px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-ink"><ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />Why Choose VisionSecure</div>
        <h2 id="why-choose-us-heading" className="text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">Security and Networking Planned Around <span className="bg-gradient-to-r from-brand-ink to-highlight-ink bg-clip-text text-transparent">Your Needs</span></h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">Ask our team about equipment options, installation or support at any stage of your project.</p>
      </div>
      <div className="mx-auto mb-14 grid max-w-4xl grid-cols-2 overflow-hidden rounded-2xl border border-border bg-card/70 shadow-sm sm:grid-cols-4">
        {trustPoints.map(([point, href]) => <Link href={href} key={point} className="flex min-h-14 items-center justify-center gap-2 border-border px-4 py-4 text-center text-xs font-semibold text-muted-foreground hover:text-brand-ink sm:text-sm"><CheckCircle2 className="h-4 w-4 shrink-0 text-brand-ink" aria-hidden="true" /><span>{point}</span></Link>)}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {features.map(feature => { const Icon = feature.icon; return <article key={feature.title} className="group relative overflow-hidden rounded-2xl border border-border bg-card/80 p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-primary/15 bg-primary/[0.07] text-brand-ink"><Icon className="h-5 w-5" aria-hidden="true" /></div>
          <h3 className="mb-3 text-lg font-bold tracking-tight text-foreground"><Link href={feature.href} className="rounded underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">{feature.title}</Link></h3>
          <p className="text-sm leading-6 text-muted-foreground">{feature.description}</p>
        </article> })}
      </div>
    </div>
  </section>
}
