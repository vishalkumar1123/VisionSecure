import Link from "next/link"
import { Award, CheckCircle2, Clock3, Headphones, ShieldCheck, Target, Users } from "lucide-react"

const features = [
  { icon: ShieldCheck, title: "Premium Quality Products", href: "/services", description: "We compare supported security and networking products around the installation environment, required features, compatibility and available budget." },
  { icon: Headphones, title: "Professional Technical Support", href: "/services/it-support-amc", description: "Discuss troubleshooting, maintenance, configuration or upgrades for the security and IT systems covered by our current service scope." },
  { icon: Users, title: "Experienced Technical Team", href: "/about", description: "Our work covers planning, installation and configuration for CCTV, networking, access control and related security and IT systems." },
  { icon: Clock3, title: "Responsive Service", href: "/contact", description: "Share the affected equipment, site address and problem details so the requirement can be reviewed and the next step discussed." },
  { icon: Award, title: "Warranty & AMC Support", href: "/services/it-support-amc", description: "Warranty assistance follows applicable product and service terms. Defined AMC options are available for supported maintenance requirements." },
  { icon: Target, title: "Customized Solutions", href: "/contact", description: "System planning considers your property layout, existing infrastructure, intended use and compatibility instead of applying one fixed package." },
] as const

const trustPoints = [
  ["Trusted Technology", "/services"],
  ["Professional Installation", "/services"],
  ["Customized Solutions", "/contact"],
  ["Responsive Support", "/services/it-support-amc"],
] as const

export function WhyChooseUs() {
  return <section aria-labelledby="why-choose-us-heading" className="relative isolate overflow-hidden border-y border-border bg-muted py-20 sm:py-24 lg:py-28">
    <div aria-hidden="true" className="pointer-events-none absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-primary/[0.07] blur-[120px]" />
    <div className="page-container relative z-10">
      <div className="mx-auto mb-14 max-w-3xl text-center sm:mb-16">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/[0.06] px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-ink"><ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />Why Choose VisionSecure</div>
        <h2 id="why-choose-us-heading" className="text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">Security and Networking Planned Around <span className="bg-gradient-to-r from-brand-ink to-highlight-ink bg-clip-text text-transparent">Your Needs</span></h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">From CCTV and office networking to biometric attendance and smart home technology, we plan equipment, cabling and configuration around your property and daily use.</p>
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
      <p className="mx-auto mt-14 max-w-3xl text-center text-sm leading-6 text-muted-foreground">From initial consultation to installation and ongoing support, we focus on practical solutions that fit the confirmed requirement.</p>
    </div>
  </section>
}
