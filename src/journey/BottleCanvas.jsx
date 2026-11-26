import { useEffect, useRef } from 'react'
import { prefersReducedMotion, useJourney } from './JourneyContext'

const hasWebGL = () => {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

/* Fixed full-screen canvas for the 3D bottle. Three.js loads after first paint,
 * so the hero copy never waits on it. Without WebGL the page falls back to
 * the real bottle photos placed in each bottle slot (see .no-gl in index.css). */
export default function BottleCanvas() {
  const ref = useRef(null)
  const scene = useRef(null)
  const { brand, sticker, setSizeIdx, printTick } = useJourney()
  const first = useRef(true)
  const latest = useRef({ brand, sticker })
  latest.current = { brand, sticker }

  useEffect(() => {
    const root = document.documentElement
    if (!hasWebGL()) {
      root.classList.add('no-gl')
      return
    }
    let disposed = false
    import('./scene.js')
      .then(({ createBottleScene }) => {
        if (disposed || !ref.current) return
        const s = createBottleScene(ref.current, { reduce: prefersReducedMotion(), onSize: setSizeIdx })
        // catch up with anything typed while three.js was loading
        if (latest.current.sticker !== 'clear') s.setSticker(latest.current.sticker)
        s.setBrand(latest.current.brand, false)
        scene.current = s
        root.classList.add('gl-on')
      })
      .catch((err) => {
        console.error('[Waterfly] 3D bottle failed to start', err)
        root.classList.add('no-gl')
      })
    return () => {
      disposed = true
      scene.current?.destroy()
      scene.current = null
    }
  }, [setSizeIdx])

  useEffect(() => {
    scene.current?.setBrand(brand, !first.current)
    first.current = false
  }, [brand, printTick])

  useEffect(() => {
    scene.current?.setSticker(sticker)
  }, [sticker])

  return <canvas ref={ref} id="gl" aria-hidden="true" />
}
