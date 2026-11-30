"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { homeSlides } from "@/lib/home-slides"
import {
  heroDescriptionClass,
  heroHeadingClass,
  heroLabelClass,
  heroPrimaryLinkClass,
  heroSecondaryLinkClass,
} from "@/lib/hero-styles"
import { cn } from "@/lib/utils"

export function HeroSlider() {
  const [current, setCurrent] = useState(0)
  const [ready, setReady] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [keyboardFocused, setKeyboardFocused] = useState(false)
  const [previousBackground, setPreviousBackground] = useState(0)
  const [loadedBackgrounds, setLoadedBackgrounds] = useState<number[]>([])
  const slide = homeSlides[current]
  const background = loadedBackgrounds.includes(current) ? current : previousBackground

  useEffect(() => {
    setReady(true)
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  }, [])

  useEffect(() => {
    if (!ready || reducedMotion || keyboardFocused) return
    const timer = setInterval(() => setCurrent(index => (index + 1) % homeSlides.length), 6000)
    return () => clearInterval(timer)
  }, [ready, reducedMotion, keyboardFocused, current])

  useEffect(() => {
    if (loadedBackgrounds.includes(current)) setPreviousBackground(current)
  }, [current, loadedBackgrounds])

  return (
    <section id="home" onPointerDownCapture={() => setKeyboardFocused(false)} onFocusCapture={event => setKeyboardFocused((event.target as HTMLElement).matches(":focus-visible"))} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setKeyboardFocused(false) }} tabIndex={-1} aria-labelledby="home-heading" className="relative isolate overflow-hidden bg-[#061b32] pt-[72px] text-white">
      <h1 id="home-heading" className="relative z-10 border-y border-white/20 bg-[#061b32] px-4 py-4 text-center font-display text-lg font-bold sm:text-xl lg:text-2xl">Security, Networking &amp; Smart Solutions in Lucknow</h1>
      <div className="relative min-h-[650px]">
        {homeSlides.map((item, index) => (
          <div key={item.slug} aria-hidden={background !== index} className={cn("absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none", background === index ? "z-[1] opacity-100" : "pointer-events-none opacity-0")}>
            <Link href={`/services/${item.slug}`} tabIndex={background === index ? 0 : -1} aria-label={`${item.label} service details from banner image`} className="absolute inset-0 block focus-visible:outline focus-visible:outline-4 focus-visible:outline-inset focus-visible:outline-accent">
              {(index === 0 || current === index || loadedBackgrounds.includes(index)) && (
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="100vw"
                  className="object-cover object-center"
                  loading="eager"
                  fetchPriority={index === 0 ? "high" : "auto"}
                  onLoad={() => setLoadedBackgrounds(previous => previous.includes(index) ? previous : [...previous, index])}
                />
              )}
            </Link>
          </div>
        ))}
        <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-[#03182e]/95 via-[#03182e]/85 to-black/30" />
        <div className="page-container pointer-events-none relative z-10 py-12 sm:py-16 lg:py-20">
          <div id="home-service-panel" className="pointer-events-auto max-w-3xl" aria-live="polite" aria-atomic="true">
            <p className={heroLabelClass}>{slide.accent}</p>
            <h2 className={heroHeadingClass}>{slide.headline}</h2>
            <p className={heroDescriptionClass}>{slide.description}</p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link href={`/contact?service=${slide.slug}`} className={heroPrimaryLinkClass}>{slide.enquiry}</Link>
              <Link href={`/services/${slide.slug}`} className={heroSecondaryLinkClass}>{slide.explore}</Link>
            </div>
          </div>
          <div className="pointer-events-auto mt-10 flex flex-wrap gap-3 pr-16 sm:pr-0 lg:mt-14" role="group" aria-label="Choose a service">
            {homeSlides.map((item, index) => <button key={item.slug} type="button" disabled={!ready} aria-pressed={current === index} aria-controls="home-service-panel" onClick={() => setCurrent(index)} className={cn("min-h-11 rounded-full border-2 px-5 py-2 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white", current === index ? "border-accent bg-accent text-accent-foreground" : "border-white/80 bg-black/20 text-white hover:bg-white/15")}>{item.label}</button>)}
          </div>
        </div>
      </div>
    </section>
  )
}
