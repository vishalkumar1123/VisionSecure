"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { ArrowRight, Pause, Phone, Play, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ConsultationDialog } from "@/components/consultation-dialog"

const motionSource = "/images/consultation-background.mp4"
const posterSource = "/images/consultation-background.webp"
const motionQuery = "(min-width: 768px) and (prefers-reduced-motion: no-preference)"

type Playback = "poster" | "ready" | "playing" | "paused"

export function CTABanner() {
  const sectionRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const playbackAllowed = useRef(false)
  const pausedByVisitor = useRef(false)
  const [playback, setPlayback] = useState<Playback>("poster")

  useEffect(() => {
    const section = sectionRef.current
    const video = videoRef.current
    if (!section || !video || !("IntersectionObserver" in window)) return

    const preference = window.matchMedia(motionQuery)
    const connection = (navigator as Navigator & { connection?: EventTarget & { saveData?: boolean } }).connection
    const threshold = 0.2
    let inView = false

    const syncPlayback = () => {
      const eligible = preference.matches && !connection?.saveData
      playbackAllowed.current = eligible && inView && !document.hidden

      if (!eligible) {
        if (video.hasAttribute("src")) {
          video.pause()
          video.removeAttribute("src")
          video.load()
        }
        setPlayback("poster")
        return
      }

      if (!playbackAllowed.current) {
        video.pause()
        return
      }
      if (pausedByVisitor.current) {
        if (!video.hasAttribute("src")) setPlayback("ready")
        return
      }

      if (video.error) return
      if (!video.hasAttribute("src")) video.src = motionSource
      if (video.paused) {
        void video.play().catch(() => {
          if (playbackAllowed.current && !video.error) {
            setPlayback(video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA ? "paused" : "ready")
          }
        })
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = Boolean(entry?.isIntersecting && entry.intersectionRatio >= threshold)
      syncPlayback()
    }, { threshold })
    observer.observe(section)
    preference.addEventListener("change", syncPlayback)
    connection?.addEventListener("change", syncPlayback)
    document.addEventListener("visibilitychange", syncPlayback)

    return () => {
      playbackAllowed.current = false
      observer.disconnect()
      preference.removeEventListener("change", syncPlayback)
      connection?.removeEventListener("change", syncPlayback)
      document.removeEventListener("visibilitychange", syncPlayback)
      video.pause()
    }
  }, [])

  function toggleMotion() {
    const video = videoRef.current
    if (!video || !playbackAllowed.current) return
    pausedByVisitor.current = !video.paused
    if (pausedByVisitor.current) video.pause()
    else {
      if (!video.hasAttribute("src")) video.src = motionSource
      void video.play().catch(() => {
        if (playbackAllowed.current && !video.error) {
          setPlayback(video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA ? "paused" : "ready")
        }
      })
    }
  }

  const showingVideo = playback === "playing" || playback === "paused"
  const motionLabel = playback === "playing" ? "Pause background animation" : "Play background animation"

  return (
    <section ref={sectionRef} aria-labelledby="home-consultation-heading" className="relative isolate overflow-hidden bg-[#071b35] py-20 text-white lg:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image src={posterSource} alt="" fill unoptimized className="object-cover object-[40%_70%]" />
        <video
          ref={videoRef}
          width={1280}
          height={720}
          muted
          loop
          playsInline
          preload="none"
          onPlaying={() => { if (playbackAllowed.current) setPlayback("playing") }}
          onPause={event => {
            const video = event.currentTarget
            if (video.hasAttribute("src") && !video.error) {
              setPlayback(video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA ? "paused" : "ready")
            }
          }}
          onError={() => setPlayback("poster")}
          className={`absolute inset-0 size-full object-cover object-[40%_70%] transition-opacity duration-500 motion-reduce:transition-none ${showingVideo ? "opacity-100" : "opacity-0"}`}
        />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, #06182fd9 14%, #06182f66 80%), linear-gradient(135deg, #071c39b3, #071c3959 64%, #06182f99)" }} />
      </div>

      <div className="page-container relative z-10 text-center">
        <div className="mx-auto max-w-4xl">
          <div aria-hidden="true" className="mb-6 inline-flex rounded-full border border-white/30 bg-white/10 p-3.5 text-accent">
            <Shield className="size-8" />
          </div>

          <h2 id="home-consultation-heading" className="mb-5 text-balance font-display text-3xl leading-tight font-bold sm:text-4xl lg:text-5xl xl:text-6xl">
            Ready to Secure Your Property?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-blue-50 lg:text-xl">
            Tell us what you want to install or improve, and we can discuss the next step.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
            <Button
              size="lg"
              className="h-14 w-full rounded-full bg-accent px-8 text-base font-semibold text-accent-foreground hover:bg-accent/90 sm:w-auto"
              asChild
            >
              <a href="/contact">
                Discuss Your Requirements
                <ArrowRight className="size-5" aria-hidden="true" />
              </a>
            </Button>
            <ConsultationDialog />
            <Button
              size="lg"
              variant="outline"
              className="h-14 w-full rounded-full border-white/50 bg-white/10 px-8 text-base font-semibold text-white hover:bg-white/20 hover:text-white dark:border-white/50 dark:bg-white/10 dark:hover:bg-white/20 sm:w-auto"
              asChild
            >
              <a href="tel:+919872133840">
                <Phone className="size-5" aria-hidden="true" />
                Call Now
              </a>
            </Button>
          </div>

          <ul className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-blue-50">
            {["Site Planning", "Expert Installation", "Applicable Warranty Terms"].map(label => (
              <li key={label} className="flex items-center gap-2">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {playback !== "poster" && (
        <button
          type="button"
          onClick={toggleMotion}
          aria-label={motionLabel}
          title={motionLabel}
          className="absolute bottom-4 left-14 z-10 grid size-11 place-items-center rounded-full border border-white/45 bg-[#061830]/85 text-white transition hover:bg-[#102d50] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:left-16"
        >
          {playback === "playing" ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
        </button>
      )}
    </section>
  )
}
