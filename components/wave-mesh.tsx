"use client"

import { useEffect, useRef } from "react"

const motionQuery = "(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
const introDuration = 4200
const liftDuration = 650
const rippleDuration = 900
const frameInterval = 1000 / 24

type Point = { x: number; y: number; at: number }
type MeshRow = { y: number; depth: number; spacing: number; dots: number; size: number; alpha: number }

export function WaveMesh({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const region = canvas?.parentElement
    if (!canvas || !region || typeof IntersectionObserver === "undefined") return

    const motion = window.matchMedia(motionQuery)
    const connection = (navigator as Navigator & { connection?: EventTarget & { saveData?: boolean } }).connection
    let visible = false
    let frameId = 0
    let lastFrame = 0
    let introStart: number | undefined
    let pointer: Point | undefined
    let ripple: Point | undefined
    let context: CanvasRenderingContext2D | null = null
    let width = 0
    let height = 0
    let rows: MeshRow[] = []
    let dotColor = "#5182b4"
    let crestColor = "#6d9b5e"
    let paletteDirty = true

    const eligible = () => motion.matches && !connection?.saveData
    const onScreen = () => eligible() && visible && !document.hidden

    const resize = () => {
      const nextWidth = canvas.clientWidth
      const nextHeight = canvas.clientHeight
      if (width === nextWidth && height === nextHeight) return

      width = nextWidth
      height = nextHeight
      if (!width || !height) return

      const scale = Math.min(window.devicePixelRatio || 1, 1.5, 2048 / width, 1152 / height)
      canvas.width = Math.max(1, Math.round(width * scale))
      canvas.height = Math.max(1, Math.round(height * scale))
      context?.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0)

      const rowCount = Math.min(30, Math.max(16, Math.round(height / 16)))
      rows = Array.from({ length: rowCount }, (_, index) => {
        const depth = 3.4 * (0.35 / 3.4) ** (index / (rowCount - 1))
        const perspective = (1 / depth - 1 / 3.4) / (1 / 0.35 - 1 / 3.4)
        const spacing = Math.max(width / 54, 12 + perspective * 20)

        return {
          y: height * (0.18 + 0.77 * perspective),
          depth,
          spacing,
          dots: Math.floor(width / spacing),
          size: 0.8 + perspective * 1.65,
          alpha: (0.12 + perspective * 0.55) * Math.min(1, index / 5),
        }
      })
    }

    const paint = (time: number) => {
      context ??= canvas.getContext("2d")
      if (!context) return

      resize()
      if (!width || !height) return

      if (paletteDirty) {
        const style = getComputedStyle(canvas)
        dotColor = style.getPropertyValue("--wave-dot").trim() || "#5182b4"
        crestColor = style.getPropertyValue("--wave-crest").trim() || "#6d9b5e"
        paletteDirty = false
      }

      const t = Math.min(time - (introStart ?? time), introDuration) / 1000
      const lift = pointer ? Math.max(0, 1 - (time - pointer.at) / liftDuration) : 0
      const ring = ripple ? Math.max(0, 1 - (time - ripple.at) / rippleDuration) : 0
      context.clearRect(0, 0, width, height)

      for (const [index, row] of rows.entries()) {
        const left = (width - row.dots * row.spacing) / 2
        context.fillStyle = dotColor
        context.globalAlpha = row.alpha

        for (let column = 0; column < row.dots; column++) {
          const x = left + column * row.spacing
          const worldX = (x / width - 0.5) * 12 * row.depth
          const wave = Math.sin(worldX * 0.9 + row.depth * 1.7 + t) * 0.68
            + Math.cos(worldX * 1.25 - row.depth * 2 - t * 0.67) * 0.32
          let y = row.y + wave * (9 + row.size * 7)

          if (pointer && lift > 0) {
            const dx = (x - pointer.x) / 110
            const dy = (row.y - pointer.y) / 72
            y -= 24 * lift * Math.exp(-(dx * dx + dy * dy))
          }

          if (ripple && ring > 0) {
            const offset = (Math.hypot(x - ripple.x, row.y - ripple.y) - (1 - ring) * 235) / 32
            y -= 17 * ring * Math.exp(-offset * offset)
          }

          const crest = wave < -0.84 && row.size > 1.45 && (column + index) % 5 === 0
          if (crest) context.fillStyle = crestColor
          context.fillRect(x, y, row.size, row.size)
          if (crest) context.fillStyle = dotColor
        }
      }

      canvas.dataset.rendered = "true"
    }

    const shouldContinue = (time: number) => time < (introStart ?? time) + introDuration
      || !!pointer && time < pointer.at + liftDuration
      || !!ripple && time < ripple.at + rippleDuration

    const tick = (time: number) => {
      frameId = 0
      if (!onScreen()) return

      const active = shouldContinue(time)
      if (!lastFrame || time - lastFrame >= frameInterval || !active) {
        paint(time)
        lastFrame = time
      }
      if (active) frameId = requestAnimationFrame(tick)
    }

    const wake = () => {
      if (!onScreen() || frameId) return
      introStart ??= performance.now()
      frameId = requestAnimationFrame(tick)
    }

    const sync = () => {
      if (onScreen()) {
        wake()
        return
      }

      cancelAnimationFrame(frameId)
      frameId = 0
      if (!eligible() && canvas.dataset.rendered) {
        delete canvas.dataset.rendered
        canvas.width = 1
        canvas.height = 1
        width = 0
        height = 0
      }
    }

    const locate = (event: PointerEvent): Point | undefined => {
      if (!onScreen() || event.pointerType === "touch") return
      const bounds = canvas.getBoundingClientRect()
      const x = event.clientX - bounds.left
      const y = event.clientY - bounds.top
      if (x >= 0 && x <= bounds.width && y >= 0 && y <= bounds.height) return { x, y, at: performance.now() }
    }

    const move = (event: PointerEvent) => {
      const position = locate(event)
      if (!position) return
      pointer = position
      wake()
    }

    const press = (event: PointerEvent) => {
      if (event.target instanceof Element && event.target.closest("a, button, input, select, textarea, summary")) return
      const position = locate(event)
      if (!position) return
      ripple = position
      wake()
    }

    const intersection = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting
      sync()
    })
    intersection.observe(canvas)

    const resizeObserver = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(wake)
    resizeObserver?.observe(canvas)

    const themeObserver = new MutationObserver(() => {
      paletteDirty = true
      wake()
    })
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })

    motion.addEventListener("change", sync)
    connection?.addEventListener("change", sync)
    document.addEventListener("visibilitychange", sync)
    region.addEventListener("pointermove", move, { passive: true })
    region.addEventListener("pointerdown", press, { passive: true })

    return () => {
      cancelAnimationFrame(frameId)
      intersection.disconnect()
      resizeObserver?.disconnect()
      themeObserver.disconnect()
      motion.removeEventListener("change", sync)
      connection?.removeEventListener("change", sync)
      document.removeEventListener("visibilitychange", sync)
      region.removeEventListener("pointermove", move)
      region.removeEventListener("pointerdown", press)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className={`home-wave pointer-events-none absolute block ${className}`} />
}
