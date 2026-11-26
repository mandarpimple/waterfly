import { useEffect, useRef } from 'react'
import { useLang } from '../i18n/LanguageContext'
import { useChapterAt } from '../journey/JourneyContext'

const CHAPTERS = ['home', 'pure', 'studio', 'sizes', 'process', 'wild', 'trust', 'quote']

/* Journey rail: a slim water gauge that fills as you scroll, naming the current chapter.
 * Hover or focus it to see (and jump to) every chapter. Desktop only. */
export default function Rail() {
  const { t } = useLang()
  const { id, theme } = useChapterAt(0.5)
  const fill = useRef(null)
  const current = id === 'words' ? 'trust' : id

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - innerHeight
      fill.current?.style.setProperty('--fill', `${((scrollY / Math.max(1, max)) * 100).toFixed(2)}%`)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className="rail" data-theme={theme} aria-label={t.journey.railLabel}>
      <ol>
        {CHAPTERS.map((c) => (
          <li key={c}>
            <a href={`#${c}`} aria-current={c === current ? 'step' : undefined}>
              {t.journey.rail[c]}
            </a>
          </li>
        ))}
      </ol>
      <div className="gauge" aria-hidden="true">
        <i ref={fill} />
      </div>
    </nav>
  )
}
