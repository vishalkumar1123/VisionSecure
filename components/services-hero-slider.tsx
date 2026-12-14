"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { FaWhatsapp } from "react-icons/fa"
import {
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
} from "lucide-react"

import { motion, AnimatePresence } from "framer-motion"

import { Button } from "@/components/ui/button"

const slides = [
  {
    title: "Advanced CCTV Surveillance Solutions",
    subtitle:
      "Protect your home, office, warehouse, school, and commercial property with smart AI-powered CCTV surveillance systems and remote monitoring solutions.",
    image: "/images/cctv-camera-system.webp",
    imageAlt: "",
  },

  {
    title: "Smart Biometric Attendance Systems",
    subtitle:
      "Fingerprint and face recognition systems for secure employee attendance tracking and intelligent access management.",
    image: "/images/essl.jpg",
  },

  {
    title: "Access Control & Smart Entry Solutions",
    subtitle:
      "Plan door readers, locks and entry permissions around the people who need access.",
    image: "/images/service-access.jpg",
    imageAlt: "Person Holding An Access Card To A Door Reader",
  },

  {
    title: "Professional Networking Solutions",
    subtitle:
      "Enterprise-grade WiFi setup, structured cabling, server configuration, and secure networking infrastructure.",
    image: "/images/network-rack-and-lan-cabling.webp",
  },

  {
    title: "Smart Home Automation Solutions",
    subtitle:
      "Control lighting, curtains, climate, appliances, and security systems with advanced smart home automation.",
    image: "/images/Smart_home.png",
    imageAlt: "Smart Home Diagram With Lighting, Security & Temperature Controls",
  },

  {
    title: "Video Door Phone Security Systems",
    subtitle:
      "HD video door phones with mobile connectivity, two-way communication, and smart entrance security.",
    image: "/images/VideoDoor_Bell.png",
    imageAlt: "Video Doorbell & Indoor Monitor Showing A Visitor",
  },

  {
    title: "Emergency Alarm Systems",
    subtitle:
      "Identify who needs to trigger an alert, where it should be heard or seen, and how it will be tested.",
    image: "/images/EmergencyAlarm.jpeg",
    imageAlt: "Red Panic Alarm Button Beside An Alarm Sounder",
  },

  {
    title: "AMC & Maintenance Services",
    subtitle:
      "Discuss the CCTV or IT equipment that needs maintenance and the checks to include in the agreed scope.",
    image: "/images/AMC.png",
    imageAlt: "CCTV Maintenance Graphic With A Technician & Security Camera",
  },
]

export function ServicesHeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === slides.length - 1 ? 0 : prev + 1
      )
    }, 5000)

    return () => clearInterval(interval)
  }, [])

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

      {/* Background Slider */}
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

      {/* Main Content */}
      <div className="relative z-20 flex min-h-[90svh] items-center pb-20 pt-28">

        <div className="container mx-auto px-4 lg:px-8">

          <motion.div
            key={currentSlide}
            initial={currentSlide === 0 ? false : { opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >

            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-5 py-2 text-sm font-medium text-brand-ink backdrop-blur-md">

              <ShieldCheck className="h-4 w-4" />

              VisionSecure Smart Technologies

            </div>

            {/* Heading */}
            <h1 className="text-4xl font-extrabold leading-tight text-foreground sm:text-5xl lg:text-7xl">

              Security and IT services in Lucknow

            </h1>

            {/* Subtitle */}
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground lg:text-xl">

              {slides[currentSlide].subtitle}

            </p>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-wrap gap-4">

              <Button
                size="lg"
                className="rounded-full bg-primary px-8 text-primary-foreground shadow-2xl shadow-primary/20 transition-all duration-300 hover:scale-105 hover:bg-primary hover:text-primary-foreground"
                asChild
              >
                <Link href="/contact">

                  Discuss Your Requirements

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
                  <FaWhatsapp className="h-5 w-5 text-brand-green" />
                  Chat on WhatsApp
                </a>
              </Button>

            </div>

            {/* Features */}
            <div className="mt-12 grid grid-cols-2 gap-4 text-sm text-muted-foreground lg:grid-cols-4">

              <div className="rounded-2xl border border-border bg-card/5 p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-card/10">

                <div className="flex items-center gap-2">

                  <CheckCircle2 className="h-4 w-4 text-brand-green" />

                  Requirement-Based Solutions

                </div>

              </div>

              <div className="rounded-2xl border border-border bg-card/5 p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-card/10">

                <div className="flex items-center gap-2">

                  <CheckCircle2 className="h-4 w-4 text-brand-green" />

                  Trusted Brands

                </div>

              </div>

              <div className="rounded-2xl border border-border bg-card/5 p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-card/10">

                <div className="flex items-center gap-2">

                  <CheckCircle2 className="h-4 w-4 text-brand-green" />

                  Expert Engineers

                </div>

              </div>

              <div className="rounded-2xl border border-border bg-card/5 p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-card/10">

                <div className="flex items-center gap-2">

                  <CheckCircle2 className="h-4 w-4 text-brand-green" />

                  Ongoing Support Options

                </div>

              </div>

            </div>

          </motion.div>

        </div>

      </div>

      {/* Left Arrow */}
      <button
        type="button"
        aria-label="Previous Slide"
        onClick={prevSlide}
        className="absolute left-5 top-1/2 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/40 text-foreground backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-primary hover:text-primary-foreground"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>

      {/* Right Arrow */}
      <button
        type="button"
        aria-label="Next Slide"
        onClick={nextSlide}
        className="absolute right-5 top-1/2 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/40 text-foreground backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-primary hover:text-primary-foreground"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Slider Dots */}
      <div className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 gap-3">

        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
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
