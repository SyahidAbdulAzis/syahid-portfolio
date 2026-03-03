import { useEffect } from 'react'
import { AppProvider } from './context/AppProvider'
import { NavTransitionProvider } from './context/NavTransitionContext'
import { CustomCursor } from './components/ui/CustomCursor'
import { NoiseOverlay } from './components/ui/NoiseOverlay'
import { SmoothScroll } from './components/ui/SmoothScroll'
import { Hero } from './components/sections/Hero'
import { Marquee } from './components/sections/Marquee'
import { About } from './components/sections/About'
import { PortalTransition } from './components/sections/PortalTransition'
import { Portfolio } from './components/sections/Portfolio'
import { Skills } from './components/sections/Skills'
import { Experience } from './components/sections/Experience'
import { LightExplosion } from './components/sections/LightExplosion'
import { Testimonials } from './components/sections/Testimonials'
import { Contact } from './components/sections/Contact'

const SECTION_IDS = ['hero', 'about', 'portfolio', 'skills', 'experience', 'testimonials', 'contact']

function useSectionHash() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            history.replaceState(null, '', `#${entry.target.id}`)
            break
          }
        }
      },
      { threshold: 0.35 },
    )

    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    els.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])
}

function App() {
  useSectionHash()

  return (
    <AppProvider>
      <NavTransitionProvider>
      <CustomCursor />
      <NoiseOverlay />
      <SmoothScroll>
        <main className="w-full">
          <Hero />
          <Marquee />
          <About />
          <PortalTransition />
          <Portfolio />
          <Skills />
          <Experience />
          <LightExplosion />
          <Testimonials />
          <Contact />
        </main>
      </SmoothScroll>
      </NavTransitionProvider>
    </AppProvider>
  )
}

export default App
