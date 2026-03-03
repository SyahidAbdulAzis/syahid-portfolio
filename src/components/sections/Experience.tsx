import type { SectionProps } from '../../types'
import { EXPERIENCE } from '../../data/experience'

export function Experience(props: SectionProps) {
  return (
    <section
      id="experience"
      className="relative bg-[#0a0a0a] py-20 text-[var(--color-white)] md:py-28"
      {...props}
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-12 px-6 md:px-10">
        <header className="space-y-4 text-center md:text-left">
          <p className="text-lg font-bold uppercase tracking-[0.25em] text-[var(--color-white)]/60 md:text-xl">
            04 — <span className="font-normal">Pengalaman</span>
          </p>
          <h2
            className="font-extrabold tracking-tight text-[var(--color-white)]"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 3.25rem)', lineHeight: 1.1 }}
          >
            Perjalanan pengalaman yang membentuk cara saya membangun produk.
          </h2>
        </header>

        <div className="flex flex-col gap-8">
          {EXPERIENCE.map((item) => (
            <article
              key={item.id}
              className="relative overflow-hidden rounded-[2.5rem] border border-[var(--color-white)]/10 bg-[#111111] px-8 py-8 shadow-xl md:px-10 md:py-10"
            >
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                <div className="space-y-2 text-center md:text-left">
                  <h3 className="text-xl font-semibold tracking-tight md:text-2xl">
                    {item.title}
                  </h3>
                  <p className="text-sm font-medium text-[var(--color-white)]/80 md:text-base">
                    {item.company}
                  </p>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-white)]/50 md:text-[11px]">
                    {item.period}
                  </p>
                </div>

                <div className="mt-2 flex items-start justify-center md:mt-0 md:justify-end">
                  <span className="select-none rounded-full border border-[var(--color-white)]/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-white)]/70">
                    {String(item.id).padStart(2, '0')}
                  </span>
                </div>
              </div>

              <ul className="mt-6 space-y-2 text-sm leading-relaxed text-[var(--color-white)]/80 md:text-[15px]">
                {item.highlights.map((line) => (
                  <li key={line} className="flex gap-3">
                    <span className="mt-[6px] h-[3px] w-3 rounded-full bg-[var(--color-accent)]" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

