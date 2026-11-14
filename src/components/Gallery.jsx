import { useCallback, useEffect, useRef, useState } from 'react'
import { useLang } from '../i18n/LanguageContext'
import { gallery } from '../data/site'
import Reveal from './Reveal'
import Heading from './Heading'
import { ChevronLeft, ChevronRight, CloseIcon } from './Icons'

function Lightbox({ index, onClose, onNav }) {
  const { t } = useLang()
  const g = t.gallery
  const closeRef = useRef(null)
  const touch = useRef(null)
  const item = gallery[index]

  useEffect(() => {
    const prevFocus = document.activeElement
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      prevFocus?.focus?.()
    }
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNav(1)
      if (e.key === 'ArrowLeft') onNav(-1)
      if (e.key === 'Tab') {
        // keep focus inside the dialog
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

  const onTouchStart = (e) => {
    touch.current = e.touches[0].clientX
  }
  const onTouchEnd = (e) => {
    if (touch.current == null) return
    const dx = e.changedTouches[0].clientX - touch.current
    if (Math.abs(dx) > 50) onNav(dx < 0 ? 1 : -1)
    touch.current = null
  }

  return (
    <div
      id="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.alt}
      className="fixed inset-0 z-50 flex items-center justify-center bg-sea-deep/95 backdrop-blur-sm"
      onClick={onClose}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label={g.close}
        className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
      >
        <CloseIcon className="h-6 w-6" />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onNav(-1)
        }}
        aria-label={g.prev}
        className="absolute left-3 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white hover:text-sea sm:flex"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>

      <figure className="flex max-h-full flex-col items-center px-4 sm:px-20" onClick={(e) => e.stopPropagation()}>
        <img
          key={item.full}
          src={item.full}
          alt={item.alt}
          className="max-h-[80vh] max-w-full object-contain shadow-2xl"
        />
        <figcaption className="mt-4 text-sm text-white/60">
          {index + 1} {g.of} {gallery.length}
        </figcaption>
      </figure>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onNav(1)
        }}
        aria-label={g.next}
        className="absolute right-3 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white hover:text-sea sm:flex"
      >
        <ChevronRight className="h-6 w-6" />
      </button>
    </div>
  )
}

export default function Gallery() {
  const { t } = useLang()
  const g = t.gallery
  const [open, setOpen] = useState(null)

  const nav = useCallback((dir) => setOpen((i) => (i + dir + gallery.length) % gallery.length), [])
  const close = useCallback(() => setOpen(null), [])

  return (
    <section id="gallery" className="section relative bg-mist">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl">
          <Heading light={g.titleLight} bold={g.titleBold} center />
          <p className="mt-6 text-center text-sm text-slate-600 sm:text-base">{g.subtitle}</p>
        </Reveal>

        {/* Masonry: 2 columns on mobile, 3 on tablet, 4 on desktop */}
        <ul className="mt-14 columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4">
          {gallery.map((img, i) => (
            <li key={img.src} className="mb-3 break-inside-avoid sm:mb-4">
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`${g.open}: ${img.alt}`}
                className="group relative block w-full overflow-hidden bg-white"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full transition duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-sea/50 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {open !== null && <Lightbox index={open} onClose={close} onNav={nav} />}
    </section>
  )
}
