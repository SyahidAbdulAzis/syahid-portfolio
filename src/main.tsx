import './wdyr'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// TODO: StrictMode dinonaktifkan sementara untuk debugging double-mount pada animasi GSAP.
// Aktifkan kembali sebelum production dengan membungkus <App /> dalam <StrictMode>.
void StrictMode // tetap diimpor agar tidak ada unused-import error

createRoot(document.getElementById('root')!).render(
  <App />,
)
