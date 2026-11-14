import { useCallback, useEffect, useState } from 'react'
import { useLang } from '../i18n/LanguageContext'
import { testimonials } from '../data/site'
import Reveal from './Reveal'
import Heading from './Heading'
import { ChevronLeft, ChevronRight } from './Icons'

function Carousel() {
  const { lang, t } = useLang()
  const c = t.testimonials
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = testimonials.length

  const go = useCallback((n) => setIndex((n + count) % count), [count])

  useEffect(() => {
    if (paused) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const id = setInterval(() => setIndex((i) => (i + 1) % count), 6500)
    return () => clearInterval(id)
  }, [paused, count])

  return (
    <Reveal
      className="mx-auto max-w-3xl text-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <Heading light={c.titleLight} bold={c.titleBold} center />

      <div className="relative mt-10 overflow-hidden" aria-roledescription="carousel" aria-live={paused ? 'polite' : 'off'}>
        <div
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {testimonials.map((item, i) => (
            <figure
              key={i}
              className="w-full shrink-0 px-2 sm:px-10"
              aria-hidden={i !== index}
              aria-roledescription="slide"
            >
              <span className="text-6xl font-extrabold leading-none text-sea/30" aria-hidden="true">
                &ldquo;
              </span>
              <blockquote className="mt-2 text-lg font-light leading-relaxed text-slate-700 sm:text-2xl">
                {item.quote[lang] ?? item.quote.en}
              </blockquote>
              <figcaption className="mt-6 text-sm">
                <span className="font-bold uppercase tracking-[0.08em] text-sea">{item.name}</span>
                <span className="text-slate-500"> · {item.business}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="mt-8 flex items-center justify-center gap-5">
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label={c.prev}
          className="flex h-10 w-10 items-center justify-center text-sea ring-1 ring-sea/30 transition hover:bg-sea hover:text-white"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => go(i)}
              aria-label={`${c.goTo} ${i + 1}`}
              aria-current={i === index}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === index ? 'w-8 bg-sea' : 'w-2 bg-sea/20 hover:bg-sea/40'
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label={c.next}
          className="flex h-10 w-10 items-center justify-center text-sea ring-1 ring-sea/30 transition hover:bg-sea hover:text-white"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </Reveal>
  )
}

export default function Testimonials() {
  return (
    <section className="section bg-white">
      <div className="container-x">
        <Carousel />
      </div>
    </section>
  )
}
