// components/gallery-hero-slider.tsx

"use client"

import { useEffect, useState } from "react"

import Image from "next/image"
import Link from "next/link"

import { motion, AnimatePresence } from "framer-motion"

import {
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Camera,
  ArrowRight,
  CheckCircle2,
  ImageIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"

const slides = [
  {
    title: "Our Security Installation Gallery",
    subtitle:
      "Explore CCTV, biometric, networking, alarm, and smart automation systems for homes and workplaces.",
    image: "/images/project-1.jpg",
    imageAlt: "Glass Office Building With Security Cameras Near The Roof",
  },

  {
    title: "Professional CCTV Installations",
    subtitle:
      "Advanced surveillance systems with HD cameras, AI analytics, night vision, and remote monitoring solutions.",
    image: "/images/cctv-camera-system.webp",
  },

  {
    title: "Smart Biometric & Access Control",
    subtitle:
      "Modern attendance systems, smart locks, boom barriers, and intelligent access management solutions.",
    image: "/images/Essl_Biom.png",
  },

  {
    title: "Networking & Server Infrastructure",
    subtitle:
      "Reliable structured cabling, WiFi networking, server rooms, and enterprise-grade infrastructure setup.",
    image: "/images/network-rack-and-lan-cabling.webp",
  },

  {
    title: "Smart Home & Automation Solutions",
    subtitle:
      "Luxury smart home automation with lighting control, video door phones, and integrated security systems.",
      image: "/images/Smart_home.png",
    },
]

export function GalleryHeroSlider({ heading }: { heading: string }) {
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
          initial={currentSlide === 0 ? false : { opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <Image
            src={slides[currentSlide].image}
            alt={slides[currentSlide].imageAlt ?? slides[currentSlide].title}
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
            initial={currentSlide === 0 ? false : { opacity: 0, y: 80 }}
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
                className="rounded-full bg-primary px-8 text-primary-foreground shadow-2xl shadow-primary/20 transition-all duration-300 hover:scale-105 hover:bg-primary"
                asChild
              >
                <Link href="/contact">

                  Get Free Consultation

                  <ArrowRight className="ml-2 h-5 w-5" />

                </Link>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="rounded-full border-border bg-card/10 px-8 text-foreground backdrop-blur-md transition-all duration-300 hover:bg-card/20"
                asChild
              >
                <Link href="/services">

                  View Our Services

                </Link>
              </Button>

            </div>

            {/* FEATURES */}
            <div className="mt-12 grid grid-cols-2 gap-4 text-sm text-muted-foreground lg:grid-cols-4">

              <div className="rounded-2xl border border-border bg-card/5 p-4 backdrop-blur-md">

                <div className="flex items-center gap-2">

                  <CheckCircle2 className="h-4 w-4 text-brand-green" />

                  Equipment Examples

                </div>

              </div>

              <div className="rounded-2xl border border-border bg-card/5 p-4 backdrop-blur-md">

                <div className="flex items-center gap-2">

                  <Camera className="h-4 w-4 text-highlight-ink" />

                  CCTV Equipment

                </div>

              </div>

              <div className="rounded-2xl border border-border bg-card/5 p-4 backdrop-blur-md">

                <div className="flex items-center gap-2">

                  <ImageIcon className="h-4 w-4 text-status-pink" />

                  Photos & Videos

                </div>

              </div>

              <div className="rounded-2xl border border-border bg-card/5 p-4 backdrop-blur-md">

                <div className="flex items-center gap-2">

                  <CheckCircle2 className="h-4 w-4 text-brand-green" />

                  Trusted Support

                </div>

              </div>

            </div>

          </motion.div>

        </div>

      </div>

      {/* LEFT BUTTON */}
      <button
        type="button"
        aria-label="Previous gallery slide"
        onClick={prevSlide}
        className="absolute left-5 top-1/2 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/40 text-foreground backdrop-blur-md transition-all duration-300 hover:bg-primary"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>

      {/* RIGHT BUTTON */}
      <button
        type="button"
        aria-label="Next gallery slide"
        onClick={nextSlide}
        className="absolute right-5 top-1/2 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/40 text-foreground backdrop-blur-md transition-all duration-300 hover:bg-primary"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* DOTS */}
      <div className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 gap-3">

        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Show gallery slide ${index + 1}`}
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

    </section>
  )
}
