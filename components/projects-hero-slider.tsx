// components/projects-hero-slider.tsx

"use client"

import { useEffect, useState } from "react"

import Image from "next/image"
import Link from "next/link"

import { ChevronLeft, ChevronRight, ShieldCheck } from "lucide-react"

import { motion, AnimatePresence, useReducedMotion } from "framer-motion"

import { Button } from "@/components/ui/button"

const slides = [
  {
    title: "CCTV equipment",
    image: "/images/cctv-cameras-and-recorder.webp",
  },
  {
    title: "Network rack and cabling",
    image: "/images/network-rack-and-lan-cabling.webp",
  },
]

export function ProjectsHeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === slides.length - 1 ? 0 : prev + 1
      )
    }, 5000)

    return () => clearInterval(interval)
  }, [reduceMotion])

  const nextSlide = () => {
    setCurrentSlide((prev) =>
      prev === slides.length - 1 ? 0 : prev + 1
    )
  }

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    )
  }

  return (
    <section className="public-hero relative isolate overflow-hidden">

      {/* BACKGROUND SLIDER */}
      <AnimatePresence mode="wait">

        <motion.div
          key={currentSlide}
          initial={currentSlide === 0 || reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.4 }}
          className="absolute inset-0"
        >
          <Image
            src={slides[currentSlide].image}
            alt=""
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority={currentSlide === 0 ? "high" : "auto"}
            className="object-cover"
          />

          <div aria-hidden="true" className="public-hero-overlay" />

        </motion.div>

      </AnimatePresence>

      {/* CONTENT */}
      <div className="relative z-20 flex min-h-[90svh] items-center pb-20 pt-28">

        <div className="container mx-auto px-4 lg:px-8">

          <div className="max-w-3xl">

            {/* BADGE */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-5 py-2 text-sm font-medium text-brand-ink backdrop-blur-md">

              <ShieldCheck className="h-4 w-4" />

              VisionSecure Smart Technologies

            </div>

            {/* TITLE */}
            <h1 className="text-4xl font-extrabold leading-tight text-foreground sm:text-5xl lg:text-7xl">

              VisionSecure projects

            </h1>

            {/* SUBTITLE */}
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground lg:text-xl">

              Explore what to consider for a security or networking installation in Lucknow, from planning the site to checking the system at handover.

            </p>

            {/* BUTTONS */}
            <div className="mt-10 flex flex-wrap gap-4">

              <Button
                size="lg"
                className="rounded-full bg-primary px-8 text-primary-foreground shadow-2xl shadow-primary/20 transition-all duration-300 hover:scale-105 hover:bg-primary hover:text-primary-foreground"
                asChild
              >
                <Link href="/contact">

                  Start Your Project

                </Link>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="rounded-full border-border bg-card/10 px-8 text-foreground backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-card/20"
                asChild
              >
                <a
                  href="https://wa.me/919872133840"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat on WhatsApp
                </a>
              </Button>

            </div>

          </div>

        </div>

      </div>

      {/* LEFT BUTTON */}
      <button
        type="button"
        aria-label="Previous project illustration"
        onClick={prevSlide}
        className="absolute bottom-5 left-4 z-30 flex size-11 items-center justify-center rounded-full border border-border bg-background/60 text-foreground transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>

      {/* RIGHT BUTTON */}
      <button
        type="button"
        aria-label="Next project illustration"
        onClick={nextSlide}
        className="absolute bottom-5 right-4 z-30 flex size-11 items-center justify-center rounded-full border border-border bg-background/60 text-foreground transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* DOTS */}
      <div className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 gap-3">

        {slides.map(({ title }, index) => (
          <button
            key={title}
            type="button"
            aria-label={`Show illustration: ${title}`}
            aria-pressed={currentSlide === index}
            onClick={() => setCurrentSlide(index)}
            className="flex size-11 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span className={currentSlide === index ? "h-2 w-7 rounded-full bg-primary" : "size-2 rounded-full bg-foreground/60"} />
          </button>
        ))}

      </div>

    </section>
  )
}
