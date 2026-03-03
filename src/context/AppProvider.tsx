import { useMemo, type ReactNode } from 'react'
import { AppContext, initialState, type AppContextValue } from './AppContext'

export function AppProvider({ children }: { children: ReactNode }) {
  const value = useMemo<AppContextValue>(
    () => ({ state: initialState }),
    []
  )
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
