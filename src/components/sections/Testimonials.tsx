import type { SectionProps } from '../../types'
import { TESTIMONIALS } from '../../data/testimonials'

const COLUMN_COUNT = 3

export function Testimonials(props: SectionProps) {
  const columns: typeof TESTIMONIALS[] = Array.from({ length: COLUMN_COUNT }, () => [])

  TESTIMONIALS.forEach((item, index) => {
    const colIndex = index % COLUMN_COUNT
    columns[colIndex].push(item)
  })

  return (
    <section
      id="testimonials"
      className="relative bg-[#ffffff] py-20 text-[#0a0a0a] md:py-28"
      {...props}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6 md:px-10">
        <header className="space-y-4 text-center md:self-end md:max-w-3xl md:text-right">
          <p className="text-lg font-bold uppercase tracking-[0.25em] text-[#0a0a0a]/60 md:text-xl">
            05 — <span className="font-normal">Testimoni</span>
          </p>
          <h2
            className="font-extrabold tracking-tight text-[#0a0a0a]"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.5rem, 5vw, 3.25rem)',
              lineHeight: 1.1,
            }}
          >
            Testimoni klien tentang kolaborasi dan hasil yang mereka rasakan.
          </h2>
        </header>

        <div className="grid gap-6 md:grid-cols-3">
          {columns.map((items, colIndex) => {
            const looped = [...items, ...items]
            const speedClass =
              colIndex === 0
                ? 'testimonials-marquee--slow'
                : colIndex === 1
                  ? 'testimonials-marquee--medium'
                  : 'testimonials-marquee--fast'
            return (
              <div
                key={colIndex}
                className="relative flex h-[440px] w-full overflow-hidden md:h-[520px]"
              >
                <div
                  className={`testimonials-marquee flex w-full flex-col gap-4 ${speedClass}`}
                  style={{ willChange: 'transform' }}
                >
                  {looped.map((item, loopIndex) => (
                    <article
                      key={`col-${colIndex}-${loopIndex}-${item.id}`}
                      className="flex shrink-0 flex-col gap-4 rounded-[1.75rem] border border-[#0a0a0a]/8 bg-white px-6 py-6 shadow-[0_16px_40px_rgba(0,0,0,0.06)]"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0a0a0a] text-sm font-semibold text-[#ffffff]">
                          {item.author
                            .split(' ')
                            .slice(0, 2)
                            .map((p) => p[0])
                            .join('')}
                        </div>
                        <div className="flex flex-col">
                          <span
                            className="text-sm font-semibold italic text-[#0a0a0a]"
                            style={{ fontFamily: 'var(--font-testimonial)' }}
                          >
                            {item.author}
                          </span>
                          <span className="text-xs text-[#0a0a0a]/60">
                            {item.role}
                          </span>
                        </div>
                      </div>

                      <p className="text-sm font-medium leading-relaxed text-[#0a0a0a] md:text-[15px]">
                        “{item.quote}”
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

