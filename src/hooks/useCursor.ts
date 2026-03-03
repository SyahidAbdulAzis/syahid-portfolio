import { useEffect, useState, useRef } from 'react'

const LERP = 0.12
const HOVER_SELECTORS = 'a, button, [role="button"], [data-cursor-hover]'

export function useCursor() {
  const [smoothPos, setSmoothPos] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  // Lazy initializer: baca matchMedia sekali saat mount sehingga tidak perlu setIsVisible(true) di effect body.
  const [isVisible, setIsVisible] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(pointer: fine)').matches
      : false
  )

  // Store raw mouse position in a ref so the rAF loop always reads the latest
  // value without needing to restart when the position changes.
  const targetRef = useRef({ x: 0, y: 0 })
  const smoothRef = useRef({ x: 0, y: 0 })
  const hoverRef = useRef(false)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches
    if (!hasFinePointer) return

    const onMove = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY }
    }
    // onLeave/onEnter dipanggil dari event handler — tidak synchronous di dalam body effect.
    const onLeave = () => setIsVisible(false)
    const onEnter = () => setIsVisible(true)

    window.addEventListener('mousemove', onMove, { passive: true })
    document.body.addEventListener('mouseleave', onLeave)
    document.body.addEventListener('mouseenter', onEnter)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.body.removeEventListener('mouseleave', onLeave)
      document.body.removeEventListener('mouseenter', onEnter)
    }
  }, [])

  useEffect(() => {
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches
    if (!hasFinePointer) return

    const onOver = (e: MouseEvent) => {
      const overInteractive = (e.target as HTMLElement)?.closest?.(HOVER_SELECTORS)
      hoverRef.current = !!overInteractive
      setIsHovering(!!overInteractive)
    }
    const onOut = (e: MouseEvent) => {
      const related = e.relatedTarget as HTMLElement
      const stillOver = related?.closest?.(HOVER_SELECTORS)
      hoverRef.current = !!stillOver
      setIsHovering(!!stillOver)
    }

    document.body.addEventListener('mouseover', onOver)
    document.body.addEventListener('mouseout', onOut)
    return () => {
      document.body.removeEventListener('mouseover', onOver)
      document.body.removeEventListener('mouseout', onOut)
    }
  }, [])

  useEffect(() => {
    // Declare updateSmooth before any usage so there is no temporal dead zone.
    function updateSmooth() {
      const { x: tx, y: ty } = targetRef.current
      const { x: sx, y: sy } = smoothRef.current
      smoothRef.current = {
        x: sx + (tx - sx) * LERP,
        y: sy + (ty - sy) * LERP,
      }
      setSmoothPos({ ...smoothRef.current })
      // Store the new frame ID immediately after requesting it.
      rafRef.current = requestAnimationFrame(updateSmooth)
    }

    rafRef.current = requestAnimationFrame(updateSmooth)

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
    }
  }, []) // No deps — loop runs once and reads latest values via refs.

  return { smoothPos, isHovering, isVisible }
}
