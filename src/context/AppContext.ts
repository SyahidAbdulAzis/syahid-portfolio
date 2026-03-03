import { createContext, useContext } from 'react'

// Record<string, never> menyatakan secara eksplisit bahwa objek ini kosong dan tidak menerima properti apapun.
export type AppState = Record<string, never>

export type AppContextValue = {
  state: AppState
}

export const initialState: AppState = {}

export const AppContext = createContext<AppContextValue | null>(null)

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
