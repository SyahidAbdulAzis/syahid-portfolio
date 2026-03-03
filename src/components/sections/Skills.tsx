import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import type { SectionProps } from '../../types'
import { SKILLS } from '../../data/skills'

export function Skills(props: SectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const trackRef = useRef<HTMLDivElement | null>(null)
  const cancelledRef = useRef(false)
  const ctxRef = useRef<ReturnType<typeof gsap.context> | undefined>(undefined)
  const resizeObserverRef = useRef<ResizeObserver | null>(null)
  const pinWrapperRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return

    cancelledRef.current = false
    const mq = window.matchMedia('(min-width: 768px)')
    const isDesktop = mq.matches
    if (!isDesktop) return

    const clearTrackTransform = () => {
      if (track && !window.matchMedia('(min-width: 768px)').matches) {
        track.style.transform = ''
        track.style.removeProperty('transform')
      }
    }
    const resizeHandler = () => clearTrackTransform()
    const mqChangeHandler = () => {
      clearTrackTransform()
      if (!mq.matches) ctxRef.current?.revert()
    }
    window.addEventListener('resize', resizeHandler)
    mq.addEventListener('change', mqChangeHandler)

    let setupDone = false
    void import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
      gsap.registerPlugin(ScrollTrigger)

      const runSetup = () => {
        if (cancelledRef.current || setupDone) return
        const pinTarget = pinWrapperRef.current
        if (!pinTarget) return

        const cardCount = SKILLS.length
        const visibleCards = Math.min(cardCount, 3)
        const baseDistance = track.scrollWidth - window.innerWidth
        const minDistance =
          visibleCards > 1
            ? baseDistance + window.innerWidth * 0.25
            : baseDistance
        const scrollDistance = Math.max(baseDistance, minDistance, 0)

        if (scrollDistance <= 0) return

        setupDone = true

        ctxRef.current = gsap.context(() => {
          section.style.height = `${window.innerHeight + scrollDistance}px`
          section.style.overflow = 'hidden'

          try {
            ScrollTrigger.create({
              trigger: pinTarget,
              pin: true,
              start: 'top top',
              end: () => '+=' + scrollDistance,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            })
          } catch {
            // ignore pin errors
          }

          gsap.to(track, {
            x: () => -scrollDistance,
            ease: 'none',
            scrollTrigger: {
              trigger: pinTarget,
              start: 'top top',
              end: () => '+=' + scrollDistance,
              scrub: 1,
            },
          })
        }, section)
      }

      const trySetup = () => {
        if (cancelledRef.current || setupDone) return
        if (track.scrollWidth <= window.innerWidth) return
        runSetup()
      }

      trySetup()
      const ro = new ResizeObserver(() => {
        if (setupDone) {
          ScrollTrigger.refresh()
          return
        }
        trySetup()
      })
      ro.observe(track)
      resizeObserverRef.current = ro
    })

    return () => {
      cancelledRef.current = true
      window.removeEventListener('resize', resizeHandler)
      mq.removeEventListener('change', mqChangeHandler)
      resizeObserverRef.current?.disconnect()
      resizeObserverRef.current = null
      ctxRef.current?.revert()
    }
  }, [])

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative bg-[#0a0a0a] text-[#ffffff]"
      {...props}
    >
      {/* Heading statis — tidak ikut animation, scroll normal */}
      <div className="relative z-10 flex flex-col items-center pt-16 text-center md:pt-24">
        <span className="text-lg font-bold text-[#ffffff] md:text-xl">
          03 — <span className="font-normal text-[#ffffff]/60">Keahlian</span>
        </span>
        <h2
          className="mt-4 font-extrabold tracking-tight text-[#ffffff]"
          style={{ fontSize: 'clamp(5rem, 14vw, 11rem)', lineHeight: 1 }}
        >
          Skills
        </h2>
      </div>

      {/* Pin target: wrapper kartu dipin setelah heading lewat (desktop only) */}
      <div ref={pinWrapperRef} className="overflow-x-hidden md:min-h-screen">
        {/* Track — desktop: horizontal scroll pin; mobile: vertical stack, tengah, no horizontal scroll */}
        <div className="min-h-0 w-full overflow-x-hidden overflow-y-visible md:h-screen md:overflow-hidden">
          <div
            ref={trackRef}
            className="flex h-full min-h-0 w-full max-w-full flex-col items-center gap-6 px-4 py-6 max-md:!translate-x-0 md:w-max md:flex-row md:items-center md:gap-8 md:px-0 md:pl-20 md:pr-0 md:py-0"
          >
            {SKILLS.map((category) => (
            <article
              key={category.id}
              className="relative flex h-auto w-full min-w-0 max-w-full flex-col justify-start overflow-hidden rounded-2xl border border-white/10 bg-[#111111] px-5 pb-8 pt-6 shadow-xl min-h-[320px] md:min-h-[400px] md:h-[68vh] md:w-[80vw] md:min-w-[80vw] md:rounded-[2.5rem] md:px-10 md:pb-10 md:pt-10"
            >
              {/* Pojok kanan atas: label kategori */}
              <div className="flex justify-end">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#ffffff]/50">
                  {category.category}
                </p>
              </div>

              {/* Grid icon skill */}
              <div className="mt-6 grid grid-cols-3 items-center justify-items-center gap-x-8 gap-y-6 md:grid-cols-4 md:gap-x-10 md:gap-y-8">
                {category.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="group flex flex-col items-center justify-center gap-2"
                    title={skill.name}
                  >
                    {skill.icon ? (
                      <img
                        src={`/icons/${skill.icon}`}
                        alt={skill.name}
                        className="h-12 w-12 object-contain md:h-14 md:w-14"
                      />
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/8 text-sm font-bold text-[#ffffff] md:h-14 md:w-14">
                        {skill.name.slice(0, 2)}
                      </div>
                    )}
                    <span className="text-center text-xs font-medium text-[#ffffff]/60 transition-colors group-hover:text-[#ffffff] md:text-sm">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>

              {/* Pojok kanan bawah: nomor samar */}
              <div className="pointer-events-none absolute bottom-6 right-8 select-none">
                <span
                  className="font-bold text-[#ffffff]/[0.06]"
                  style={{ fontSize: 'clamp(5rem, 10vw, 8rem)', lineHeight: 1 }}
                >
                  {category.number}
                </span>
              </div>
            </article>
          ))}
          </div>
        </div>
      </div>
    </section>
  )
}

