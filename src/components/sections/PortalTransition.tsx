import { useEffect, useRef } from 'react'
import type { SectionProps } from '../../types'

function clamp(value: number, min: number, max: number): number {
  if (value < min) return min
  if (value > max) return max
  return value
}

export function PortalTransition(props: SectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const curtainRef = useRef<HTMLDivElement | null>(null)
  const textRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const section = sectionRef.current
    const curtain = curtainRef.current
    const text = textRef.current

    if (!section || !curtain || !text) return

    const handleScroll = () => {
      const scrollY = window.scrollY
      const sectionTop = section.offsetTop
      const total = section.offsetHeight - window.innerHeight

      if (total <= 0) {
        curtain.style.transform = 'translateY(-100%)'
        text.style.opacity = '0'
        return
      }

      const rawProgress = (scrollY - sectionTop) / total
      const progress = clamp(rawProgress, 0, 1)

      let curtainTranslate = -100
      if (progress <= 0) {
        curtainTranslate = -100
      } else if (progress < 0.4) {
        const t = progress / 0.4
        curtainTranslate = -100 + t * 100
      } else if (progress < 0.5) {
        curtainTranslate = 0
      } else {
        const t = (progress - 0.5) / 0.5
        curtainTranslate = 0 - t * 100
      }

      curtain.style.transform = `translateY(${curtainTranslate}%)`

      let textOpacity = 0
      if (progress >= 0.35 && progress < 0.45) {
        const t = (progress - 0.35) / (0.45 - 0.35)
        textOpacity = t
      } else if (progress >= 0.45 && progress < 0.5) {
        textOpacity = 1
      } else if (progress >= 0.5 && progress < 0.6) {
        const t = (progress - 0.5) / (0.6 - 0.5)
        textOpacity = 1 - t
      } else {
        textOpacity = 0
      }

      text.style.opacity = String(textOpacity)
      text.style.transform = `translateY(${(1 - textOpacity) * 10}px)`
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="portal-transition"
      className="relative w-full"
      style={{ height: '200vh', backgroundColor: '#ffffff' }}
      {...props}
    >
      <div
        ref={curtainRef}
        className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none"
        style={{
          backgroundColor: '#0a0a0a',
          transform: 'translateY(-100%)',
          willChange: 'transform',
        }}
      >
        <div
          ref={textRef}
          className="pointer-events-none select-none text-center font-bold tracking-tight text-[var(--color-white)]"
          style={{
            opacity: 0,
            transform: 'translateY(10px)',
            fontSize: 'clamp(2.25rem, 6vw, 3.75rem)',
            letterSpacing: '0.2em',
          }}
        >
          TRANSISI DULU YA
        </div>
      </div>
    </section>
  )
}

