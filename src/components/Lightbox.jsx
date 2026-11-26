import { useEffect, useRef } from 'react'
import { useLang } from '../i18n/LanguageContext'
import { ChevronLeft, ChevronRight, CloseIcon } from './Icons'

/* Full-screen photo viewer: Esc closes, arrows and swipes navigate, focus stays inside. */
export default function Lightbox({ items, index, onClose, onNav }) {
  const { t } = useLang()
  const g = t.gallery
  const closeRef = useRef(null)
  const touch = useRef(null)
  const item = items[index]

  useEffect(() => {
    const prevFocus = document.activeElement
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      prevFocus?.focus?.({ preventScroll: true })
    }
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNav(1)
      if (e.key === 'ArrowLeft') onNav(-1)
      if (e.key === 'Tab') {
        const nodes = document.querySelectorAll('#lightbox button')
        const first = nodes[0]
        const last = nodes[nodes.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose, onNav])

  const stop = (fn) => (e) => {
    e.stopPropagation()
    fn()
  }

  return (
    <div
      id="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.alt}
      className="lightbox"
      onClick={onClose}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current == null) return
        const dx = e.changedTouches[0].clientX - touch.current
        if (Math.abs(dx) > 50) onNav(dx < 0 ? 1 : -1)
        touch.current = null
      }}
    >
      <button ref={closeRef} type="button" onClick={onClose} aria-label={g.close} className="lb-btn lb-close">
        <CloseIcon />
      </button>
      <button type="button" onClick={stop(() => onNav(-1))} aria-label={g.prev} className="lb-btn lb-prev">
        <ChevronLeft />
      </button>
      <figure onClick={(e) => e.stopPropagation()}>
        <img key={item.full} src={item.full} alt={item.alt} />
        <figcaption>
          {item.name} · {index + 1} {g.of} {items.length}
        </figcaption>
      </figure>
      <button type="button" onClick={stop(() => onNav(1))} aria-label={g.next} className="lb-btn lb-next">
        <ChevronRight />
      </button>
    </div>
  )
}
