export type ExperienceItem = {
  id: number
  title: string
  company: string
  period: string
  highlights: string[]
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 1,
    title: 'Senior Full-Stack Developer',
    company: 'PT. Teknologi Inovasi Nusantara',
    period: 'Jan 2022 – Sekarang',
    highlights: [
      'Memimpin tim 4 developer membangun sistem HR berbasis cloud',
      'Merancang arsitektur microservices dengan Node.js dan Docker',
      'Meningkatkan performa aplikasi 40% melalui optimasi query dan caching',
    ],
  },
  {
    id: 2,
    title: 'Full-Stack Developer (Freelance)',
    company: 'Independent / Berbagai Klien',
    period: 'Mar 2020 – Des 2021',
    highlights: [
      'Mengerjakan 12+ proyek web untuk klien lokal dan internasional',
      'Spesialisasi React, Next.js, dan integrasi payment gateway',
      'Rata-rata rating klien 4.9/5.0 dari platform freelance',
    ],
  },
  {
    id: 3,
    title: 'Junior Web Developer',
    company: 'CV. Kreatif Digital Studio',
    period: 'Jun 2019 – Feb 2020',
    highlights: [
      'Membangun landing page dan company profile untuk 20+ klien',
      'Belajar dan menerapkan best practices React dan TypeScript',
      'Kolaborasi dengan tim desain untuk implementasi UI pixel-perfect',
    ],
  },
]

