import { useState, useCallback, useMemo, useRef, type ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  NavTransitionContext,
  BOX_ORDER,
  ENTER_COVERED_MS,
  EXIT_DONE_MS,
} from './navTransition.context'

export function NavTransitionProvider({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<'idle' | 'active'>('idle')
  const [isExiting, setIsExiting] = useState(false)
  const isRunningRef = useRef(false)

  const navigateTo = useCallback((href: string) => {
    if (isRunningRef.current) return
    isRunningRef.current = true

    const id = href.replace('#', '')
    setPhase('active')
    setIsExiting(false)

    const coverTimer = setTimeout(() => {
      const el = document.getElementById(id)

      // Bypass css scroll-behavior:smooth — jump instantly
      if (el) {
        window.scrollTo({ top: el.offsetTop, behavior: 'instant' })
        history.replaceState(null, '', `#${id}`)
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' })
        history.replaceState(null, '', '#hero')
      }

      setIsExiting(true)

      const doneTimer = setTimeout(() => {
        setPhase('idle')
        setIsExiting(false)
        isRunningRef.current = false
      }, EXIT_DONE_MS)

      return () => clearTimeout(doneTimer)
    }, ENTER_COVERED_MS)

    return () => clearTimeout(coverTimer)
  }, [])

  const value = useMemo(
    () => ({ navigateTo, isTransitioning: phase === 'active' }),
    [navigateTo, phase],
  )

  return (
    <NavTransitionContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {phase === 'active' && (
          <div
            className="pointer-events-auto fixed inset-0 z-[300] grid grid-cols-10 overflow-hidden"
            aria-hidden
          >
            {Array.from({ length: 10 }).map((_, i) => {
              const orderIndex = BOX_ORDER.indexOf(i)
              const delayIn = orderIndex * 0.075
              const delayOut = orderIndex * 0.06
              return (
                <motion.div
                  key={i}
                  className="h-full w-full"
                  initial={{ scaleY: 0 }}
                  animate={{
                    scaleY: isExiting ? 0 : 1,
                    transition: {
                      duration: isExiting ? 0.9 : 1.1,
                      ease: [0.85, 0, 0.15, 1],
                      delay: isExiting ? delayOut + 0.4 : delayIn,
                    },
                  }}
                  style={{
                    backgroundColor: '#00ff87',
                    borderRight: '1px solid rgba(255,255,255,0.25)',
                    transformOrigin: isExiting ? 'top' : 'bottom',
                  }}
                />
              )
            })}
          </div>
        )}
      </AnimatePresence>
    </NavTransitionContext.Provider>
  )
}
