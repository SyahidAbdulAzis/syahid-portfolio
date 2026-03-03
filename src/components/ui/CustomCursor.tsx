import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const HOVER_SELECTORS = 'a, button, [role="button"], input, textarea, select, label'
const DOT_SIZE = 8
const RING_SIZE = 38
const RING_SIZE_HOVER = 60

function parseRgb(css: string): { r: number; g: number; b: number; a: number } | null {
  // rgba(r, g, b, a) or rgb(r, g, b)
  const m = css.match(/rgba?\(\s*([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\s*\)/)
  if (m) {
    return {
      r: Number(m[1]) / 255,
      g: Number(m[2]) / 255,
      b: Number(m[3]) / 255,
      a: m[4] !== undefined ? Number(m[4]) : 1,
    }
  }
  return null
}

function getThemeUnderPoint(x: number, y: number, cursorRoot: HTMLElement | null): 'dark' | 'light' {
  const elements = document.elementsFromPoint(x, y)
  for (const el of elements) {
    if (el === cursorRoot || cursorRoot?.contains(el)) continue
    let node: HTMLElement | null = el as HTMLElement
    while (node && node !== document.body) {
      const bg = window.getComputedStyle(node).backgroundColor
      const rgb = parseRgb(bg)
      if (rgb && rgb.a >= 0.85) {
        const luminance = 0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b
        return luminance < 0.5 ? 'dark' : 'light'
      }
      node = node.parentElement
    }
    break
  }
  // fallback: check body background
  const bodyBg = parseRgb(window.getComputedStyle(document.body).backgroundColor)
  if (bodyBg && bodyBg.a >= 0.5) {
    const lum = 0.299 * bodyBg.r + 0.587 * bodyBg.g + 0.114 * bodyBg.b
    return lum < 0.5 ? 'dark' : 'light'
  }
  return 'dark'
}

export function CustomCursor() {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const themeRafRef = useRef<number | null>(null)

  // Sembunyikan cursor default
  useEffect(() => {
    document.body.style.cursor = 'none'
    const styleEl = document.createElement('style')
    styleEl.textContent = '*, *::before, *::after { cursor: none !important; }'
    document.head.appendChild(styleEl)
    return () => {
      document.body.style.cursor = ''
      document.head.removeChild(styleEl)
    }
  }, [])

  // Posisi: dot instan, ring lag 0.3s
  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    gsap.set(dot, { xPercent: -50, yPercent: -50 })
    gsap.set(ring, { xPercent: -50, yPercent: -50 })

    const onMove = (e: MouseEvent) => {
      setIsVisible(true)

      // Throttle theme detection via rAF
      if (themeRafRef.current) cancelAnimationFrame(themeRafRef.current)
      themeRafRef.current = requestAnimationFrame(() => {
        setTheme(getThemeUnderPoint(e.clientX, e.clientY, wrapperRef.current))
      })

      gsap.set(dot, { x: e.clientX, y: e.clientY })
      gsap.to(ring, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.3,
        ease: 'power3.out',
        overwrite: true,
      })
    }

    const onLeave = () => setIsVisible(false)
    const onEnter = () => setIsVisible(true)

    window.addEventListener('mousemove', onMove, { passive: true })
    document.body.addEventListener('mouseleave', onLeave)
    document.body.addEventListener('mouseenter', onEnter)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.body.removeEventListener('mouseleave', onLeave)
      document.body.removeEventListener('mouseenter', onEnter)
      if (themeRafRef.current) cancelAnimationFrame(themeRafRef.current)
    }
  }, [])

  // Hover detection
  useEffect(() => {
    const onOver = (e: MouseEvent) => {
      setIsHovering(!!(e.target as HTMLElement)?.closest?.(HOVER_SELECTORS))
    }
    const onOut = (e: MouseEvent) => {
      setIsHovering(!!(e.relatedTarget as HTMLElement)?.closest?.(HOVER_SELECTORS))
    }
    document.body.addEventListener('mouseover', onOver)
    document.body.addEventListener('mouseout', onOut)
    return () => {
      document.body.removeEventListener('mouseover', onOver)
      document.body.removeEventListener('mouseout', onOut)
    }
  }, [])

  // Animasi hover + theme
  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    const dotColor = theme === 'dark' ? '#ffffff' : '#0a0a0a'
    const ringBorderNormal = theme === 'dark' ? 'rgba(255,255,255,0.5)' : 'rgba(10,10,10,0.4)'
    const ringBorderHover = theme === 'dark' ? 'rgba(255,255,255,0.9)' : 'rgba(10,10,10,0.85)'

    if (isHovering) {
      gsap.to(ring, {
        width: RING_SIZE_HOVER,
        height: RING_SIZE_HOVER,
        borderColor: ringBorderHover,
        duration: 0.25,
        ease: 'power2.out',
      })
      gsap.to(dot, {
        scale: 0,
        opacity: 0,
        duration: 0.18,
        ease: 'power2.out',
      })
    } else {
      gsap.to(ring, {
        width: RING_SIZE,
        height: RING_SIZE,
        borderColor: ringBorderNormal,
        duration: 0.25,
        ease: 'power2.out',
      })
      gsap.to(dot, {
        scale: 1,
        opacity: 1,
        backgroundColor: dotColor,
        duration: 0.18,
        ease: 'power2.out',
      })
    }
  }, [isHovering, theme])

  return (
    <div
      ref={wrapperRef}
      className="pointer-events-none fixed left-0 top-0 z-[9999]"
      aria-hidden
      style={{ visibility: isVisible ? 'visible' : 'hidden' }}
    >
      <div
        ref={dotRef}
        className="absolute left-0 top-0 rounded-full"
        style={{
          width: DOT_SIZE,
          height: DOT_SIZE,
          backgroundColor: theme === 'dark' ? '#ffffff' : '#0a0a0a',
        }}
      />
      <div
        ref={ringRef}
        className="absolute left-0 top-0 rounded-full border-[1.5px] bg-transparent"
        style={{
          width: RING_SIZE,
          height: RING_SIZE,
          borderColor: theme === 'dark' ? 'rgba(255,255,255,0.5)' : 'rgba(10,10,10,0.4)',
        }}
      />
    </div>
  )
}
