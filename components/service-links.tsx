import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { serviceBySlug } from "@/lib/services"

function ServiceLink({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <Link
      href={`/services/${slug}`}
      className="rounded-sm font-semibold text-brand-ink underline underline-offset-4 hover:text-highlight-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      {children}
    </Link>
  )
}

type ServiceLinks = {
  planning: ReactNode
  related?: { slug: string; description: string }
}

const serviceLinks: Record<string, ServiceLinks> = {
  "cctv-surveillance": {
    planning: <>If you also need to manage who can enter restricted doors, plan <ServiceLink slug="access-control-system">door access permissions</ServiceLink> separately from camera coverage and recording.</>,
    related: { slug: "it-support-amc", description: "For existing cameras or recorders, ask which checks, equipment and repairs can be included in a maintenance plan." },
  },
  "networking-solutions": {
    planning: <>Plan wired points around fixed equipment. For rooms where people need wireless coverage, review <ServiceLink slug="wifi-mesh-networking">Wi-Fi and mesh options</ServiceLink>. For rack space, power and uplinks, review <ServiceLink slug="server-networking-infrastructure">server and network infrastructure</ServiceLink>.</>,
    related: { slug: "it-support-amc", description: "If the network is already installed, share the affected equipment and symptoms to discuss troubleshooting or preventive maintenance." },
  },
  "wifi-mesh-networking": {
    planning: <>If access points need a wired connection back to the network, include those points in your <ServiceLink slug="networking-solutions">LAN and cabling plan</ServiceLink>. If smart devices lose their connection in certain rooms, include those rooms when discussing <ServiceLink slug="home-automation">connected home controls</ServiceLink>.</>,
  },
  "server-networking-infrastructure": {
    planning: <>
      Use <ServiceLink slug="networking-solutions">office LAN and structured cabling</ServiceLink> planning to map the device connections that will run back to the rack, including desks, printers and access points.
      The <Link href="/blog/networking-structured-cabling-and-server-setup-guide" className="font-semibold text-brand-ink underline underline-offset-4">structured cabling and server room guide</Link> explains which drawings, labels and test reports to agree before work starts.
    </>,
    related: { slug: "it-support-amc", description: "Discuss ongoing checks separately. Confirm which devices, tasks and faults the written maintenance scope covers." },
  },
  "it-support-amc": {
    planning: <>Share the camera and recorder models for <ServiceLink slug="cctv-surveillance">CCTV equipment</ServiceLink>, and the affected wired points or devices for <ServiceLink slug="networking-solutions">office network equipment</ServiceLink>. These details help define which systems and faults can be included in an AMC.</>,
  },
  "biometric-attendance": {
    planning: <>An attendance system records when staff clock in and out. If you also need to decide which staff or visitors can unlock a door, scope <ServiceLink slug="access-control-system">door access control</ServiceLink> separately. Confirm device and software compatibility before choosing a shared setup.</>,
  },
  "access-control-system": {
    planning: <>Door access rules manage entry permissions. If you also need shift records or attendance exports, review <ServiceLink slug="biometric-attendance">staff attendance systems</ServiceLink>. If staff need to see and speak to visitors at an entrance, review <ServiceLink slug="video-door-phone">video door phones</ServiceLink>.</>,
    related: { slug: "smart-door-locks", description: "For an individual door with local PIN or keyless entry, review lock fit and model-specific access options." },
  },
  "video-door-phone": {
    planning: <>If you also want keyless entry at the same door, review <ServiceLink slug="smart-door-locks">smart door lock options</ServiceLink> and check the chosen models before planning any connection between them.</>,
    related: { slug: "access-control-system", description: "If a business needs to assign different permissions to staff or manage several doors, review its entry requirements separately." },
  },
  "smart-door-locks": {
    planning: <>A <ServiceLink slug="video-door-phone">video door phone</ServiceLink> lets you see and speak to visitors before answering the door. For a business with several doors and user groups, review <ServiceLink slug="access-control-system">centrally managed door permissions</ServiceLink>.</>,
  },
  "home-automation": {
    planning: <>If connected devices will be used across several rooms, check <ServiceLink slug="wifi-mesh-networking">Wi-Fi coverage</ServiceLink> where they will operate. If keyless entry is part of the plan, review <ServiceLink slug="smart-door-locks">smart lock options</ServiceLink> and confirm whether the selected lock can work with your control system.</>,
  },
  "speaker-solutions": {
    planning: <>Use general PA for routine announcements or music. If people need to receive a dedicated warning during an incident, review <ServiceLink slug="emergency-alarm-system">emergency notification requirements</ServiceLink> separately.</>,
  },
  "glass-break-alarm-system": {
    planning: <>A glass-break sensor detects a possible event at a glazed opening. If you also need to review what happened, plan <ServiceLink slug="cctv-surveillance">camera coverage and recording</ServiceLink> around that opening.</>,
    related: { slug: "emergency-alarm-system", description: "If people in other areas must be alerted, specify who needs to receive a warning, which zones it must reach and how it will be raised." },
  },
  "emergency-alarm-system": {
    planning: <>An emergency alarm is planned around who needs to receive a warning. If you also need to detect possible damage at a glazed opening, review <ServiceLink slug="glass-break-alarm-system">glass-break detection</ServiceLink> separately.</>,
    related: { slug: "speaker-solutions", description: "For routine announcements or music, plan the public-address system around listening areas and background noise. Emergency notification has its own requirements." },
  },
}

export function ServicePlanningLinks({ slug }: { slug: string }) {
  const links = serviceLinks[slug]
  if (!links) return null

  return <p className="mt-4 leading-7 text-muted-foreground">{links.planning}</p>
}

export function RelatedServices({ slug }: { slug: string }) {
  const related = serviceLinks[slug]?.related
  const service = related && serviceBySlug(related.slug)
  if (!related || !service) return null

  return (
    <section className="bg-secondary/35" aria-labelledby="related-service-heading">
      <div className="page-container section-space">
        <h2 id="related-service-heading" className="text-3xl font-bold">Related services</h2>
        <Link
          href={`/services/${service.slug}`}
          className="mt-6 flex max-w-xl items-start gap-4 rounded-xl border border-border bg-card p-5 transition hover:border-primary/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:p-6"
        >
          <service.icon className="mt-0.5 h-6 w-6 shrink-0 text-brand-green" aria-hidden="true" />
          <div>
            <h3 className="font-semibold">{service.title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{related.description}</p>
          </div>
          <ArrowRight className="mt-0.5 h-5 w-5 shrink-0 text-brand-ink" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
