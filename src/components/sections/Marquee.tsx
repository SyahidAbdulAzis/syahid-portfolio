import type { SectionProps } from '../../types'

const ROWS = [
  {
    items: ['REACT', 'TYPESCRIPT', 'VITE'],
    badgeStyle: { backgroundColor: '#0ea5e9', color: '#ffffff' },
    rowRotate: -2,
  },
  {
    items: ['GSAP', 'FRAMER MOTION'],
    badgeStyle: { backgroundColor: '#00ff87', color: '#0a0a0a' },
    rowRotate: 5,
  },
  {
    items: ['TAILWIND CSS', 'LUCIDE REACT', 'VERCEL'],
    badgeStyle: { backgroundColor: '#ffffff', color: '#0a0a0a' },
    rowRotate: -2,
  },
  {
    items: ['REACT', 'GSAP', 'TYPESCRIPT'],
    badgeStyle: { backgroundColor: '#ff6b00', color: '#ffffff' },
    rowRotate: 4,
  },
  {
    items: ['FRAMER MOTION', 'VITE'],
    badgeStyle: { backgroundColor: '#ff3333', color: '#ffffff' },
    rowRotate: 3,
  },
] as const

const BADGE_REPEAT = 10

function MarqueeRow({
  items,
  badgeStyle,
}: {
  items: readonly string[]
  badgeStyle: { backgroundColor: string; color: string }
}) {
  const renderBadges = (blockKey: string) =>
    Array.from({ length: BADGE_REPEAT }).flatMap((_, copyIndex) =>
      items.map((item, i) => (
        <span
          key={`${blockKey}-${copyIndex}-${i}`}
          className="tech-badge mx-2.5 inline-block rounded px-6 py-2.5 text-xl font-bold uppercase"
          style={badgeStyle}
        >
          {item}
        </span>
      ))
    )
  return (
    <div className="marquee-row flex w-full overflow-hidden whitespace-nowrap">
      <div className="marquee-content flex">
        <span className="flex shrink-0 items-center gap-0">
          {renderBadges('a')}
        </span>
        <span className="flex shrink-0 items-center gap-0">
          {renderBadges('b')}
        </span>
      </div>
    </div>
  )
}

export function Marquee(props: SectionProps) {
  return (
    <>
      <style>{`
        .marquee-content {
          animation: marquee-scroll 20s linear infinite;
        }
        /* Baris 2 dan Baris 4 gerak ke kanan */
        .marquee-container > div:nth-child(2) .marquee-content,
        .marquee-container > div:nth-child(4) .marquee-content {
          animation-direction: reverse;
        }
        @keyframes marquee-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
      <section
        id="marquee"
        className="relative min-h-[90vh] overflow-hidden bg-[var(--color-bg-dark)] pt-80 pb-80"
        {...props}
      >
        {/* Grid 12 kolom + efek hujan (terhubung dengan Hero) */}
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

        {/* Container utama: dirotasi -3deg, lebar 150vw agar tidak kepotong */}
        <div
          className="absolute left-1/2 top-1/2 flex flex-col gap-6"
          style={{
            width: '150vw',
            transform: 'translate(-50%, -50%) rotate(-3deg)',
          }}
        >
          <div className="marquee-container flex flex-col gap-6">
            {ROWS.map((row, i) => (
              <div
                key={i}
                className="w-full"
                style={{ transform: `rotate(${row.rowRotate}deg)` }}
              >
                <MarqueeRow
                  items={row.items}
                  badgeStyle={row.badgeStyle}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Kotak My Tech Stack — center, z-20 (diperbesar/dipertinggi) */}
        <div
          className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 rounded-2xl px-6 py-16 shadow-xl md:px-8 md:py-18"
          style={{ backgroundColor: '#F9F6EE' }}
        >
          <span className="text-5xl font-bold leading-tight tracking-tight text-neutral-900 md:text-7xl">
            My Tech Stack
          </span>
        </div>
      </section>
    </>
  )
}
