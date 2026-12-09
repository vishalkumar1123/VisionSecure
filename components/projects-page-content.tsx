"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Building2, Factory, GraduationCap, Home, Hospital, ShoppingBag } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const allExamples = { id: "all", label: "All Examples", icon: Building2 }

const examples = [
  {
    id: "office",
    label: "Offices",
    icon: Building2,
    title: "Office Network & Door Access",
    description: "List the desks and shared devices that need wired connections. For access control, identify which doors need restrictions and who should be able to enter.",
  },
  {
    id: "healthcare",
    label: "Healthcare",
    icon: Hospital,
    title: "Clinic Connectivity",
    description: "Mark where reception and staff devices need a dependable connection. Identify where wired points and Wi-Fi coverage are needed, allowing for walls and closed doors.",
  },
  {
    id: "education",
    label: "Education",
    icon: GraduationCap,
    title: "School Staff Attendance",
    description: "Decide where staff will check in and what the office needs to see in its attendance reports. Share shift patterns and any existing records that need to be retained.",
  },
  {
    id: "retail",
    label: "Retail",
    icon: ShoppingBag,
    title: "Shop Camera Coverage",
    description: "Identify the entrance, till and stockroom access points where you need a clear view. Share lighting conditions and how far back you need to review recordings.",
  },
  {
    id: "warehouse",
    label: "Warehouses",
    icon: Factory,
    title: "Warehouse CCTV & Cabling",
    description: "Mark loading doors and aisles on a floor plan. Review cable routes alongside the proposed camera positions so the system can be planned around the site layout.",
  },
  {
    id: "home",
    label: "Homes",
    icon: Home,
    title: "Home Entry & Wi-Fi",
    description: "For a video door phone, note the gate location and where you would answer it. Share the rooms that need Wi-Fi and where the router is installed.",
  },
]

export function ProjectsPageContent() {
  const [activeCategory, setActiveCategory] = useState(allExamples.id)
  const visibleExamples = activeCategory === allExamples.id
    ? examples
    : examples.filter((example) => example.id === activeCategory)

  return (
    <section className="py-16 lg:py-24" aria-labelledby="project-examples-heading">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <h2 id="project-examples-heading" className="font-display text-3xl font-bold text-foreground lg:text-4xl">
            Security & Networking Planning Examples
          </h2>
          <p className="mt-4 text-muted-foreground">
            Use these illustrative scenarios to decide what you need and what to share when you ask for a quote.
          </p>
        </div>

        <div className="mb-10 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter by property type">
          {[allExamples, ...examples].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              aria-pressed={activeCategory === id}
              onClick={() => setActiveCategory(id)}
              className={cn(
                "flex min-h-11 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                activeCategory === id
                  ? "bg-accent text-accent-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground",
              )}
            >
              <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
              {label}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleExamples.map(({ id, icon: Icon, title, description }) => (
            <article key={id} className="rounded-2xl border border-border bg-card p-6">
              <div className="mb-4 inline-flex rounded-xl bg-accent/15 p-3 text-brand-ink">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-border bg-secondary p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-foreground">What to Check at Handover</h2>
          <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-muted-foreground">
            <li>
              For{" "}
              <Link href="/services/cctv-surveillance" className="font-semibold text-foreground underline underline-offset-4">
                CCTV installation
              </Link>
              , check the agreed camera views and try playing back a recording.
            </li>
            <li>
              For{" "}
              <Link href="/services/networking-solutions" className="font-semibold text-foreground underline underline-offset-4">
                LAN networking and structured cabling
              </Link>
              , check that the agreed network points are labelled and that a device can connect at each point.
            </li>
            <li>Confirm who will manage the system and how to get support after installation.</li>
          </ul>
        </div>

        <div className="mt-16 text-center">
          <h2 className="mb-4 font-display text-2xl font-bold text-foreground lg:text-3xl">
            Plan Your Installation
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-muted-foreground">
            Tell us where the system will go, what you already have and what you want it to do.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              size="lg"
              className="rounded-full bg-accent px-8 text-accent-foreground hover:bg-accent/90"
              asChild
            >
              <Link href="/contact">
                Request a Quote
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8" asChild>
              <a href="https://wa.me/919872133840" target="_blank" rel="noopener noreferrer">
                WhatsApp Us
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
