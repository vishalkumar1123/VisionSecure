// components/blog-hero-slider.tsx

"use client"

import { useEffect, useState } from "react"

import Image from "next/image"
import Link from "next/link"

import {
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Newspaper,
  CheckCircle2,
  ArrowRight,
} from "lucide-react"

import { motion, AnimatePresence } from "framer-motion"

import { Button } from "@/components/ui/button"

const slides = [
  {
    title: "Latest Security News & Technology Insights",

    subtitle:
      "Stay updated with CCTV technology trends, security innovations, smart automation systems, and surveillance solutions.",

    image: "/images/hero-blog.jpg",
  },

  {
    title: "Smart CCTV Installation Guides",

    subtitle:
      "Learn how to choose the best CCTV cameras, improve surveillance coverage, and secure your home or business effectively.",

    image: "/images/cctv-cameras-and-recorder.webp",
  },

  {
    title: "Biometric & Access Control Solutions",

    subtitle:
      "Explore modern biometric attendance systems, face recognition devices, and intelligent access control technologies.",

    image: "/images/Essl_Biom.png",
  },

  {
    title: "Home Automation & Smart Security",

    subtitle:
      "Discover advanced smart home technologies, automation systems, networking infrastructure, and IoT security.",

    image: "/images/Smart_home.png",
  },
]

export function BlogHeroSlider({ heading }: { heading: string }) {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide()
    }, 5000)

    return () => clearInterval(interval)
  }, [currentSlide])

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

      {/* BACKGROUND */}
      <AnimatePresence mode="wait">

        <motion.div
          key={currentSlide}
          initial={currentSlide === 0 ? false : { opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >

          <Image
            src={slides[currentSlide].image}
            alt={currentSlide === 0 ? "" : slides[currentSlide].title}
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

          <motion.div
            key={currentSlide}
            initial={currentSlide === 0 ? false : { opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >

            {/* BADGE */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-5 py-2 text-sm font-medium text-brand-ink backdrop-blur-md">

              <ShieldCheck className="h-4 w-4" />

              VisionSecure Smart Technologies

            </div>

            {/* TITLE */}
            <h1 className="text-4xl font-extrabold leading-tight text-foreground sm:text-5xl lg:text-7xl">

              {heading}

            </h1>

            {/* SUBTITLE */}
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground lg:text-xl">

              {slides[currentSlide].subtitle}

            </p>

            {/* BUTTONS */}
            <div className="mt-10 flex flex-wrap gap-4">

              <Button
                size="lg"
                className="group rounded-full bg-primary px-8 text-primary-foreground shadow-2xl shadow-primary/20 transition-all duration-300 hover:scale-105 hover:bg-primary hover:text-primary-foreground"
                asChild
              >
                <Link href="/contact">

                  Contact Us

                  <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />

                </Link>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="rounded-full border-border bg-card/10 px-8 text-foreground backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-card/20"
                asChild
              >
                <Link href="/services">

                  Explore Services

                </Link>
              </Button>

            </div>

            {/* FEATURES */}
            <div className="mt-12 grid grid-cols-2 gap-4 text-sm text-muted-foreground lg:grid-cols-4">

              <div className="rounded-2xl border border-border bg-card/5 p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-card/10">

                <div className="flex items-center gap-2">

                  <CheckCircle2 className="h-4 w-4 text-brand-green" />

                  Security Tips

                </div>

              </div>

              <div className="rounded-2xl border border-border bg-card/5 p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-card/10">

                <div className="flex items-center gap-2">

                  <CheckCircle2 className="h-4 w-4 text-brand-green" />

                  Latest Trends

                </div>

              </div>

              <div className="rounded-2xl border border-border bg-card/5 p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-card/10">

                <div className="flex items-center gap-2">

                  <CheckCircle2 className="h-4 w-4 text-brand-green" />

                  Smart Solutions

                </div>

              </div>

              <div className="rounded-2xl border border-border bg-card/5 p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-card/10">

                <div className="flex items-center gap-2">

                  <CheckCircle2 className="h-4 w-4 text-brand-green" />

                  Expert Guidance

                </div>

              </div>

            </div>

          </motion.div>

        </div>

      </div>

      {/* LEFT BUTTON */}
      <button
        type="button"
        aria-label="Previous slide"
        onClick={prevSlide}
        className="absolute left-5 top-1/2 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/40 text-foreground backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-primary hover:text-primary-foreground"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>

      {/* RIGHT BUTTON */}
      <button
        type="button"
        aria-label="Next slide"
        onClick={nextSlide}
        className="absolute right-5 top-1/2 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/40 text-foreground backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-primary hover:text-primary-foreground"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* DOTS */}
      <div className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 gap-3">

        {slides.map((slide, index) => (
          <button
            key={slide.title}
            type="button"
            aria-label={`Show slide: ${slide.title}`}
            aria-current={currentSlide === index ? "true" : undefined}
            onClick={() => setCurrentSlide(index)}
            className={`transition-all duration-300 ${
              currentSlide === index
                ? "h-3 w-10 rounded-full bg-primary"
                : "h-3 w-3 rounded-full bg-card/40 hover:bg-card"
            }`}
          />
        ))}

      </div>

      {/* SCROLL FADE */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />

      {/* FLOATING ICON */}
      <motion.div
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
        className="absolute bottom-24 right-10 hidden lg:flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-card/10 backdrop-blur-md"
      >

        <Newspaper className="h-8 w-8 text-brand-ink" />

      </motion.div>

    </section>
  )
}
