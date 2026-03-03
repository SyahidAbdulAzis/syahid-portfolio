import { useState, useRef, type FormEvent } from 'react'
import { Instagram, Github, Linkedin } from 'lucide-react'
import type { SectionProps } from '../../types'

type ContactStatus = 'idle' | 'submitting' | 'success' | 'error'

type ContactFormState = {
  name: string
  email: string
  subject: string
  message: string
}

type ContactFormErrors = {
  name?: string
  email?: string
  message?: string
}

const INITIAL_FORM_STATE: ContactFormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

export function Contact(props: SectionProps) {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM_STATE)
  const [errors, setErrors] = useState<ContactFormErrors>({})
  const [status, setStatus] = useState<ContactStatus>('idle')
  const formRef = useRef<HTMLFormElement | null>(null)

  const validate = (state: ContactFormState): ContactFormErrors => {
    const nextErrors: ContactFormErrors = {}
    if (!state.name.trim()) {
      nextErrors.name = 'Nama wajib diisi.'
    }
    const email = state.email.trim()
    if (!email) {
      nextErrors.email = 'Email wajib diisi.'
    } else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      nextErrors.email = 'Format email tidak valid.'
    }
    const message = state.message.trim()
    if (!message) {
      nextErrors.message = 'Pesan wajib diisi.'
    } else if (message.length < 20) {
      nextErrors.message = 'Pesan minimal 20 karakter.'
    }
    return nextErrors
  }

  const handleChange = (
    field: keyof ContactFormState,
    value: string,
  ): void => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (Object.keys(errors).length > 0) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault()
    if (status === 'submitting') return

    const validation = validate(form)
    if (Object.keys(validation).length > 0) {
      setErrors(validation)
      setStatus('error')
      return
    }

    setStatus('submitting')

    // Simulasi submit async (tidak ada backend di portfolio ini)
    window.setTimeout(() => {
      try {
        // Di dunia nyata, kirim ke API / email provider di sini
        console.log('[Contact] submitted', form)
        setStatus('success')
        setForm(INITIAL_FORM_STATE)
        setErrors({})
        if (formRef.current) {
          formRef.current.reset()
        }
      } catch {
        setStatus('error')
      }
    }, 800)
  }

  const isSubmitting = status === 'submitting'

  return (
    <section
      id="contact"
      className="relative bg-[#ffffff] py-20 text-[#0a0a0a] md:py-28"
      {...props}
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-12 px-6 md:px-10">
        <header className="space-y-4 text-center md:text-left">
          <p className="text-lg font-bold uppercase tracking-[0.25em] text-[#0a0a0a]/60 md:text-xl">
            06 — <span className="font-normal">Kontak</span>
          </p>
          <h2
            className="font-extrabold tracking-tight text-[#0a0a0a]"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.4rem, 5vw, 3.4rem)',
              lineHeight: 1.1,
            }}
          >
            PUNYA PROYEK YANG INGIN DIWUJUDKAN?
          </h2>
          <p className="max-w-xl text-sm text-[#0a0a0a]/70 md:text-base">
            Mari bangun sesuatu yang luar biasa bersama.
          </p>
        </header>

        <div className="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-start">
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="space-y-6"
            noValidate
          >
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label
                  htmlFor="name"
                  className="text-xs font-medium uppercase tracking-[0.18em] text-[#0a0a0a]/60"
                >
                  Nama*
                </label>
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  className="w-full rounded-2xl border border-[#0a0a0a]/15 bg-white px-4 py-3 text-sm text-[#0a0a0a] outline-none transition-colors focus:border-[var(--color-accent)]"
                  onChange={(event) => handleChange('name', event.target.value)}
                />
                {errors.name && (
                  <p className="text-xs text-red-400">{errors.name}</p>
                )}
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="text-xs font-medium uppercase tracking-[0.18em] text-[#0a0a0a]/60"
                >
                  Email*
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  className="w-full rounded-2xl border border-[#0a0a0a]/15 bg-white px-4 py-3 text-sm text-[#0a0a0a] outline-none transition-colors focus:border-[var(--color-accent)]"
                  onChange={(event) =>
                    handleChange('email', event.target.value)
                  }
                />
                {errors.email && (
                  <p className="text-xs text-red-400">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="subject"
                className="text-xs font-medium uppercase tracking-[0.18em] text-[#0a0a0a]/60"
              >
                Subjek
              </label>
              <input
                id="subject"
                type="text"
                className="w-full rounded-2xl border border-[#0a0a0a]/15 bg-white px-4 py-3 text-sm text-[#0a0a0a] outline-none transition-colors focus:border-[var(--color-accent)]"
                onChange={(event) =>
                  handleChange('subject', event.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="message"
                className="text-xs font-medium uppercase tracking-[0.18em] text-[#0a0a0a]/60"
              >
                Pesan*
              </label>
              <textarea
                id="message"
                rows={5}
                className="w-full resize-none rounded-2xl border border-[#0a0a0a]/15 bg-white px-4 py-3 text-sm text-[#0a0a0a] outline-none transition-colors focus:border-[var(--color-accent)]"
                onChange={(event) =>
                  handleChange('message', event.target.value)
                }
              />
              {errors.message && (
                <p className="text-xs text-red-400">{errors.message}</p>
              )}
            </div>

            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center rounded-full bg-[var(--color-accent)] px-8 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#111111] transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting
                  ? 'Mengirim...'
                  : status === 'success'
                    ? 'Terkirim ✓'
                    : status === 'error'
                      ? 'Coba lagi'
                      : 'Kirim pesan'}
              </button>

              <p className="text-xs text-[#0a0a0a]/60 md:text-[11px]">
                Saya biasanya merespons dalam 1–2 hari kerja.
              </p>
            </div>
          </form>

          <div className="space-y-8">
            <div className="space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#0a0a0a]/60">
                Sosial
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://www.instagram.com/syaheedabd/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#0a0a0a]/15 px-4 py-2 text-xs font-medium text-[#0a0a0a]/80 transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  <Instagram className="h-4 w-4" />
                  Instagram
                </a>
                <a
                  href="https://github.com/SyahidAbdulAzis"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#0a0a0a]/15 px-4 py-2 text-xs font-medium text-[#0a0a0a]/80 transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/syahid-abdul-azis-a6a361266/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#0a0a0a]/15 px-4 py-2 text-xs font-medium text-[#0a0a0a]/80 transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="space-y-2 text-sm text-[#0a0a0a]/70 md:text-base">
              <p>
                Lebih suka langsung kirim email? Anda bisa menghubungi saya
                melalui{' '}
                <a
                  href="mailto:hello@syahid.dev"
                  className="underline decoration-[var(--color-accent)]/70 underline-offset-4 hover:text-[var(--color-accent)]"
                >
                  hello@syahid.dev
                </a>
                .
              </p>
              <p>
                Ceritakan sedikit tentang bisnis Anda, target pengguna, dan
                timeline yang diinginkan agar saya bisa menyiapkan respon yang
                paling relevan.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

