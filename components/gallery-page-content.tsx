"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

type GalleryItem = { src: string; title: string; alt: string; kind?: string; cover?: string }

const galleryImages: GalleryItem[] = [
  {
    src: "/images/IP_Camera_blog.png",
    title: "CP Plus IP CCTV Camera Installation",
    alt: "Outdoor Security Camera Mounted On A Fence Post",
  },
  {
    src: "/images/Cp_analog_cctv.mp4",
    title: "CP Plus Analog CCTV Camera Installation",
    cover: "/images/brands/cpplus_logo.png",
    alt: "",
  },
  {
    src: "/images/network-rack-and-lan-cabling.webp",
    title: "Network equipment and cabling illustration",
    alt: "Wall-Mounted Network Cabinet With Cabling",
    kind: "Illustration",
  },
  {
    src: "/images/cctv-camera-system.webp",
    title: "CCTV camera equipment illustration",
    alt: "Wall-Mounted Dome CCTV Camera Beside An Equipment Box",
    kind: "Illustration",
  },
  {
    src: "/images/Wireless_CCTV_Imou.mp4",
    title: "Advanced Wireless CCTV Installation",
    cover: "/images/brands/Imou_logo.png",
    alt: "",
  },
  {
    src: "/images/service-biometric.jpg",
    title: "Biometric Access Control System",
    alt: "Person Using A Biometric Access Terminal",
    kind: "System example",
  },
  {
    src: "/images/structured-cabling.webp",
    title: "Structured network cabling",
    alt: "Laptop In Front Of A Network Cabinet",
    kind: "Cabling example",
  },
  {
    src: "/images/service-automation.jpg",
    title: "Smart Home Automation Solutions",
    alt: "Person Using A Tablet Beside A Wall-Mounted Smart Home Control Panel",
    kind: "System example",
  },
  {
    src: "/images/Hikvision_CCTV.mp4",
    title: "Hikvision IP CCTV Camera Installation with Built-in Microphone",
    cover: "/images/brands/Hikvision_logo.png",
    alt: "",
  },
  {
    src: "/images/service-access.jpg",
    title: "Access Control & Secure Entry Systems",
    alt: "Person Holding An Access Card To A Door Reader",
    kind: "System example",
  },
  {
    src: "/images/Wireless_Wifi_CCTV_Imou.mp4",
    title: "Imou Wireless Wi-Fi CCTV Camera Installation with Two-Way Audio",
    cover: "/images/brands/Imou_logo.png",
    alt: "",
  },
]

export function GalleryPageContent() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)

  const closeLightbox = () => {
    setSelectedItem(null)
    triggerRef.current?.focus()
  }

  return (
    <section className="section-space min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* HEADING SECTION */}
        <div className="mb-16 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl font-bold tracking-tight text-foreground lg:text-6xl"
          >
            Our Installation Gallery
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground"
          >
            Browse security and smart technology photos, videos, and illustrations.
          </motion.p>
        </div>

        {/* IMAGE & VIDEO GRID */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((item, index) => (
            <motion.button
              key={item.src}
              type="button"
              aria-label={`${item.cover ? "Play" : "View"} ${item.title}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              onClick={(event) => {
                triggerRef.current = event.currentTarget
                setSelectedItem(item)
              }}
              className="group relative cursor-pointer overflow-hidden rounded-xl border border-border/70 bg-card text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/70 hover:shadow-lg"
            >
              <span className="relative flex h-[300px] w-full items-center justify-center overflow-hidden bg-background">
                <Image
                  src={item.cover ?? item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1536px) 475px, (min-width: 1280px) 389px, (min-width: 1024px) 304px, (min-width: 768px) 356px, (min-width: 640px) 292px, calc(100vw - 2rem)"
                  className={item.cover ? "bg-white object-contain p-10" : "object-cover transition-transform duration-700 ease-out group-hover:scale-110"}
                />

                {/* Video Indicator Icon */}
                {item.cover && (
                  <span className="absolute top-4 right-4 bg-background/60 backdrop-blur-md text-foreground p-2 rounded-full z-10 text-xs font-semibold uppercase tracking-wider border border-border">
                    ▶ Video
                  </span>
                )}

                {/* Hover Overlays */}
                <span className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/35 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
                
                <span className={cn(
                  "absolute inset-x-0 bottom-0 z-20 p-6",
                  item.cover
                    ? "bg-gradient-to-t from-background via-background/95 to-transparent"
                    : "translate-y-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                )}>
                  {item.kind && <span className="mb-1 block text-sm font-semibold uppercase tracking-wider text-brand-green">{item.kind}</span>}
                  <span className="block text-xl font-bold text-foreground">{item.title}</span>
                </span>
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            onKeyDown={(event) => { if (event.key === "Escape") closeLightbox() }}
            role="dialog"
            aria-label={selectedItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-md p-4 md:p-10 cursor-zoom-out"
          >
            {/* Close Button */}
            <button 
              type="button"
              autoFocus
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-foreground/70 hover:text-foreground bg-card/10 hover:bg-card/20 p-3 rounded-full transition-all duration-200 z-50 text-xl font-bold"
              aria-label="Close Lightbox"
            >
              ✕
            </button>

            {/* Large Content Container */}
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 150 }}
              onClick={(e) => e.stopPropagation()} 
              className="relative max-w-5xl w-full h-[70vh] md:h-[80vh] overflow-hidden rounded-2xl bg-card border border-border shadow-2xl cursor-default flex items-center justify-center"
            >
              {selectedItem.cover ? (
                <video
                  key={selectedItem.src}
                  src={selectedItem.src}
                  aria-label={selectedItem.title}
                  controls
                  autoPlay
                  playsInline
                  className="max-w-full max-h-full object-contain p-2 md:p-4 z-20"
                />
              ) : (
                <Image
                  src={selectedItem.src}
                  alt={selectedItem.alt}
                  fill
                  sizes="(min-width: 69rem) 1022px, (min-width: 48rem) calc(100vw - 82px), calc(100vw - 34px)"
                  loading="eager"
                  className="object-contain p-2 md:p-4"
                />
              )}
              
              {/* Bottom Caption in Lightbox */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-background/90 to-transparent p-6 text-center z-10 pointer-events-none">
                {selectedItem.kind && (
                  <p className="mb-1 text-sm font-semibold text-brand-green">{selectedItem.kind}</p>
                )}
                <h3 className="text-lg md:text-2xl font-semibold text-foreground tracking-wide">
                  {selectedItem.title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
