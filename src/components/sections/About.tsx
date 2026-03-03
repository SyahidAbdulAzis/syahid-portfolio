import { Component, useRef, useEffect, useState, type ReactNode } from 'react'
import gsap from 'gsap'
import { RoughNotation } from 'react-rough-notation'
import { ArrowRight } from 'lucide-react'
import type { SectionProps } from '../../types'

const CTA_LINK = 'https://www.linkedin.com/in/syahid-abdul-azis-a6a361266/'
const MEMOJI_HAND_SRC = '/memoji-hand.png'
const MEMOJI_HEAD_SRC = '/memoji-head.png'

/**
 * Memoji: hand (kiri) + head (kanan).
 * Head: animasi 3D nengok dari kanan ke depan (rotateY).
 * Hand: animasi melambaikan tangan (rotate).
 */
function MemojiAvatar() {
  const containerRef = useRef<HTMLDivElement>(null)
  const handRef = useRef<HTMLImageElement>(null)
  const headWrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const hand = handRef.current
    const headWrap = headWrapRef.current
    if (!container || !hand || !headWrap) return

    let revert: (() => void) | undefined
    void import('gsap/ScrollTrigger').then(({ ScrollTrigger: ST }) => {
      gsap.registerPlugin(ST)
      const ctx = gsap.context(() => {
        gsap.set(headWrap, {
          rotateY: 30,
          rotateX: 5,
          transformPerspective: 650,
        })
        gsap.set(hand, { rotation: -18, transformOrigin: '50% 85%' })

        const headTimeline = gsap.timeline({ paused: true })
        headTimeline.to(headWrap, {
          rotateY: 0,
          rotateX: 0,
          duration: 0.9,
          ease: 'power2.inOut',
        }, 0)
        headTimeline.to(headWrap, {
          rotateY: -6,
          duration: 0.1,
          ease: 'power2.out',
        }, 0.9)
        headTimeline.to(headWrap, {
          rotateY: 0,
          duration: 0.2,
          ease: 'back.out(1.6)',
        }, 1)

        const handTween = gsap.to(hand, {
          rotation: 18,
          duration: 0.35,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          transformOrigin: '50% 85%',
          paused: true,
        })

        ST.create({
          trigger: container,
          start: 'top 85%',
          onEnter: () => {
            headTimeline.restart()
            handTween.restart()
          },
        })
      }, container)
      revert = () => ctx.revert()
    })
    return () => revert?.()
  }, [])

  return (
    <div
      ref={containerRef}
      className="flex items-center gap-1 md:gap-2"
      style={{ perspective: '600px' }}
      aria-label="Avatar"
    >
      <img
        ref={handRef}
        src={MEMOJI_HAND_SRC}
        alt=""
        className="h-14 w-14 shrink-0 object-contain md:h-20 md:w-20"
        draggable={false}
      />
      <div
        ref={headWrapRef}
        className="shrink-0 -ml-6 md:-ml-8"
        style={{ transformStyle: 'preserve-3d', perspective: '650px', willChange: 'transform' }}
      >
        <img
          src={MEMOJI_HEAD_SRC}
          alt=""
          className="h-16 w-16 object-contain md:h-24 md:w-24"
          draggable={false}
          style={{ display: 'block' }}
        />
      </div>
    </div>
  )
}

class AboutErrorBoundary extends Component<
  { children: ReactNode; fallback?: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false }
  static getDerivedStateFromError = () => ({ hasError: true })
  componentDidCatch() {}
  render() {
    if (this.state.hasError) {
      return (
        <section id="about" className="min-h-screen bg-[#ffffff] py-24 text-[#0a0a0a]">
          <div className="mx-auto max-w-5xl px-6 md:pl-16 md:pr-8">
            <h2 className="text-2xl font-bold text-[#0a0a0a]">About</h2>
            <p className="mt-4 text-[#0a0a0a]/60">Konten section sementara tidak dapat dimuat.</p>
          </div>
        </section>
      )
    }
    return this.props.children
  }
}

const SECTION_LABEL = '01'
const SECTION_SUBLABEL = 'Tentang saya'

const BIO_PARAGRAPHS = [
  'Saya developer yang fokus membangun pengalaman web yang imersif, performant, dan berkesan. Setiap proyek didesain agar pengunjung merasakan kualitas dari detik pertama mereka membuka situs—tanpa lag, tanpa clutter, hanya pengalaman yang mengalir.',
  'Latar belakang saya di full-stack development memungkinkan saya tidak hanya mempercantik tampilan, tapi juga memastikan fondasi kode yang rapi, aman, dan mudah dikembangkan. Saya percaya bahwa performa dan aksesibilitas bukan sekadar checklist, melainkan bagian dari etos pengembangan yang baik.',
  'Dari landing page hingga aplikasi web yang kompleks, saya berkomitmen untuk menyampaikan pesan brand Anda lewat kombinasi desain yang jernih dan teknologi yang tepat. Jika Anda punya ide atau proyek yang ingin diwujudkan, saya siap membantu mewujudkannya.',
] as const

const KEY_VALUES_LINES = ['Tepat Waktu', 'Perhatian pada Detail', 'Komunikasi Jelas'] as const

/** Core skills — file dari public/icons/ */
const CORE_SKILL_ICONS = [
  { name: 'React',          src: '/icons/react.png' },
  { name: 'TypeScript',     src: '/icons/typescript.svg' },
  { name: 'GSAP',           src: '/icons/gsap.png' },
  { name: 'Tailwind CSS',   src: '/icons/tailwindcss.png' },
  { name: 'Framer Motion',  src: '/icons/framer-motion.png' },
] as const

function AboutInner(props: SectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRowRef = useRef<HTMLDivElement>(null)
  const timelineLineRef = useRef<HTMLDivElement>(null)
  const bioLabelRef = useRef<HTMLDivElement>(null)
  const skillsLabelRef = useRef<HTMLDivElement>(null)
  const valuesLabelRef = useRef<HTMLDivElement>(null)
  const bioBlockRef = useRef<HTMLDivElement>(null)
  const coreSkillsBlockRef = useRef<HTMLDivElement>(null)
  const keyValuesBlockRef = useRef<HTMLDivElement>(null)
  const keyValueRefs = useRef<(HTMLDivElement | null)[]>([])
  const [highlightSyahid, setHighlightSyahid] = useState(false)
  const highlightTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const el = headingRowRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHighlightSyahid(true)
          if (highlightTimeoutRef.current) clearTimeout(highlightTimeoutRef.current)
          highlightTimeoutRef.current = setTimeout(() => {
            setHighlightSyahid(false)
            highlightTimeoutRef.current = null
          }, 30_000)
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      if (highlightTimeoutRef.current) clearTimeout(highlightTimeoutRef.current)
    }
  }, [])

  // Animasi scroll: garis timeline + Bio, Skills, Values (label, block, key values) dengan GSAP ScrollTrigger
  useEffect(() => {
    let revert: (() => void) | undefined
    let rafId: number | undefined
    const section = sectionRef.current
    if (!section) return

    void import('gsap/ScrollTrigger').then(({ ScrollTrigger: ST }) => {
      gsap.registerPlugin(ST)
      rafId = requestAnimationFrame(() => {
        const lineEl = timelineLineRef.current
        const bioLabel = bioLabelRef.current
        const skillsLabel = skillsLabelRef.current
        const valuesLabel = valuesLabelRef.current
        const bioBlock = bioBlockRef.current
        const coreBlock = coreSkillsBlockRef.current
        const keyValuesBlock = keyValuesBlockRef.current
        if (!lineEl || !bioBlock || !coreBlock || !keyValuesBlock) return

        const ctx = gsap.context(() => {
          // State awal: semua opacity 0 (hanya coreSkillsBlockRef untuk block skills, bukan parent lain)
          gsap.set(lineEl, { scaleY: 0, transformOrigin: 'top center' })
          if (bioLabel) gsap.set(bioLabel, { opacity: 0, y: 12 })
          gsap.set(bioBlock, { opacity: 0 })
          if (skillsLabel) gsap.set(skillsLabel, { opacity: 0, y: 12 })
          gsap.set(coreBlock, { opacity: 0 })
          if (valuesLabel) gsap.set(valuesLabel, { opacity: 0, y: 12 })
          gsap.set(keyValuesBlock, { opacity: 0 })
          keyValueRefs.current.forEach((el) => {
            if (el) gsap.set(el, { opacity: 0, y: 8 })
          })

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 2,
              invalidateOnRefresh: true,
            },
          })
          tl.to(lineEl, { scaleY: 1, ease: 'power1.inOut', duration: 1.2 }, 0)
          if (bioLabel) tl.to(bioLabel, { opacity: 1, y: 0, ease: 'power1.inOut', duration: 0.38 }, 0.05)
          tl.to(bioBlock, { opacity: 1, ease: 'power1.inOut', duration: 0.38 }, 0.12)
          if (skillsLabel) tl.to(skillsLabel, { opacity: 1, y: 0, ease: 'power1.inOut', duration: 0.38 }, 0.35)
          tl.to(coreBlock, { opacity: 1, ease: 'power1.inOut', duration: 0.38 }, 0.42)
          if (valuesLabel) tl.to(valuesLabel, { opacity: 1, y: 0, ease: 'power1.inOut', duration: 0.38 }, 0.62)
          tl.to(keyValuesBlock, { opacity: 1, ease: 'power1.inOut', duration: 0.38 }, 0.69)
          keyValueRefs.current.forEach((lineItem, i) => {
            if (lineItem) {
              tl.to(lineItem, { opacity: 1, y: 0, ease: 'power1.inOut', duration: 0.28 }, 0.69 + i * 0.06)
            }
          })
        }, section)
        revert = () => ctx.revert()
      })
    })

    return () => {
      if (rafId != null) cancelAnimationFrame(rafId)
      revert?.()
    }
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative min-h-[200vh] bg-[#ffffff] py-16 pb-32 text-[#0a0a0a] md:py-24 md:pb-48"
      {...props}
    >
      <div className="mx-auto max-w-5xl px-6 md:pl-16 md:pr-8">
        {/* Header Section — label + judul & avatar (jarak rapat) */}
        <div className="mb-6">
          <span className="text-lg font-bold text-[#0a0a0a] md:text-xl">
            {SECTION_LABEL} — <span className="font-normal text-[#0a0a0a]/60">{SECTION_SUBLABEL}</span>
          </span>

          <div
            ref={headingRowRef}
            className="mt-4 flex flex-row flex-wrap items-center gap-4 md:mt-5 md:gap-5"
          >
            <h1 className="text-4xl font-extrabold tracking-tight text-[#0a0a0a] md:text-5xl lg:text-7xl">
              Saya{' '}
              <span
                onMouseEnter={() => setHighlightSyahid(true)}
                onMouseLeave={() => {}}
                className="inline-block cursor-default"
              >
                <RoughNotation type="highlight" show={highlightSyahid} color="#00ff87">
                  <span>Syahid</span>
                </RoughNotation>
              </span>
              ,
            </h1>
            <MemojiAvatar />
          </div>
        </div>

        {/* Content Section — timeline (garis tebal tumpul) + grid, garis hingga sejajar tombol */}
        <div className="mt-10 flex gap-2 md:ml-8 md:mt-14 md:gap-3">
          <div className="relative w-4 shrink-0 self-stretch md:w-6">
            <div
              ref={timelineLineRef}
              className="absolute left-0 top-0 h-full w-[5px] rounded-full bg-[#00ff87]"
              aria-hidden
            />
          </div>
          <div className="flex min-w-0 flex-1 flex-col md:max-w-2xl">
            <div className="grid grid-cols-1 gap-y-24 md:grid-cols-[2rem_1fr] md:gap-y-32">
              <div ref={bioLabelRef} className="flex items-start pt-0.5">
                <span className="text-[10px] font-medium uppercase tracking-widest text-[#0a0a0a]/40">
                  Bio
                </span>
              </div>
            <div ref={bioBlockRef} className="-mt-0.5 space-y-6 pl-14 text-lg leading-relaxed md:-mt-1 md:pl-20">
              <h2 className="text-2xl font-bold text-[#0a0a0a]">
                Developer yang membangun pengalaman web imersif dan berkesan.
              </h2>
              <div className="space-y-6 text-justify text-[#0a0a0a]/90">
                {BIO_PARAGRAPHS.map((paragraph, pIndex) => (
                  <p key={pIndex}>{paragraph}</p>
                ))}
              </div>
            </div>

<div ref={skillsLabelRef} className="flex items-start pt-0.5">
                <span className="text-[10px] font-medium uppercase tracking-widest text-[#0a0a0a]/40">
                  Skills
                </span>
              </div>
            <div ref={coreSkillsBlockRef} className="-mt-0.5 pl-14 md:-mt-1 md:pl-20">
              <div className="flex flex-wrap items-center gap-5 md:gap-7" aria-label="Tech stack">
                {CORE_SKILL_ICONS.map(({ name, src }) => (
                  <div
                    key={name}
                    className="flex flex-col items-center gap-2"
                    title={name}
                  >
                    <img
                      src={src}
                      alt={name}
                      className="h-10 w-10 object-contain md:h-12 md:w-12"
                      draggable={false}
                    />
                    <span className="text-[10px] font-medium uppercase tracking-wider text-[#0a0a0a]/50">
                      {name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

<div ref={valuesLabelRef} className="flex items-start pt-0.5">
                <span className="text-[10px] font-medium uppercase tracking-widest text-[#0a0a0a]/40">
                  Values
                </span>
              </div>
            <div ref={keyValuesBlockRef} className="-mt-0.5 space-y-2 pl-14 text-lg leading-relaxed md:-mt-1 md:pl-20">
              {KEY_VALUES_LINES.map((label, i) => (
                <div
                  key={label}
                  ref={(el) => {
                    keyValueRefs.current[i] = el
                  }}
                  className="font-semibold text-[#0a0a0a]"
                >
                  {label}
                </div>
              ))}
            </div>
            </div>

            {/* CTA — jarak dengan Values, hover: hijau kiri→kanan, teks tetap terbaca */}
            <div className="mt-14 md:mt-20 ml-8 md:ml-12">
              <a
                href={CTA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center overflow-hidden rounded-full border-2 border-[#0a0a0a]/20 bg-transparent px-8 py-4 font-semibold text-[#0a0a0a] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-0.5 hover:border-[#0a0a0a]/40 hover:shadow-md"
              >
                {/* Overlay hijau: masuk kiri→kanan (hover), keluar geser kanan (leave) */}
                <span
                  className="absolute inset-0 z-0 origin-right scale-x-0 bg-[#00ff87] transition-transform duration-300 ease-out group-hover:origin-left group-hover:scale-x-100"
                  aria-hidden
                />
                <span className="relative z-10 flex items-center gap-3">
                  <span>
                    Kenali saya lebih jauh!
                  </span>
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#0a0a0a]/20 bg-[#ffffff] transition-colors duration-200 group-hover:border-[#0a0a0a] group-hover:bg-[#ffffff]"
                    aria-hidden
                  >
                    <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function About(props: SectionProps) {
  return (
    <AboutErrorBoundary>
      <AboutInner {...props} />
    </AboutErrorBoundary>
  )
}
