import { useCallback, useEffect, useRef, useState } from 'react'
import { useLang } from '../i18n/LanguageContext'
import { bottleSizes, clients, gallery, sampleBrands, site, testimonials } from '../data/site'
import { submitQuote } from '../lib/submitQuote'
import Reveal from '../components/Reveal'
import Lightbox from '../components/Lightbox'
import { CheckIcon, InstagramIcon, PhoneIcon, WhatsAppIcon } from '../components/Icons'
import { prefersReducedMotion, useJourney, usePinProgress } from './JourneyContext'
import { Accent, Slot, useWaHref } from './parts'
import { SIZES } from './sizes'

/* ============================================================ 1 · hero */
export function Hero() {
  const { t } = useLang()
  const h = t.journey.hero
  const href = useWaHref()
  return (
    <section id="home" data-chapter data-theme="light" className="ch tone-home hero">
      <div className="frame">
        <Reveal className="copy">
          <h1 className="display h1">
            <span>{h.lines[0]}</span>
            <span>
              <Accent text={h.lines[1]} accent={h.accent} />
            </span>
          </h1>
          <p className="lede">{h.subtitle}</p>
          <div className="row">
            <a className="btn btn-primary" href="#studio">
              {h.ctaDesign}
            </a>
            <a className="btn btn-ghost" href={href} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              {h.ctaQuote}
            </a>
          </div>
          <span className="cue" aria-hidden="true">
            <i />
            {h.cue}
          </span>
        </Reveal>
        <Slot fallback="/gallery/12.jpg" alt={t.process.imageAlt} />
      </div>
      <div className="clients">
        <p>{t.clients.label}</p>
        <div className="marquee-mask">
          <ul className="marquee">
            {[...clients, ...clients].map((c, i) => (
              <li key={i} aria-hidden={i >= clients.length ? 'true' : undefined}>
                {c.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ============================================================ 2 · pure water */
export function Pure() {
  const { t } = useLang()
  const j = t.journey.pure
  return (
    <section id="pure" data-chapter data-theme="dark" className="ch tone-pure">
      <div className="frame flip">
        <Slot />
        <Reveal className="copy">
          <h2 className="display h2">{j.title}</h2>
          <p className="lede">{t.about.text}</p>
          <p className="body">{j.extra}</p>
        </Reveal>
      </div>
    </section>
  )
}

/* ============================================================ 3 · label studio */
export function Studio() {
  const { t } = useLang()
  const s = t.journey.studio
  const { brand, setBrand, sticker, setSticker, reprint } = useJourney()
  const [draft, setDraft] = useState(brand)
  const timer = useRef(0)

  useEffect(() => setDraft(brand), [brand])

  const commit = (v) => {
    clearTimeout(timer.current)
    if (v.trim() === brand.trim()) reprint()
    setBrand(v)
  }
  const onType = (e) => {
    const v = e.target.value
    setDraft(v)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setBrand(v), 380)
  }

  return (
    <section id="studio" data-chapter data-theme="light" className="ch tone-studio">
      <div className="frame">
        <Reveal className="copy">
          <h2 className="display h2">{s.title}</h2>
          <p className="lede">{s.lede}</p>
          <form
            className="studio-form"
            autoComplete="off"
            onSubmit={(e) => {
              e.preventDefault()
              commit(draft)
            }}
          >
            <label htmlFor="brand-name">{s.label}</label>
            <div className="namebox">
              <input id="brand-name" value={draft} onChange={onType} maxLength={22} placeholder={s.placeholder} spellCheck="false" />
              <button className="btn btn-primary" type="submit">
                {s.print}
              </button>
            </div>
          </form>
          <div className="pickrow" role="group" aria-label={s.sticker}>
            <span>{s.sticker}</span>
            {['clear', 'white', 'blue'].map((k) => (
              <button key={k} type="button" className={`pick swatch-${k}`} aria-pressed={sticker === k} onClick={() => setSticker(k)}>
                <i aria-hidden="true" />
                {s.styles[k]}
              </button>
            ))}
          </div>
          <div className="pickrow" role="group" aria-label={s.tryLabel}>
            <span>{s.tryLabel}</span>
            {sampleBrands.map((n) => (
              <button key={n} type="button" className="pick" aria-pressed={brand === n} onClick={() => commit(n)}>
                {n}
              </button>
            ))}
          </div>
          <p className="note">{s.note}</p>
        </Reveal>
        <Slot fallback="/gallery/13.jpg" alt={gallery.find((g) => g.file === '13.jpg')?.alt} />
      </div>
    </section>
  )
}

/* ============================================================ 4 · sizes (pinned) */
export function Sizes() {
  const { t } = useLang()
  const j = t.journey.sizes
  const { sizeIdx } = useJourney()
  const ref = useRef(null)
  const size = SIZES[sizeIdx]

  const jump = (i) => {
    const el = ref.current
    const top = el.offsetTop + (i / 3) * (el.offsetHeight - innerHeight)
    scrollTo({ top: top + 2, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }

  return (
    <section id="sizes" ref={ref} data-chapter data-pin data-theme="dark" className="ch tone-sizes pin pin-sizes">
      <div className="stick" data-stick>
        <div className="frame">
          <Reveal className="copy">
            <h2 className="display h3">{j.title}</h2>
            <p className="size-read" aria-live="polite">
              <span>{size.n}</span>
              <small>{j.units[size.unit]}</small>
            </p>
            <p className="body">{j.text}</p>
            <div className="pickrow on-dark" role="group" aria-label={j.group}>
              {SIZES.map((s, i) => (
                <button key={s.id} type="button" className="pick" aria-pressed={i === sizeIdx} onClick={() => jump(i)}>
                  {t.sizes[s.id]}
                </button>
              ))}
            </div>
          </Reveal>
          <Slot fallback="/gallery/12.jpg" alt={t.process.imageAlt} />
        </div>
      </div>
    </section>
  )
}

/* ============================================================ 5 · three steps (pinned) */
export function Process() {
  const { t } = useLang()
  const p = t.process
  const ref = useRef(null)
  const progress = usePinProgress(ref)
  const step = Math.min(2, Math.floor(progress * 3))
  const href = useWaHref()

  return (
    <section id="process" ref={ref} data-chapter data-pin data-theme="dark" className="ch tone-process pin pin-process">
      <div className="stick" data-stick>
        <div className="frame flip">
          <Slot />
          <Reveal className="copy">
            <h2 className="display h3">{t.journey.process.title}</h2>
            <ol className="steps">
              {p.steps.map((s, i) => (
                <li key={i} className={i === step ? 'on' : ''} aria-current={i === step ? 'step' : undefined}>
                  <b>{i + 1}</b>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="row">
              <a className="btn btn-white" href={href} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                {p.cta}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ============================================================ 6 · in the wild (pinned, horizontal) */
export function Wild() {
  const { t } = useLang()
  const ref = useRef(null)
  const track = useRef(null)
  const [travel, setTravel] = useState(0)
  const [open, setOpen] = useState(null)
  const progress = usePinProgress(ref)

  useEffect(() => {
    const measure = () => setTravel(Math.max(0, track.current.scrollWidth - innerWidth))
    const ro = new ResizeObserver(measure)
    ro.observe(track.current)
    addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      removeEventListener('resize', measure)
    }
  }, [])

  const nav = useCallback((d) => setOpen((i) => (i + d + gallery.length) % gallery.length), [])
  const close = useCallback(() => setOpen(null), [])

  return (
    <section id="wild" ref={ref} data-chapter data-pin data-theme="light" className="ch tone-wild pin" style={{ height: `calc(100svh + ${travel}px)` }}>
      <div className="stick wild-stick" data-stick>
        <header className="wild-head">
          <h2 className="display h2">{t.journey.wild.title}</h2>
          <p className="lede">{t.gallery.subtitle}</p>
        </header>
        <ul className="track" ref={track} style={{ transform: `translate3d(${-progress * travel}px,0,0)` }}>
          {gallery.map((g, i) => (
            <li key={g.file}>
              <button type="button" onClick={() => setOpen(i)} aria-label={`${t.gallery.open}: ${g.alt}`}>
                <img src={g.src} alt="" width={g.width} height={g.height} loading="lazy" decoding="async" />
                <span>{g.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {open !== null && <Lightbox items={gallery} index={open} onClose={close} onNav={nav} />}
    </section>
  )
}

/* ============================================================ 7 · clients: hover a name, see their bottle */
export function Trust() {
  const { t } = useLang()
  const j = t.journey.trust
  const [peek, setPeek] = useState(null) // { src, x, y }
  const touch = typeof matchMedia !== 'undefined' && matchMedia('(hover: none)').matches

  const show = (c, el, e) => {
    const r = el.getBoundingClientRect()
    setPeek({ src: `/gallery/${c.photo}`, x: e?.clientX ?? r.left + r.width / 2, y: e?.clientY ?? r.top })
  }

  return (
    <section id="trust" data-chapter data-theme="light" className="ch tone-trust">
      <div className="frame solo">
        <Reveal className="copy wide">
          <h2 className="display h2">{j.title}</h2>
          <p className="names" onPointerLeave={() => !touch && setPeek(null)}>
            {clients.map((c, i) => (
              <span key={c.name} className="nm">
                <button
                  type="button"
                  onPointerMove={(e) => !touch && show(c, e.currentTarget, e)}
                  onFocus={(e) => show(c, e.currentTarget)}
                  onBlur={() => setPeek(null)}
                  onClick={(e) => (touch ? (peek?.src.endsWith(c.photo) ? setPeek(null) : show(c, e.currentTarget)) : null)}
                >
                  {c.name}
                </button>
                {i < clients.length - 1 ? <span className="sep" aria-hidden="true" /> : <span className="more"> {j.more}</span>}
              </span>
            ))}
          </p>
          <p className="note">{touch ? j.hintTouch : j.hint}</p>
        </Reveal>
      </div>
      <div className={`peek ${peek ? 'show' : ''}`} style={peek ? { left: `clamp(7.5rem, ${peek.x}px, calc(100vw - 7.5rem))`, top: `max(19rem, ${peek.y}px)` } : undefined} aria-hidden="true">
        {peek && <img src={peek.src} alt="" />}
      </div>
    </section>
  )
}

/* ============================================================ 8 · kind words (placeholders until real quotes arrive) */
export function Words() {
  const { t, lang } = useLang()
  const j = t.journey.words
  return (
    <section id="words" data-chapter data-theme="light" className="ch tone-words">
      <div className="frame solo">
        <Reveal className="copy wide">
          <h2 className="display h2">{j.title}</h2>
          <div className="quotes">
            {testimonials.map((q, i) => (
              <blockquote key={i}>
                <p>{q.quote[lang] ?? q.quote.en}</p>
                <footer>
                  {q.name} · {q.business}
                  {/^placeholder/i.test(q.name) && <span className="ph-flag">{j.placeholder}</span>}
                </footer>
              </blockquote>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ============================================================ 9 · the bottle lands: quote */
const empty = { name: '', business: '', phone: '', size: '', quantity: '', message: '' }

function validate(v) {
  const e = {}
  ;['name', 'business', 'phone', 'size', 'quantity'].forEach((k) => {
    if (!String(v[k]).trim()) e[k] = 'required'
  })
  const digits = v.phone.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '')
  if (!e.phone && !/^[6-9]\d{9}$/.test(digits)) e.phone = 'phone'
  if (!e.quantity && !(Number(v.quantity) > 0)) e.quantity = 'quantity'
  return e
}

function QuoteForm() {
  const { t } = useLang()
  const f = t.contact.form
  const { brand, sizeIdx } = useJourney()
  const [values, setValues] = useState(empty)
  const [touched, setTouched] = useState({})
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  // the studio name and the size last shown on the journey prefill the form until edited
  useEffect(() => {
    if (!touched.business && brand.trim()) setValues((v) => ({ ...v, business: brand.trim() }))
  }, [brand, touched.business])
  useEffect(() => {
    if (!touched.size) setValues((v) => ({ ...v, size: bottleSizes.find((s) => s.id === SIZES[sizeIdx].id)?.value ?? '' }))
  }, [sizeIdx, touched.size])

  const set = (k) => (e) => {
    const next = { ...values, [k]: e.target.value }
    setValues(next)
    setTouched((tt) => ({ ...tt, [k]: true }))
    if (errors[k]) setErrors(validate(next))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length) {
      document.getElementById(`q-${Object.keys(errs)[0]}`)?.focus()
      return
    }
    setStatus('sending')
    try {
      await submitQuote(values)
      setStatus('success')
      setValues(empty)
      setTouched({})
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  const field = (k) => ({
    id: `q-${k}`,
    name: k,
    value: values[k],
    onChange: set(k),
    'aria-invalid': !!errors[k],
    'aria-describedby': errors[k] ? `q-${k}-error` : undefined,
  })
  const Err = ({ k }) =>
    errors[k] ? (
      <span id={`q-${k}-error`} className="err" role="alert">
        {f.errors[errors[k]]}
      </span>
    ) : null

  if (status === 'success') {
    return (
      <div className="form-done" role="status">
        <span className="done-mark">
          <CheckIcon />
        </span>
        <h3>{f.successTitle}</h3>
        <p>{f.successText}</p>
        <button type="button" onClick={() => setStatus('idle')} className="btn btn-ghost">
          {f.again}
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="qform">
      <div className="f">
        <label htmlFor="q-name">{f.name}</label>
        <input type="text" autoComplete="name" {...field('name')} />
        <Err k="name" />
      </div>
      <div className="f">
        <label htmlFor="q-business">{f.business}</label>
        <input type="text" autoComplete="organization" {...field('business')} />
        <Err k="business" />
      </div>
      <div className="f">
        <label htmlFor="q-phone">{f.phone}</label>
        <input type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" {...field('phone')} />
        <Err k="phone" />
      </div>
      <div className="f">
        <label htmlFor="q-size">{f.size}</label>
        <select {...field('size')}>
          <option value="">{f.sizePlaceholder}</option>
          {bottleSizes.map((s) => (
            <option key={s.id} value={s.value}>
              {t.sizes[s.id]}
            </option>
          ))}
        </select>
        <Err k="size" />
      </div>
      <div className="f">
        <label htmlFor="q-quantity">{f.quantity}</label>
        <input type="number" min="1" inputMode="numeric" placeholder={f.quantityPlaceholder} {...field('quantity')} />
        <Err k="quantity" />
      </div>
      <div className="f">
        <label htmlFor="q-message">{f.message}</label>
        <input type="text" placeholder={f.messagePlaceholder} {...field('message')} />
      </div>
      {status === 'error' && (
        <p className="err full" role="alert">
          {f.failed}
        </p>
      )}
      <div className="full">
        <button type="submit" disabled={status === 'sending'} className="btn btn-white btn-block">
          <WhatsAppIcon />
          {status === 'sending' ? f.sending : f.submit}
        </button>
      </div>
    </form>
  )
}

export function Quote() {
  const { t } = useLang()
  const j = t.journey.quote
  const { brand } = useJourney()
  const name = brand.trim() || j.you
  const [a, b] = j.title.split('{name}')
  return (
    <section id="quote" data-chapter data-theme="dark" className="ch tone-quote">
      <div className="frame">
        <Reveal className="copy">
          <h2 className="display h2">
            {a}
            <em>{name}</em>
            {b}
          </h2>
          <p className="lede">{t.contact.subtitle}</p>
          <QuoteForm />
          <ul className="contact-row">
            <li>
              <a href={site.phoneHref}>
                <PhoneIcon />
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
                <InstagramIcon />
                {site.instagramHandle}
              </a>
            </li>
          </ul>
        </Reveal>
        <Slot fallback="/gallery/11.jpg" alt={gallery.find((g) => g.file === '11.jpg')?.alt} />
      </div>
    </section>
  )
}
