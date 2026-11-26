import { createContext, useContext, useEffect, useRef, useState } from 'react'

/* Shared journey state: the business name typed in the label studio, the sticker
 * style, and the bottle size the scroll is currently showing. */
const JourneyContext = createContext(null)

export function JourneyProvider({ children }) {
  const [brand, setBrand] = useState('')
  const [sticker, setSticker] = useState('clear')
  const [sizeIdx, setSizeIdx] = useState(2)
  // bumped to replay the print animation even when the name did not change
  const [printTick, setPrintTick] = useState(0)
  const reprint = () => setPrintTick((n) => n + 1)
  return (
    <JourneyContext.Provider value={{ brand, setBrand, sticker, setSticker, sizeIdx, setSizeIdx, printTick, reprint }}>
      {children}
    </JourneyContext.Provider>
  )
}

export const useJourney = () => useContext(JourneyContext)

/* 0..1 progress through a pinned chapter (a tall section whose inner box is sticky). */
export function usePinProgress(ref) {
  const [p, setP] = useState(0)
  const frame = useRef(0)
  useEffect(() => {
    const update = () => {
      frame.current = 0
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const travel = Math.max(1, r.height - innerHeight)
      setP(Math.max(0, Math.min(1, -r.top / travel)))
    }
    const onScroll = () => {
      if (!frame.current) frame.current = requestAnimationFrame(update)
    }
    update()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => {
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame.current)
    }
  }, [ref])
  return p
}

/* Which chapter sits at a given viewport height (for nav colour and the rail). */
export function useChapterAt(fraction) {
  const [state, setState] = useState({ id: 'home', theme: 'light' })
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const line = innerHeight * fraction
      for (const s of document.querySelectorAll('[data-chapter]')) {
        const r = s.getBoundingClientRect()
        if (r.top <= line && r.bottom > line) {
          setState((prev) => (prev.id === s.id ? prev : { id: s.id, theme: s.dataset.theme || 'light' }))
          return
        }
      }
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => {
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [fraction])
  return state
}

export const prefersReducedMotion = () =>
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
