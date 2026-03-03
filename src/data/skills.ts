export type Skill = { name: string; icon: string }
export type SkillCategory = {
  id: string
  number: string
  category: string
  items: Skill[]
}

export const SKILLS: SkillCategory[] = [
  {
    id: 'frontend',
    number: '01',
    category: 'Frontend',
    items: [
      { name: 'HTML5', icon: 'html5.png' },
      { name: 'CSS3', icon: 'css3.png' },
      { name: 'JavaScript', icon: 'javascript.svg' },
      { name: 'TypeScript', icon: 'typescript.svg' },
      { name: 'React', icon: 'react.png' },
      { name: 'Next.js', icon: 'nextjs.jpg' },
      { name: 'Tailwind CSS', icon: 'tailwindcss.png' },
      { name: 'Framer Motion', icon: 'framer-motion.png' },
      { name: 'GSAP', icon: 'gsap.png' },
    ],
  },
  {
    id: 'backend',
    number: '02',
    category: 'Backend',
    items: [
      { name: 'Node.js', icon: 'nodejs.svg' },
      { name: 'Express.js', icon: 'expressjs.png' },
      { name: 'PostgreSQL', icon: 'postgresql.svg' },
      { name: 'MongoDB', icon: 'mongodb.png' },
      { name: 'REST API', icon: 'rest-api.webp' },
      { name: 'GraphQL', icon: 'graphql.webp' },
      { name: 'Redis', icon: 'redis.png' },
      { name: 'FastAPI', icon: 'fastapi.svg' },
    ],
  },
  {
    id: 'tools',
    number: '03',
    category: 'Tools',
    items: [
      { name: 'Git', icon: 'git.png' },
      { name: 'Docker', icon: 'docker.png' },
      { name: 'AWS', icon: 'aws.png' },
      { name: 'Vercel', icon: 'vercel.webp' },
      { name: 'Figma', icon: 'figma.svg' },
      { name: 'Postman', icon: 'postman.png' },
      { name: 'CI/CD', icon: 'cicd.png' },
      { name: 'Linux', icon: 'linux.png' },
    ],
  },
]

/**
 * Data skills — untuk section Skills.
 */

export const skills = [] as { name: string; category?: string }[]
