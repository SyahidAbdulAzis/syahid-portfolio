import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import type { SectionProps } from '../../types'

export function LightExplosion(props: SectionProps) {
  const stageRef        = useRef<HTMLDivElement | null>(null)
  const leftCurtainRef  = useRef<HTMLDivElement | null>(null)
  const rightCurtainRef = useRef<HTMLDivElement | null>(null)
  const labelRef        = useRef<HTMLDivElement | null>(null)
  const ctxRef          = useRef<ReturnType<typeof gsap.context> | null>(null)

  useEffect(() => {
    const stage        = stageRef.current
    const leftCurtain  = leftCurtainRef.current
    const rightCurtain = rightCurtainRef.current
    const label        = labelRef.current

    if (!stage || !leftCurtain || !rightCurtain || !label) return

    void import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
      gsap.registerPlugin(ScrollTrigger)

      ctxRef.current = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger      : stage,
            pin          : true,
            start        : 'top top',
            end          : '+=220vh',
            scrub        : 1.5,
            anticipatePin: 1,
          },
        })

        // 0.00 → 0.30 : label fades in
        tl.fromTo(
          label,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, ease: 'power2.out', duration: 0.30 },
          0,
        )

        // 0.28 → 0.42 : label fade out sebelum tirai terbuka
        tl.to(label, { opacity: 0, y: -10, ease: 'power2.in', duration: 0.14 }, 0.28)

        // 0.40 → 1.00 : tirai kiri ke kiri, kanan ke kanan
        tl.to(
          leftCurtain,
          { xPercent: -100, ease: 'power3.inOut', duration: 0.60 },
          0.40,
        )
        tl.to(
          rightCurtain,
          { xPercent: 100, ease: 'power3.inOut', duration: 0.60 },
          0.40,
        )
      }, stage)
    })

    return () => {
      ctxRef.current?.revert()
      ctxRef.current = null
    }
  }, [])

  return (
    <section
      id="light-explosion"
      className="relative"
      {...props}
    >
      <div
        ref={stageRef}
        className="relative h-screen w-full overflow-hidden"
      >
        {/* Putih di balik tirai */}
        <div className="absolute inset-0 bg-[#ffffff]" />

        {/* Tirai kiri — 2px lebih lebar agar overlap di tengah, tidak ada gap */}
        <div
          ref={leftCurtainRef}
          className="absolute left-0 top-0 h-full bg-[#0a0a0a]"
          style={{ width: 'calc(50% + 2px)' }}
        />

        {/* Tirai kanan — 2px lebih lebar agar overlap di tengah, tidak ada gap */}
        <div
          ref={rightCurtainRef}
          className="absolute right-0 top-0 h-full bg-[#0a0a0a]"
          style={{ width: 'calc(50% + 2px)' }}
        />

        {/* Tulisan di tengah layar */}
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 text-center"
          style={{ zIndex: 25 }}
        >
          <div
            ref={labelRef}
            className="select-none font-extrabold uppercase text-[#ffffff]"
            style={{
              opacity      : 0,
              fontSize     : 'clamp(2.5rem, 8vw, 7rem)',
              letterSpacing: '0.15em',
              lineHeight   : 1,
            }}
          >
            TRANSISI LAGI HEHE..
          </div>
        </div>
      </div>
    </section>
  )
}
