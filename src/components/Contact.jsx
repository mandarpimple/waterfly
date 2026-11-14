import { useState } from 'react'
import { useLang } from '../i18n/LanguageContext'
import { bottleSizes, site, waLink } from '../data/site'
import { submitQuote } from '../lib/submitQuote'
import Reveal from './Reveal'
import Heading from './Heading'
import { CheckIcon, InstagramIcon, PhoneIcon, PinIcon, WhatsAppIcon } from './Icons'

const selectArrow = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#1677C2" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>',
)}")`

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

function Field({ id, label, error, errorText, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-red-600" role="alert">
          {errorText}
        </p>
      )}
    </div>
  )
}

function QuoteForm() {
  const { t } = useLang()
  const f = t.contact.form
  const sizeLabels = t.sizes
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const set = (k) => (e) => {
    const next = { ...values, [k]: e.target.value }
    setValues(next)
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
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  const props = (k) => ({
    id: `q-${k}`,
    name: k,
    value: values[k],
    onChange: set(k),
    'aria-invalid': !!errors[k],
    'aria-describedby': errors[k] ? `q-${k}-error` : undefined,
    className: `input ${errors[k] ? '!border-red-500' : ''}`,
  })

  if (status === 'success') {
    return (
      <div className="flex min-h-[28rem] flex-col items-center justify-center text-center" role="status">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-sea text-white">
          <CheckIcon className="h-8 w-8" />
        </span>
        <h3 className="mt-6 text-2xl font-extrabold uppercase text-sea">{f.successTitle}</h3>
        <p className="mt-3 max-w-sm text-slate-600">{f.successText}</p>
        <button type="button" onClick={() => setStatus('idle')} className="btn-line mt-8">
          {f.again}
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <h3 className="text-lg font-extrabold uppercase tracking-[0.06em] text-sea">{f.title}</h3>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="q-name" label={f.name} error={errors.name} errorText={f.errors[errors.name]}>
          <input type="text" autoComplete="name" {...props('name')} />
        </Field>
        <Field id="q-business" label={f.business} error={errors.business} errorText={f.errors[errors.business]}>
          <input type="text" autoComplete="organization" {...props('business')} />
        </Field>
        <Field id="q-phone" label={f.phone} error={errors.phone} errorText={f.errors[errors.phone]}>
          <input type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" {...props('phone')} />
        </Field>
        <Field id="q-size" label={f.size} error={errors.size} errorText={f.errors[errors.size]}>
          <select
            {...props('size')}
            className={`${props('size').className} appearance-none bg-no-repeat pr-10`}
            style={{ backgroundImage: selectArrow, backgroundSize: '18px', backgroundPosition: 'right 1rem center' }}
          >
            <option value="">
              {f.sizePlaceholder}
            </option>
            {bottleSizes.map((s) => (
              <option key={s.id} value={s.value}>
                {sizeLabels[s.id]}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <Field id="q-quantity" label={f.quantity} error={errors.quantity} errorText={f.errors[errors.quantity]}>
        <input type="number" min="1" inputMode="numeric" placeholder={f.quantityPlaceholder} {...props('quantity')} />
      </Field>
      <Field id="q-message" label={f.message}>
        <textarea rows={4} placeholder={f.messagePlaceholder} {...props('message')} className="input resize-none" />
      </Field>
      {status === 'error' && (
        <p className="text-sm text-red-600" role="alert">
          {f.failed}
        </p>
      )}
      <button type="submit" disabled={status === 'sending'} className="btn-solid w-full !py-4 disabled:opacity-60">
        {status === 'sending' ? f.sending : f.submit}
      </button>
    </form>
  )
}

export default function Contact() {
  const { t } = useLang()
  const c = t.contact

  const details = [
    { icon: PhoneIcon, label: c.phone, value: site.phoneDisplay, href: site.phoneHref },
    { icon: InstagramIcon, label: c.instagram, value: site.instagramHandle, href: site.instagramUrl, external: true },
    { icon: PinIcon, label: c.address, value: c.addressValue },
  ]

  return (
    <section id="contact" className="on-dark section relative overflow-hidden bg-sea text-white">
      <div className="container-x relative grid gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <Heading light={c.titleLight} bold={c.titleBold} tone="white" />
          <p className="mt-6 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">{c.subtitle}</p>

          <ul className="mt-10 space-y-5">
            {details.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label} className="flex items-center gap-4">
                <Icon className="h-5 w-5 shrink-0" />
                <span className="sr-only">{label}: </span>
                {href ? (
                  <a
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="text-sm font-semibold transition hover:text-white/75"
                  >
                    {value}
                  </a>
                ) : (
                  <span className="text-sm font-semibold">{value}</span>
                )}
              </li>
            ))}
          </ul>

          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-white mt-10">
            <WhatsAppIcon className="h-4 w-4" />
            {c.whatsapp}
          </a>
        </Reveal>

        <Reveal delay={120} className="on-light bg-white p-6 text-slate-700 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.4)] sm:p-10">
          <QuoteForm />
        </Reveal>
      </div>
    </section>
  )
}
