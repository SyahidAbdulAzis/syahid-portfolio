import { createContext, useContext } from 'react'

export type Phase = 'idle' | 'active'

export interface NavTransitionContextValue {
  navigateTo: (href: string) => void
  isTransitioning: boolean
}

export const NavTransitionContext = createContext<NavTransitionContextValue>({
  navigateTo: () => {},
  isTransitioning: false,
})

export function useNavTransition() {
  return useContext(NavTransitionContext)
}

function shuffle<T>(arr: T[]): T[] {
  const out = [...arr]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

// Generated once per session — stable across renders
export const BOX_ORDER = shuffle(Array.from({ length: 10 }, (_, i) => i))

// Timing: last box enters at delay(9*0.075) + duration(1.1) = 1.775s → use 1900ms
export const ENTER_COVERED_MS = 1900
// Last box exits at delay(0.4 + 9*0.06) + duration(0.9) = 1.84s → use 2100ms
export const EXIT_DONE_MS = 2100
