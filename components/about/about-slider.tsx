"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  BadgeCheck,
  BellRing,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Headphones,
  MessageCircle,
  Network,
  Settings2,
  ShieldCheck,
  Smartphone,
  Target,
  Wrench,
} from "lucide-react"

import { brands } from "@/components/brands-section"
import { trustMetrics } from "@/components/trust-section"
import { services, type Service } from "@/lib/services"
import { cn } from "@/lib/utils"
import { heroLabelClass, heroPrimaryLinkClass, heroSecondaryLinkClass } from "@/lib/hero-styles"

/* =========================================================
   HERO / COMPANY STORY
   ========================================================= */

const slides = [
  {
    image: "/images/cctv-cameras-and-recorder.webp",
    icon: ShieldCheck,
    eyebrow: "WHO WE ARE",
    title: "Technology That Works Around Your Needs",
    text: `VisionSecure Smart Technologies installs CCTV cameras, biometric attendance, access control, LAN and Wi-Fi networks, and smart home systems for homes, shops, offices, schools and other commercial properties in Lucknow. We have ${trustMetrics.years} years of experience, ${trustMetrics.installations} installations across Lucknow and Uttar Pradesh, and ${trustMetrics.clients} clients.`,
  },
  {
    image: "/images/structured-cabling.webp",
    icon: Network,
    eyebrow: "WHAT WE BELIEVE",
    title: "Good Technology Starts With the Right Understanding",
    text: "We believe technology should solve a real problem, not create unnecessary complexity. That is why we begin by understanding your requirement, environment, usage, and priorities before recommending a solution.",
  },
  {
    image: "/images/Essl_Biom.png",
    icon: Settings2,
    eyebrow: "OUR COMMITMENT",
    title: "From Recommendation to Reliable Support",
    text: "Our responsibility does not end when installation is completed. We focus on proper planning, installation, configuration, testing, and continued technical support so your system remains useful and dependable.",
  },
  {
    image: "/images/Smart_home.png",
    icon: Target,
    eyebrow: "LOOKING AHEAD",
    title: "Building Long-Term Technology Relationships",
    text: "Our goal is to grow through trust, quality work, responsible recommendations, and long-term customer relationships — while continuously expanding the technology solutions we can provide.",
  },
]

/* =========================================================
   HOW WE WORK
   ========================================================= */

const approachSteps = [
  {
    icon: MessageCircle,
    title: "Understand Your Requirement",
    description:
      "Tell us what you want to monitor, connect or manage, where it is needed, and what equipment you already have. Share your budget so we can discuss suitable options.",
  },
  {
    icon: Building2,
    title: "Assess the Environment",
    description:
      "Where a site assessment is needed, we check the coverage areas, cable routes and installation conditions.",
  },
  {
    icon: BadgeCheck,
    title: "Recommend the Right Solution",
    description:
      "We recommend equipment based on the work it needs to do, the installation conditions and compatibility with your existing setup.",
  },
  {
    icon: CheckCircle2,
    title: "Plan & Quote Clearly",
    description:
      "The itemised quotation identifies the proposed equipment, installation scope and work that may cost extra.",
  },
  {
    icon: Wrench,
    title: "Install, Configure & Test",
    description:
      "We install, configure and test the features included in the agreed work.",
  },
  {
    icon: Headphones,
    title: "Handover & Support",
    description:
      "At handover, we show you how to use the agreed features, such as phone viewing where included, and explain the applicable warranty and maintenance terms.",
  },
]

const serviceCategories: { title: Service["category"]; icon: typeof ShieldCheck; description: string }[] = [
  { title: "Security & Surveillance", icon: ShieldCheck, description: "Plan camera coverage, staff attendance, and access at entrances." },
  { title: "Networking & IT", icon: Network, description: "Set up and maintain wired networks, Wi-Fi coverage, and IT infrastructure." },
  { title: "Smart Technology", icon: Smartphone, description: "Add keyless entry, connected home controls, or an audio system." },
  { title: "Alarm & Safety", icon: BellRing, description: "Explore glass-break detection and emergency alert options." },
]

const serviceLabels: Record<string, string> = {
  "cctv-surveillance": "CCTV Camera Installation",
  "biometric-attendance": "Biometric Attendance Systems",
  "access-control-system": "Access Control Systems",
  "video-door-phone": "Video Door Phones",
  "networking-solutions": "LAN Networking & Structured Cabling",
  "wifi-mesh-networking": "Wi-Fi & Mesh Networking",
  "server-networking-infrastructure": "Server & Network Infrastructure",
  "speaker-solutions": "PA & Speaker Systems",
  "glass-break-alarm-system": "Glass Break Alarm Systems",
  "emergency-alarm-system": "Emergency Alarm Systems",
}

/* =========================================================
   ABOUT SLIDER
   ========================================================= */

export function AboutSlider() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)

  const touchStartX = useRef<number | null>(null)
  const touchEndX = useRef<number | null>(null)

  const changeSlide = useCallback(
    (direction: "next" | "previous") => {
      if (isAnimating) return

      setIsAnimating(true)

      setActive((current) =>
        direction === "next"
          ? (current + 1) % slides.length
          : (current - 1 + slides.length) % slides.length
      )

      window.setTimeout(() => {
        setIsAnimating(false)
      }, 700)
    },
    [isAnimating]
  )

  const next = useCallback(() => {
    changeSlide("next")
  }, [changeSlide])

  const previous = useCallback(() => {
    changeSlide("previous")
  }, [changeSlide])

  /* =======================================================
     AUTOPLAY
     ======================================================= */

  useEffect(() => {
    if (paused) return

    const timer = window.setInterval(next, 6500)

    return () => window.clearInterval(timer)
  }, [next, paused])

  /* =======================================================
     KEYBOARD
     ======================================================= */

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") next()
      if (event.key === "ArrowLeft") previous()
    }

    window.addEventListener("keydown", handleKeyDown)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [next, previous])

  /* =======================================================
     TOUCH
     ======================================================= */

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.touches[0]?.clientX ?? null
  }

  const handleTouchMove = (event: React.TouchEvent) => {
    touchEndX.current = event.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) {
      return
    }

    const distance = touchStartX.current - touchEndX.current

    if (Math.abs(distance) > 50) {
      distance > 0 ? next() : previous()
    }

    touchStartX.current = null
    touchEndX.current = null
  }

  const slide = slides[active]
  const Icon = slide.icon

  return (
    <div className="overflow-hidden bg-background">

      {/* =========================================================
          01 — WHO WE ARE
          ========================================================= */}

      <section
        className="public-hero relative isolate overflow-hidden"
        aria-labelledby="about-slider-heading"
        aria-roledescription="carousel"
        aria-label="About VisionSecure Smart Technologies"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Background */}

        <div
          key={slide.image}
          className="absolute inset-0 animate-[aboutZoom_6.5s_ease-out_forwards]"
        >
          <Image
            src={slide.image}
            alt=""
            fill
            priority={active === 0}
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div aria-hidden="true" className="public-hero-overlay" />

        {/* Content */}

        <div className="relative mx-auto flex min-h-[650px] max-w-7xl items-center px-4 py-24 sm:px-8 lg:min-h-[700px]">
          <div className="w-full">

            <div className="max-w-3xl">

              <div
                key={`${slide.eyebrow}-eyebrow`}
                className="animate-[aboutFadeUp_0.7s_ease-out_both]"
              >
                <span className={cn(heroLabelClass, "items-center gap-2")}>
                  <Icon className="h-4 w-4" />
                  {slide.eyebrow}
                </span>
              </div>

              <h1
                id="about-slider-heading"
                key={`${slide.title}-title`}
                className="mt-6 text-balance text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
              >
                About VisionSecure Smart Technologies, Lucknow
              </h1>

              <p
                key={`${slide.text}-text`}
                className="mt-6 max-w-2xl text-base leading-7 text-white/90 sm:text-lg sm:leading-8"
              >
                {slide.text}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">

                <Link
                  href="/contact"
                  className={cn(heroPrimaryLinkClass, "group gap-2")}
                >
                  Discuss Your Project
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/gallery"
                  className={cn(heroSecondaryLinkClass, "group gap-2")}
                >
                  See Installation Work
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

              </div>

            </div>

          </div>

          {/* Navigation */}

          <div className="absolute bottom-8 left-4 right-4 flex items-center justify-between sm:left-8 sm:right-8">

            <div className="hidden text-sm font-medium text-white/80 sm:block">
              <span className="text-white">
                {String(active + 1).padStart(2, "0")}
              </span>

              <span className="mx-2">/</span>

              <span>
                {String(slides.length).padStart(2, "0")}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {slides.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  aria-label={`Show slide ${index + 1}`}
                  aria-current={index === active}
                  onClick={() => {
                    if (index === active || isAnimating) return

                    setIsAnimating(true)
                    setActive(index)

                    window.setTimeout(() => {
                      setIsAnimating(false)
                    }, 700)
                  }}
                  className={cn(
                    "h-2 rounded-full transition-all duration-500",
                    index === active
                      ? "w-10 bg-accent"
                      : "w-2 bg-white/50 hover:bg-white/80"
                  )}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">

              <button
                type="button"
                onClick={previous}
                disabled={isAnimating}
                aria-label="Previous slide"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/80 bg-black/20 text-white transition hover:bg-black/40 disabled:opacity-50"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={next}
                disabled={isAnimating}
                aria-label="Next slide"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/80 bg-black/20 text-white transition hover:bg-black/40 disabled:opacity-50"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

            </div>
          </div>
        </div>

        {!paused && (
          <div
            key={active}
            className="absolute bottom-0 left-0 h-[2px] animate-[aboutProgress_6.5s_linear_forwards] bg-accent"
          />
        )}
      </section>

      {/* =========================================================
          02 — COMPANY STORY
          ========================================================= */}

      <section className="relative overflow-hidden bg-background py-24 sm:py-28">

        <div
          aria-hidden="true"
          className="absolute left-1/2 top-0 h-[450px] w-[650px] -translate-x-1/2 rounded-full bg-primary/[0.05] blur-[140px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-8">

          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">

            {/* Text */}

            <div>

              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/[0.06] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-ink">
                <Building2 className="h-4 w-4" />
                About VisionSecure Smart Technologies
              </span>

              <h2 className="mt-5 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                Brands We Work With
              </h2>

              <div className="mt-6 space-y-5 text-base leading-8 text-muted-foreground sm:text-lg">

                <p>
                  We install and support equipment from {brands.map(brand => brand.name).join(", ")}. We recommend models based on compatibility, installation conditions and your budget.
                </p>

                <p>
                  The quotation identifies the proposed models and applicable warranty terms.
                </p>

              </div>

            </div>

            {/* Highlight Card */}

            <div className="relative">

              <div className="absolute -inset-4 rounded-[2rem] bg-primary/[0.05] blur-2xl" />

              <article className="relative overflow-hidden rounded-3xl border border-border/[0.08] bg-card/[0.025] p-8 backdrop-blur-md sm:p-10">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-highlight/20 bg-highlight/[0.07] text-highlight-ink">
                  <ShieldCheck className="h-6 w-6" />
                </div>

                <h3 className="mt-7 text-2xl font-bold text-foreground">
                  Serving Lucknow
                </h3>

                <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
                  Share your Lucknow property type and the areas or devices you want to cover.
                </p>

              </article>

            </div>

          </div>

        </div>
      </section>

      {/* =========================================================
          06 — HOW WE WORK
          ========================================================= */}

      <section className="relative overflow-hidden bg-background py-24 sm:py-28">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(148,163,184,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.4) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-8">

          <div className="mx-auto max-w-3xl text-center">

            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/[0.06] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-ink">
              <Settings2 className="h-4 w-4" />
              How We Work
            </span>

            <h2 className="mt-5 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              How We Plan and Install Your System
            </h2>

          </div>

          <div className="relative mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {approachSteps.map((step, index) => {
              const StepIcon = step.icon

              return (
                <article
                  key={step.title}
                  className="group relative overflow-hidden rounded-2xl border border-border/[0.08] bg-card/[0.025] p-6 backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:border-primary/25 hover:bg-card/[0.045] hover:shadow-2xl hover:shadow-black/20"
                >

                  <div className="absolute -right-12 -top-12 h-28 w-28 rounded-full bg-primary/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

                  <div className="relative">

                    <div className="flex items-center justify-between">

                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/15 bg-primary/[0.07] text-brand-ink transition-all duration-300 group-hover:border-primary/30 group-hover:bg-primary hover:text-primary-foreground group-hover:text-foreground">
                        <StepIcon className="h-5 w-5" />
                      </div>

                      <span className="text-xs font-bold text-muted-foreground">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                    </div>

                    <h3 className="mt-5 text-lg font-bold text-foreground transition-colors duration-300 group-hover:text-brand-ink">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {step.description}
                    </p>

                  </div>

                </article>
              )
            })}

          </div>

          <div className="mt-12 text-center">

            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-1 hover:bg-primary hover:text-primary-foreground hover:shadow-xl hover:shadow-primary/20"
            >
              Discuss Your Requirement
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

          </div>

        </div>
      </section>

      <section aria-labelledby="about-services" className="border-y border-border bg-secondary">
        <div className="page-container section-space">
          <header className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-wide text-brand-green">What We Do</p>
              <h2 id="about-services" className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Security &amp; Networking Services in Lucknow
              </h2>
              <p className="mt-4 text-base leading-7 text-muted-foreground">
                VisionSecure Smart Technologies provides CCTV Camera Installation, Biometric Attendance, Access Control, and Office Networking for homes, shops, offices, schools, and commercial properties in Lucknow. We also install Wi-Fi &amp; Mesh Networks, Smart Door Locks, and Home Automation Systems, and provide IT Support &amp; Annual Maintenance for existing systems.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex min-h-11 w-fit shrink-0 items-center gap-2 self-start rounded-full border border-primary/30 bg-card px-5 py-2.5 text-sm font-bold text-brand-ink transition-colors hover:border-accent hover:bg-accent/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:self-auto"
            >
              View All Services
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </header>
          <div className="mt-8 grid gap-4 md:grid-cols-2 md:gap-6">
            {serviceCategories.map(({ title, icon: CategoryIcon, description }) => (
              <article key={title} className="min-w-0 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
                <header className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-brand-green">
                    <CategoryIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold leading-6 text-foreground">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">{description}</p>
                  </div>
                </header>
                <ul className="mt-5 divide-y divide-border border-t border-border">
                  {services.filter(service => service.category === title).map(service => (
                    <li key={service.slug}>
                      <Link
                        href={`/services/${service.slug}`}
                        className="flex min-h-11 min-w-0 items-center justify-between gap-3 rounded-lg px-2 py-2.5 text-sm font-semibold leading-5 text-brand-ink transition-colors hover:bg-accent/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        <span className="min-w-0 break-words">{serviceLabels[service.slug] ?? service.title}</span>
                        <ArrowRight className="h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          ANIMATIONS
          ========================================================= */}

      <style jsx>{`
        @keyframes aboutFadeUp {
          from {
            opacity: 0;
            transform: translateY(24px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes aboutZoom {
          from {
            transform: scale(1.06);
          }

          to {
            transform: scale(1);
          }
        }

        @keyframes aboutProgress {
          from {
            width: 0%;
          }

          to {
            width: 100%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

    </div>
  )
}
