import { useRef, useEffect, useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { Download, Menu, X } from 'lucide-react'
import type { SectionProps } from '../../types'
import { useNavTransition } from '../../context/navTransition.context'

type PreloaderPhase = 'loading' | 'transitioning' | 'done'

const PRELOADER_FULL_TEXT = 'Syahid Abdul Azis'
const PRELOADER_SHORT_TEXT = 'SAA'
const PRELOADER_DURATION_MS = 2500
const CIRCLE_R = 100
const CIRCLE_CIRCUMFERENCE = 2 * Math.PI * CIRCLE_R

function shuffle<T>(arr: T[]): T[] {
  const out = [...arr]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

const NAV_LINKS = [
  { label: 'About Me', href: '#about' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
] as const

const HEADING_TEXT =
  'Situs Web Generasi Berikutnya. Imersif dan Cepat. Saya membangun pengalaman digital yang terasa mahal, memuat dengan instan, dan mengubah pengunjung menjadi klien setia.'

const JOB_TITLE = 'Full-Stack Web Developer'

/** Foto di public/photos/ — nama file saat ini: portrait-1.jpg.jpeg, dll. */
const HERO_PHOTOS = [
  '/photos/portrait-1.jpg.jpeg',
  '/photos/portrait-2.jpg.jpeg',
  '/photos/portrait-3.jpg.jpeg',
] as const

export function Hero(props: SectionProps) {
  const { navigateTo } = useNavTransition()
  const overlayRef = useRef<HTMLDivElement>(null)
  const navbarRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const circleRef = useRef<SVGCircleElement>(null)
  const rafRef = useRef<number | null>(null)
  const startTimeRef = useRef<number | null>(null)

  const [photosVisible, setPhotosVisible] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isNavHovered, setIsNavHovered] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [jobTitleDisplay, setJobTitleDisplay] = useState('')
  const [preloaderPhase, setPreloaderPhase] = useState<PreloaderPhase>('loading')
  const [preloaderText, setPreloaderText] = useState(PRELOADER_SHORT_TEXT)
  const [transitionBoxesExiting, setTransitionBoxesExiting] = useState(false)
  const [preloaderWhiteHidden, setPreloaderWhiteHidden] = useState(false)

  const words = HEADING_TEXT.split(' ')
  const boxOrder = useMemo(() => shuffle(Array.from({ length: 10 }, (_, i) => i)), [])

  // Full-Stack Web Developer: mulai ketik setelah hero tampil (preloader selesai + GSAP reveal)
  useEffect(() => {
    if (preloaderPhase !== 'done') return

    const startDelay = 900
    let intervalId: ReturnType<typeof setInterval> | null = null
    const timer = setTimeout(() => {
      let i = 0
      intervalId = setInterval(() => {
        if (i <= JOB_TITLE.length) {
          setJobTitleDisplay(JOB_TITLE.slice(0, i))
          i++
        } else if (intervalId) {
          clearInterval(intervalId)
        }
      }, 70)
    }, startDelay)
    return () => {
      clearTimeout(timer)
      if (intervalId) clearInterval(intervalId)
    }
  }, [preloaderPhase])

  // Preloader: progress circle 0→100 over ~2.5s, text SAA → Syahid Abdul Azis
  useEffect(() => {
    if (preloaderPhase !== 'loading') return

    startTimeRef.current = performance.now()

    const update = (now: number) => {
      const start = startTimeRef.current ?? now
      const elapsed = now - start
      const progress = Math.min(100, (elapsed / PRELOADER_DURATION_MS) * 100)

      if (progress < 20) {
        setPreloaderText(PRELOADER_SHORT_TEXT)
      } else if (progress >= 100) {
        setPreloaderText(PRELOADER_FULL_TEXT)
      } else {
        const ratio = (progress - 20) / 80
        const charCount = Math.floor(ratio * PRELOADER_FULL_TEXT.length)
        setPreloaderText(
          PRELOADER_FULL_TEXT.substring(0, Math.max(PRELOADER_SHORT_TEXT.length, charCount))
        )
      }

      const circle = circleRef.current
      if (circle) {
        const offset = CIRCLE_CIRCUMFERENCE - (progress / 100) * CIRCLE_CIRCUMFERENCE
        circle.style.strokeDashoffset = String(offset)
      }

      if (progress < 100) {
        rafRef.current = requestAnimationFrame(update)
      } else {
        rafRef.current = null
        setTimeout(() => setPreloaderPhase('transitioning'), 400)
      }
    }

    rafRef.current = requestAnimationFrame(update)
    return () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current)
    }
  }, [preloaderPhase])

  // Transitioning: after boxes cover screen hide preloader, then boxes exit, then phase 'done'
  useEffect(() => {
    if (preloaderPhase !== 'transitioning') return

    const hidePreloaderAndExit = setTimeout(() => {
      setPreloaderWhiteHidden(true)
      setTransitionBoxesExiting(true)
    }, 1800)

    const toDone = setTimeout(() => {
      setPreloaderPhase('done')
    }, 3800)

    return () => {
      clearTimeout(hidePreloaderAndExit)
      clearTimeout(toDone)
    }
  }, [preloaderPhase])

  useEffect(() => {
    if (preloaderPhase !== 'done') return

    const ctx = gsap.context(() => {
      const overlay = overlayRef.current
      const navbar = navbarRef.current
      const headingEl = headingRef.current

      if (!overlay || !navbar || !headingEl) return

      const wordSpans = headingEl.querySelectorAll('.hero-word')
      gsap.set(navbar, { y: '-100%' })
      gsap.set(wordSpans, { opacity: 0, y: 24 })

      let contentRevealed = false
      const revealContent = () => {
        if (contentRevealed) return
        contentRevealed = true
        gsap.to(navbar, { y: 0, duration: 0.5, ease: 'power2.out' })
        gsap.to(wordSpans, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.03,
          ease: 'power2.out',
        })
      }

      const overlayTl = gsap.timeline({
        onComplete: () => {
          gsap.set(overlay, { clearProps: 'all' })
          if (overlayRef.current) {
            overlayRef.current.style.pointerEvents = 'none'
            overlayRef.current.style.visibility = 'hidden'
          }
          revealContent()
        },
      })
      overlayTl.to(overlay, {
        y: '-100%',
        duration: 0.8,
        ease: 'power3.inOut',
      })
    })

    return () => ctx.revert()
  }, [preloaderPhase])

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false)
    const id = href.replace('#', '')
    setActiveSection(id)
    navigateTo(href)
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden bg-[var(--color-bg-dark)]"
      {...props}
    >
      {/* Preloader — fullscreen putih, lingkaran progress, teks SAA → Syahid Abdul Azis */}
      <AnimatePresence>
        {(preloaderPhase === 'loading' || (preloaderPhase === 'transitioning' && !preloaderWhiteHidden)) && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#f8f8f8]"
            aria-hidden
          >
            <div className="relative flex h-[240px] w-[240px] items-center justify-center">
              <svg
                className="absolute -rotate-90"
                width={240}
                height={240}
                aria-hidden
              >
                <circle
                  cx={120}
                  cy={120}
                  r={CIRCLE_R}
                  fill="transparent"
                  stroke="rgba(0,0,0,0.03)"
                  strokeWidth={1}
                />
                <circle
                  ref={circleRef}
                  cx={120}
                  cy={120}
                  r={CIRCLE_R}
                  fill="transparent"
                  stroke="#000000"
                  strokeWidth={1.2}
                  strokeLinecap="round"
                  strokeDasharray={CIRCLE_CIRCUMFERENCE}
                  strokeDashoffset={CIRCLE_CIRCUMFERENCE}
                />
              </svg>
              <span
                className="text-[10px] font-bold uppercase tracking-[0.4em] text-black opacity-80"
                style={{ pointerEvents: 'none' }}
              >
                {preloaderText}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Transisi kotak — 10 kotak vertikal random order, dari bawah ke atas lalu exit ke atas */}
      <AnimatePresence>
        {preloaderPhase === 'transitioning' && (
          <div
            className="pointer-events-none fixed inset-0 z-[210] grid grid-cols-10"
            aria-hidden
          >
            {Array.from({ length: 10 }).map((_, i) => {
              const orderIndex = boxOrder.indexOf(i)
              const delayIn = orderIndex * 0.075
              const delayOut = orderIndex * 0.06
              return (
                <motion.div
                  key={i}
                  className="h-full w-full border-r border-white/5 last:border-r-0"
                  initial={{ scaleY: 0 }}
                  animate={{
                    scaleY: transitionBoxesExiting ? 0 : 1,
                    transition: {
                      duration: transitionBoxesExiting ? 0.9 : 1.1,
                      ease: [0.85, 0, 0.15, 1],
                      delay: transitionBoxesExiting ? delayOut + 0.4 : delayIn,
                    },
                  }}
                  style={{
                    backgroundColor: 'var(--color-bg-dark)',
                    transformOrigin: transitionBoxesExiting ? 'top' : 'bottom',
                  }}
                />
              )
            })}
          </div>
        )}
      </AnimatePresence>

      {/* Overlay — ScrollTrigger: slide down then up setiap Hero masuk viewport (jalan saat phase 'done') */}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-[100] bg-[var(--color-bg-dark)]"
        aria-hidden
      />

      {/* Navbar — fixed, motion.nav + layout spring; desktop hover expand, mobile dark */}
      <motion.nav
        ref={navbarRef}
        layout
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        data-hovered={isNavHovered}
        onMouseEnter={() => {
          if (typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches) {
            setIsNavHovered(true)
          }
        }}
        onMouseLeave={() => setIsNavHovered(false)}
        onClick={(e) => {
          const el = e.target as HTMLElement
          const isLinkOrButton = el.closest('a') ?? el.closest('button')
          if (!isLinkOrButton) {
            e.preventDefault()
          }
        }}
        className={`group fixed left-0 top-0 z-[110] flex w-fit max-w-[90vw] items-center gap-2 overflow-hidden rounded-r-xl border border-y border-r border-white/15 bg-[var(--color-bg-dark)] px-3 py-2.5 text-white transition-[background-color,border-color] duration-300 sm:gap-3 sm:px-4 sm:py-3.5 md:left-0 md:group-data-[hovered=true]:border-white md:group-data-[hovered=true]:bg-white md:group-data-[hovered=true]:text-black ${mobileMenuOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.23, 1, 0.32, 1)' }}
      >
        <button
          type="button"
          onClick={() => handleNavClick('#hero')}
          className="nav-ease relative inline-flex h-5 w-10 shrink-0 items-center overflow-hidden font-bold tracking-tight transition-[width] duration-300 sm:h-6 sm:w-12 md:w-10 md:group-data-[hovered=true]:w-48 md:pointer-events-auto"
          style={{ transitionTimingFunction: 'cubic-bezier(0.23, 1, 0.32, 1)', background: 'none', border: 'none', padding: 0, cursor: 'none' }}
        >
          <span
            className="absolute left-0 top-0 whitespace-nowrap transition-opacity duration-300 md:group-data-[hovered=true]:opacity-0"
            style={{ transitionTimingFunction: 'cubic-bezier(0.23, 1, 0.32, 1)' }}
          >
            SAA
          </span>
          <span
            className="absolute left-0 top-0 whitespace-nowrap opacity-0 transition-opacity duration-300 md:group-data-[hovered=true]:opacity-100"
            style={{ transitionTimingFunction: 'cubic-bezier(0.23, 1, 0.32, 1)' }}
          >
            Syahid Abdul Azis
          </span>
        </button>

        {/* Desktop: link area melebar menyesuaikan isi; hanya area link/nama yang bisa diklik */}
        <motion.div
          className="hidden overflow-hidden md:flex md:items-center md:gap-4 md:pointer-events-none"
          initial={false}
          animate={{ width: isNavHovered ? 480 : 0 }}
          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="flex shrink-0 items-center gap-4 pl-2 pointer-events-auto">
            {NAV_LINKS.map(({ label, href }) => (
              <button
                key={href}
                type="button"
                onClick={() => handleNavClick(href)}
                className={`whitespace-nowrap text-sm transition-colors duration-300 hover:text-[var(--color-accent)] focus:outline-none focus:ring-0 focus-visible:outline-none ${
                  activeSection === href.replace('#', '')
                    ? 'text-[var(--color-accent)]'
                    : 'text-white'
                }`}
                style={{
                  transitionTimingFunction: 'cubic-bezier(0.23, 1, 0.32, 1)',
                  WebkitTapHighlightColor: 'transparent',
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Hamburger — fade out 150ms, no delay; desktop hilang saat hover; hanya nama & link yang navigasi */}
        <button
          type="button"
          aria-label="Toggle menu"
          className="ml-auto shrink-0 p-1.5 opacity-100 transition-opacity duration-150 delay-0 outline-none ring-0 focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0 active:outline-none active:ring-0 sm:p-2 md:pointer-events-none md:group-data-[hovered=true]:opacity-0"
          style={{ WebkitTapHighlightColor: 'transparent' }}
          onClick={() => setMobileMenuOpen((o) => !o)}
        >
          <Menu className="h-5 w-5 text-white transition-colors duration-150 delay-0 md:group-data-[hovered=true]:text-black" />
        </button>
      </motion.nav>

      {/* Mobile fullscreen menu — slide dari atas, bg #f3f4f6, link hover geser + #00ff87 + underline */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-between bg-[#f3f4f6] px-6 py-14 text-black md:hidden"
          >
            <div className="text-sm font-bold tracking-[0.3em]">
              Syahid Abdul Azis
            </div>
            <div className="flex flex-col items-center gap-6">
              {NAV_LINKS.map(({ label, href }, i) => (
                <motion.button
                  key={href}
                  type="button"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={(e) => {
                    e.stopPropagation()
                    handleNavClick(href)
                  }}
                  className="text-xl font-medium text-black transition-colors duration-300 hover:text-[#00ff87] md:text-2xl"
                  style={{ transitionTimingFunction: 'cubic-bezier(0.23, 1, 0.32, 1)' }}
                >
                  {label}
                </motion.button>
              ))}
            </div>
            <div className="flex flex-col items-center gap-4">
              <button
                type="button"
                aria-label="Tutup menu"
                onClick={(e) => {
                  e.stopPropagation()
                  setMobileMenuOpen(false)
                }}
                className="p-2 text-black transition-colors duration-300 hover:text-[#00ff87]"
                style={{ transitionTimingFunction: 'cubic-bezier(0.23, 1, 0.32, 1)' }}
              >
                <X className="h-6 w-6" />
              </button>
              <span className="text-[10px] uppercase tracking-widest opacity-50">
                Close Menu
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 12-column vertical grid background + animasi hujan */}
      <div className="absolute inset-0 grid grid-cols-12" aria-hidden>
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="relative border-r border-[var(--color-white)]/[0.03] last:border-r-0"
          >
            <span
              className="hero-rain-drop"
              style={{
                animationDuration: `${2.8 + (i % 5) * 0.4}s`,
                animationDelay: `${(i * 0.7) % 3}s`,
              }}
            />
            {(i % 3 !== 1) && (
              <span
                className="hero-rain-drop"
                style={{
                  animationDuration: `${3.2 + (i % 4) * 0.5}s`,
                  animationDelay: `${(i * 0.3 + 1.5) % 4}s`,
                }}
              />
            )}
          </div>
        ))}
      </div>

      {/* Hero content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-24 pt-28 text-center">
        <p className="mb-2 font-medium tracking-wide text-[var(--color-white)]/70">
          Syahid Abdul Azis
        </p>
        <p className="mb-6 text-sm uppercase tracking-widest text-[var(--color-accent)]">
          <span>{jobTitleDisplay}</span>
          <span className="typewriter-cursor">|</span>
        </p>

        <div
          ref={headingRef}
          className="mx-auto max-w-5xl text-center text-[20px] font-bold leading-tight tracking-[0.05em] text-[var(--color-white)] sm:text-[26px] md:text-[32px] lg:text-[44px]"
          style={{ fontFamily: 'var(--font-hero-heading)' }}
        >
          {words.map((word, i) => (
            <span key={i} className="hero-word inline-block pr-3">
              {word}
            </span>
          ))}
        </div>

        {/* Toggle pill — responsive */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          <span className="text-xs text-[var(--color-white)]/60 sm:text-sm">
            Tampilkan foto
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={photosVisible}
            onClick={() => setPhotosVisible((v) => !v)}
            className={`relative h-7 w-12 rounded-full transition-colors sm:h-8 sm:w-14 md:h-9 md:w-16 ${
              photosVisible
                ? 'bg-[var(--color-accent)]'
                : 'bg-[var(--color-white)]/20'
            }`}
          >
            <span
              className={`absolute top-1 h-5 w-5 rounded-full bg-[var(--color-white)] shadow transition-transform sm:h-6 sm:w-6 sm:top-1 md:h-7 md:w-7 md:top-1 ${
                photosVisible ? 'left-6 sm:left-7 md:left-9' : 'left-1'
              }`}
            />
          </button>
        </div>

        {/* 3 portrait photos — taruh file di public/photos/ (portrait-1.jpg, portrait-2.jpg, portrait-3.jpg) */}
        <AnimatePresence>
          {photosVisible && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative mt-12 flex items-end justify-center gap-4 md:gap-8"
            >
              <motion.div
                initial={{ opacity: 0, x: -40, rotate: -6 }}
                animate={{
                  opacity: 1,
                  x: 0,
                  rotate: -6,
                  transition: { type: 'spring', stiffness: 200, damping: 20 },
                }}
                exit={{ opacity: 0, x: -20 }}
                className="h-48 w-36 overflow-hidden rounded-2xl bg-zinc-800 shadow-2xl shadow-black/50 md:h-64 md:w-44"
              >
                <img
                  src={HERO_PHOTOS[0]}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: -30 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: {
                    type: 'spring',
                    stiffness: 200,
                    damping: 20,
                    delay: 0.05,
                  },
                }}
                exit={{ opacity: 0, y: -20 }}
                className="h-56 w-40 overflow-hidden rounded-2xl bg-zinc-800 shadow-2xl shadow-black/50 md:h-72 md:w-48"
              >
                <img
                  src={HERO_PHOTOS[1]}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 40, rotate: 6 }}
                animate={{
                  opacity: 1,
                  x: 0,
                  rotate: 6,
                  transition: {
                    type: 'spring',
                    stiffness: 200,
                    damping: 20,
                    delay: 0.1,
                  },
                }}
                exit={{ opacity: 0, x: 20 }}
                className="h-48 w-36 overflow-hidden rounded-2xl bg-zinc-800 shadow-2xl shadow-black/50 md:h-64 md:w-44"
              >
                <img
                  src={HERO_PHOTOS[2]}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CTA buttons */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
          <a
            href="/syahid-cv-ats.pdf"
            download
            className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-8 py-3 font-semibold text-[var(--color-bg-dark)] transition-transform hover:scale-105 active:scale-100"
          >
            <Download className="h-5 w-5" />
            Unduh CV
          </a>
          <button
            type="button"
            onClick={() => handleNavClick('#contact')}
            className="rounded-full border-2 border-[var(--color-white)]/40 px-8 py-3 font-semibold text-[var(--color-white)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
          >
            Contact Me
          </button>
        </div>
      </div>
    </section>
  )
}
