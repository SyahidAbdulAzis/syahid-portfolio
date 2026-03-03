import { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import type { SectionProps } from '../../types'

const useMousePosition = () => {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  useEffect(() => {
    const update = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', update)
    return () => window.removeEventListener('mousemove', update)
  }, [])
  return pos
}

const useIsDesktop = () => {
  const [isDesktop, setIsDesktop] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const update = () => setIsDesktop(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  return isDesktop
}

const SECTION_LABEL = '02'
const SECTION_SUBLABEL = 'Proyek'

type StarItem = { label: string; content: string }

type Project = {
  id: string
  number: string
  title: string
  brief: string
  tech: string[]
  liveUrl?: string
  star: StarItem[]
}

/** Data dummy — nanti diganti dari Contentful via src/lib/contentful.ts */
const PROJECTS: Project[] = [
  {
    id: 'devtracker',
    number: '01',
    title: 'DevTracker',
    brief:
      'Aplikasi manajemen tugas untuk developer tim kecil dengan fitur real-time update dan integrasi GitHub.',
    tech: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Socket.io'],
    liveUrl: '#',
    star: [
      {
        label: 'Situation',
        content:
          'Tim developer sering kehilangan track progress task karena menggunakan tools yang terpisah-pisah.',
      },
      {
        label: 'Task',
        content:
          'Membangun aplikasi full-stack task management yang terintegrasi dengan GitHub API dan mendukung kolaborasi real-time.',
      },
      {
        label: 'Action',
        content:
          'React + TypeScript untuk front-end, Node.js + Express untuk back-end, MongoDB untuk database, Socket.io untuk real-time.',
      },
      {
        label: 'Result',
        content:
          'Waktu standup meeting berkurang 40%. Tim dapat melacak semua task dalam satu platform terintegrasi.',
      },
    ],
  },
  {
    id: 'storekit',
    number: '02',
    title: 'StoreKit',
    brief:
      'Platform e-commerce dengan manajemen inventaris otomatis dan dashboard analytics real-time untuk UMKM.',
    tech: ['Next.js', 'PostgreSQL', 'Stripe', 'Chart.js'],
    liveUrl: '#',
    star: [
      {
        label: 'Situation',
        content:
          'UMKM lokal kesulitan mengelola stok dan memantau performa penjualan secara real-time.',
      },
      {
        label: 'Task',
        content:
          'Membangun platform e-commerce full-stack dengan sistem inventaris otomatis dan laporan penjualan harian.',
      },
      {
        label: 'Action',
        content:
          'Next.js untuk SSR, PostgreSQL untuk database relasional, Stripe untuk payment, Chart.js untuk analytics dashboard.',
      },
      {
        label: 'Result',
        content:
          '3 UMKM berhasil go-online dalam 2 minggu. Rata-rata waktu pengelolaan stok berkurang 60%.',
      },
    ],
  },
  {
    id: 'linguaai',
    number: '03',
    title: 'LinguaAI',
    brief:
      'Platform belajar bahasa dengan AI sebagai tutor personal yang adaptif sesuai level pengguna.',
    tech: ['React', 'FastAPI', 'OpenAI API', 'Supabase'],
    liveUrl: '#',
    star: [
      {
        label: 'Situation',
        content:
          'Aplikasi belajar bahasa yang ada tidak personal — semua pengguna mendapat konten yang sama.',
      },
      {
        label: 'Task',
        content:
          'Membangun platform adaptive learning dengan integrasi OpenAI API untuk percakapan natural.',
      },
      {
        label: 'Action',
        content:
          'React + Vite untuk front-end, FastAPI untuk back-end, OpenAI API untuk AI tutor, Supabase untuk auth dan database.',
      },
      {
        label: 'Result',
        content:
          'Beta tester melaporkan peningkatan vocab 3x lebih cepat dibanding metode konvensional.',
      },
    ],
  },
]

const TOOLTIP_OFFSET_X = 20
const TOOLTIP_OFFSET_Y = 14
const TOOLTIP_WIDTH = 300

/** Tooltip yang mengikuti kursor, di-portal ke body. */
function StarTooltip({ item, mouseX, mouseY }: { item: StarItem; mouseX: number; mouseY: number }) {
  const flip = mouseX + TOOLTIP_WIDTH + TOOLTIP_OFFSET_X > window.innerWidth
  const left = flip ? mouseX - TOOLTIP_WIDTH - TOOLTIP_OFFSET_X : mouseX + TOOLTIP_OFFSET_X
  const top = mouseY + TOOLTIP_OFFSET_Y

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.15 }}
      className="pointer-events-none fixed z-[9999] w-[280px] max-w-[300px] rounded-xl border border-white/15 bg-[#111111] p-4 shadow-2xl"
      style={{ left, top }}
    >
      <p className="font-semibold text-[#ffffff]">{item.label}</p>
      <p className="mt-2 text-sm text-[#ffffff]/80">{item.content}</p>
    </motion.div>
  )
}

/** Satu proyek: baris atas (nomor + judul + Live + brief + tech), baris bawah (STAR | mockup). */
function ProjectRow({
  project,
  index,
  total,
}: {
  project: Project
  index: number
  total: number
}) {
  const rowRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start end', 'center center'],
  })
  const xLeft = useTransform(scrollYProgress, [0, 1], [-48, 0])
  const xRight = useTransform(scrollYProgress, [0, 1], [48, 0])
  const opacity = useTransform(scrollYProgress, [0, 0.4], [0, 1])

  return (
    <li className="relative">
      <article ref={rowRef} className="relative py-12 md:py-16">
        {/* Baris atas (full width): nomor samar + judul + tombol Live (flex justify-between) + brief + tech */}
        <motion.div style={{ x: xLeft, opacity }} className="relative z-10">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <span
                className="select-none font-bold text-[#ffffff]/[0.06]"
                style={{ fontSize: 'clamp(3rem, 10vw, 6rem)', lineHeight: 1 }}
                aria-hidden
              >
                {project.number}
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#ffffff] md:text-3xl lg:text-4xl">
                {project.title}
              </h2>
            </div>
          </div>
          <p className="mt-3 max-w-xl text-lg leading-relaxed text-[#ffffff]/80">
            {project.brief}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-sm font-medium text-[#ffffff]/90"
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Baris bawah: 2 kolom — kiri = STAR list, kanan = mockup saja */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          <motion.div style={{ x: xLeft, opacity }} className="relative z-10 flex flex-col">
            <span className="text-[10px] font-medium uppercase tracking-widest text-[#ffffff]/50">
              STAR method
            </span>
            <StarSections items={project.star} />
          </motion.div>
          <motion.div style={{ x: xRight, opacity }} className="relative flex flex-col md:row-start-1 md:col-start-2">
            <div
              className="relative min-h-[240px] flex-1 rounded-lg border border-white/15 bg-[#0a0a0a]"
              aria-hidden
            >
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-3 right-3 inline-flex items-center gap-2 rounded-full border-2 border-white/25 bg-[#0a0a0a] px-4 py-2 text-sm font-semibold text-[#ffffff] transition-[border-color,background-color,color] duration-200 hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-[#0a0a0a]"
                >
                  Live website
                  <ExternalLink className="h-4 w-4" aria-hidden />
                </a>
              )}
              <div className="flex h-full items-center justify-center text-[#ffffff]/25">
                <span className="text-sm font-medium">Mockup</span>
              </div>
            </div>
          </motion.div>
        </div>
      </article>
      {index < total - 1 && (
        <div className="mx-auto max-w-4xl border-t border-white/12" aria-hidden />
      )}
    </li>
  )
}

/** STAR sections: label; desktop = cursor-following tooltip via portal, mobile = expand inline. */
function StarSections({ items }: { items: StarItem[] }) {
  const [hoveredItem, setHoveredItem] = useState<StarItem | null>(null)
  const mouse = useMousePosition()
  const isDesktop = useIsDesktop()
  const hoveredIndex = hoveredItem ? items.findIndex((i) => i === hoveredItem) : -1

  const tooltipPortal =
    isDesktop &&
    hoveredItem &&
    createPortal(
      <AnimatePresence>
        <StarTooltip
          key={hoveredItem.label}
          item={hoveredItem}
          mouseX={mouse.x}
          mouseY={mouse.y}
        />
      </AnimatePresence>,
      document.body
    )

  return (
    <>
      <div className="mt-2 border-t border-white/12 first:border-t-0">
        {items.map((item, i) => (
          <div
            key={item.label}
            className="group cursor-default border-t border-white/12 py-4 first:border-t-0 transition-colors hover:bg-white/[0.04]"
            onMouseEnter={() => setHoveredItem(item)}
            onMouseLeave={() => setHoveredItem(null)}
          >
            <p
              className={`text-base font-semibold text-[#ffffff] md:text-lg ${hoveredIndex === i ? 'text-[#ffffff]' : ''}`}
            >
              {item.label}
            </p>
            {/* Mobile: expand content inline below label (height 0 → auto) */}
            <motion.div
              initial={false}
              animate={{ height: hoveredIndex === i ? 'auto' : 0 }}
              transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
              className="overflow-hidden md:hidden"
            >
              <p className="pt-2 text-sm leading-relaxed text-[#ffffff]/90">
                {item.content}
              </p>
            </motion.div>
          </div>
        ))}
      </div>
      {tooltipPortal}
    </>
  )
}

const TOAST_TEXT = 'Hover untuk melihat isi STAR Method!'
const TYPING_SPEED_MS = 40   // ms per karakter
const HOLD_MS        = 2400  // hold setelah selesai mengetik sebelum exit

function StarMethodToast({ onDone }: { onDone: () => void }) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  // Typewriter effect
  useEffect(() => {
    let i = 0
    const tick = setInterval(() => {
      i++
      setDisplayed(TOAST_TEXT.slice(0, i))
      if (i >= TOAST_TEXT.length) {
        clearInterval(tick)
        setDone(true)
      }
    }, TYPING_SPEED_MS)
    return () => clearInterval(tick)
  }, [])

  // Auto-dismiss setelah selesai mengetik + hold
  useEffect(() => {
    if (!done) return
    const timer = setTimeout(onDone, HOLD_MS)
    return () => clearTimeout(timer)
  }, [done, onDone])

  return createPortal(
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.96 }}
      transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
      className="fixed bottom-6 left-1/2 z-[500] -translate-x-1/2"
      style={{ pointerEvents: 'none' }}
    >
      <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#111111] px-5 py-3.5 shadow-[0_8px_32px_rgba(0,0,0,0.6)]">
        {/* Ikon ⚠ fade-in sedikit lebih awal */}
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.3 }}
          className="shrink-0 text-lg leading-none"
          style={{ color: '#00ff87' }}
          aria-hidden
        >
          ⚠
        </motion.span>

        {/* Teks + kursor berkedip */}
        <p className="whitespace-nowrap text-sm font-semibold uppercase tracking-[0.1em] text-[#ffffff]">
          {displayed}
          {!done && (
            <span
              className="ml-0.5 inline-block h-[1em] w-[2px] align-middle"
              style={{
                backgroundColor: '#00ff87',
                animation: 'toast-cursor-blink 0.7s step-end infinite',
              }}
              aria-hidden
            />
          )}
        </p>
      </div>
    </motion.div>,
    document.body,
  )
}

export function Portfolio(props: SectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const [toastVisible, setToastVisible] = useState(false)
  const hasShown = useRef(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasShown.current) {
          hasShown.current = true
          setToastVisible(true)
        } else if (!entry.isIntersecting) {
          // Reset saat keluar viewport — toast muncul lagi next visit
          hasShown.current = false
        }
      },
      { threshold: 0.15 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className="relative overflow-hidden bg-[#0a0a0a] py-16 text-[#ffffff] md:py-24"
      {...props}
    >
      {/* Hujan code — warna lengkap VSCode, isi bervariasi */}
      <div className="portfolio-rain absolute inset-0 grid grid-cols-12" aria-hidden>
        {(() => {
          // Palet lengkap VSCode Dark+ / Cursor
          const K = '#C586C0'        // keyword (ungu)
          const S = '#CE9178'       // string (oranye)
          const F = '#DCDCAA'       // function (kuning)
          const T = '#4EC9B0'       // type (teal)
          const V = '#9CDCFE'       // variable/param (biru terang)
          const O = '#D4D4D4'      // operator/default (abu)
          const B = '#569CD6'       // bracket/control (biru)
          const N = '#B5CEA8'       // number (hijau)
          const C = '#6A9955'       // comment (hijau gelap)
          const P = '#C586C0'      // property (ungu)
          const pool: { t: string; c: string }[] = [
            { t: 'if', c: K }, { t: 'else', c: K }, { t: 'for', c: K }, { t: 'while', c: K },
            { t: 'switch', c: K }, { t: 'case', c: K }, { t: 'try', c: K }, { t: 'catch', c: K },
            { t: 'const', c: K }, { t: 'let', c: K }, { t: 'var', c: K }, { t: 'return', c: K },
            { t: 'import', c: K }, { t: 'export', c: K }, { t: 'from', c: K }, { t: 'default', c: K },
            { t: 'async', c: K }, { t: 'await', c: K }, { t: 'class', c: K }, { t: 'extends', c: K },
            { t: 'new', c: K }, { t: 'this', c: K }, { t: 'typeof', c: K }, { t: 'null', c: K },
            { t: 'true', c: K }, { t: 'false', c: K }, { t: '=>', c: O }, { t: '?.', c: O },
            { t: '.md', c: S }, { t: '.json', c: S }, { t: '.ts', c: S }, { t: '.tsx', c: S },
            { t: '.js', c: S }, { t: '.css', c: S }, { t: '.html', c: S }, { t: '.vue', c: S },
            { t: 'getElementById', c: F }, { t: 'querySelector', c: F }, { t: 'addEventListener', c: F },
            { t: 'fetch', c: F }, { t: 'useEffect', c: F }, { t: 'useState', c: F }, { t: 'map', c: F },
            { t: 'filter', c: F }, { t: 'reduce', c: F }, { t: 'push', c: F }, { t: 'log', c: F },
            { t: 'parse', c: F }, { t: 'stringify', c: F }, { t: 'createElement', c: F },
            { t: 'string', c: T }, { t: 'number', c: T }, { t: 'boolean', c: T }, { t: 'void', c: T },
            { t: 'Promise', c: T }, { t: 'Array', c: T }, { t: 'Object', c: T }, { t: 'React', c: T },
            { t: 'npm', c: P }, { t: 'yarn', c: P }, { t: 'node', c: P }, { t: 'react', c: P },
            { t: 'vue', c: P }, { t: 'next', c: P }, { t: 'tailwind', c: P }, { t: 'git', c: P },
            { t: '{', c: B }, { t: '}', c: B }, { t: '[', c: B }, { t: ']', c: B },
            { t: '(', c: V }, { t: ')', c: V }, { t: '<', c: O }, { t: '>', c: O },
            { t: ';', c: O }, { t: '=', c: O }, { t: '+', c: O }, { t: '&&', c: O }, { t: '||', c: O },
            { t: '0', c: N }, { t: '1', c: N }, { t: '404', c: N }, { t: '200', c: N },
            { t: '// TODO', c: C }, { t: '// fix', c: C }, { t: '...props', c: V }, { t: '...rest', c: V },
          ]
          const L = pool.length
          const durationMin = 10
          return Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="relative">
              <span
                className="portfolio-code-drop"
                style={{
                  color: pool[(i * 5) % L].c,
                  animationDuration: `${durationMin + (i % 5) * 1.6}s`,
                  animationDelay: `${(i * 0.9) % 4}s`,
                }}
              >
                {pool[(i * 5) % L].t}
              </span>
              <span
                className="portfolio-code-drop"
                style={{
                  color: pool[(i * 7 + 3) % L].c,
                  animationDuration: `${durationMin + 3 + (i % 4) * 1.2}s`,
                  animationDelay: `${(i * 0.4 + 1.2) % 3}s`,
                }}
              >
                {pool[(i * 7 + 3) % L].t}
              </span>
              {(i % 3 !== 1) && (
                <span
                  className="portfolio-code-drop"
                  style={{
                    color: pool[(i * 11 + 3) % L].c,
                    animationDuration: `${durationMin + 5 + (i % 3) * 1.4}s`,
                    animationDelay: `${(i * 0.6 + 2.5) % 5}s`,
                  }}
                >
                  {pool[(i * 11 + 3) % L].t}
                </span>
              )}
            </div>
          ))
        })()}
      </div>

      <AnimatePresence>
        {toastVisible && (
          <StarMethodToast onDone={() => setToastVisible(false)} />
        )}
      </AnimatePresence>

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:pl-16 md:pr-8">
        <header className="mb-10 md:mb-14">
          <span className="text-lg font-bold text-[#ffffff] md:text-xl">
            {SECTION_LABEL} — <span className="font-normal text-[#ffffff]/60">{SECTION_SUBLABEL}</span>
          </span>
        </header>

        <ul className="space-y-0">
          {PROJECTS.map((project, index) => (
            <ProjectRow
              key={project.id}
              project={project}
              index={index}
              total={PROJECTS.length}
            />
          ))}
        </ul>
      </div>
    </section>
  )
}
