import { useEffect, useState } from 'react'
import { useLang } from '../i18n/LanguageContext'
import { languages } from '../i18n/translations'
import { site, waLink } from '../data/site'
import Logo from './Logo'
import { CloseIcon, InstagramIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from './Icons'

const links = ['home', 'about', 'process', 'gallery', 'contact']
const anchor = (id) => (id === 'process' ? '#how-it-works' : `#${id}`)

/* `onBlue`: drawn over the blue half of the hero (white controls). */
function LanguageToggle({ onBlue }) {
  const { lang, setLang, t } = useLang()
  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={`flex items-center p-0.5 text-xs ring-1 ${onBlue ? 'ring-white/40' : 'ring-sea/25'}`}
    >
      {languages.map((l) => {
        const active = l.code === lang
        return (
          <button
            key={l.code}
            type="button"
            lang={l.htmlLang}
            aria-pressed={active}
            aria-label={l.name}
            onClick={() => setLang(l.code)}
            className={`px-2.5 py-1 font-semibold transition ${
              active
                ? onBlue
                  ? 'bg-white text-sea'
                  : 'bg-sea text-white'
                : onBlue
                  ? 'text-white/80 hover:text-white'
                  : 'text-sea/70 hover:text-sea'
            }`}
          >
            {l.label}
          </button>
        )
      })}
    </div>
  )
}

export default function Navbar() {
  const { t } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    // underline the link of the section currently under the navbar
    const sections = links.map((id) => document.querySelector(anchor(id))).filter(Boolean)
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const line = window.scrollY + window.innerHeight * 0.35
      let current = 'home'
      sections.forEach((el, i) => {
        if (el.offsetTop <= line) current = links[i]
      })
      // the last section may be too short to reach the line: count the page bottom as it
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = links[links.length - 1]
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const solid = scrolled || open
  // At the top of the page on desktop, the right side of the bar sits on the blue hero panel.
  const onBlue = !solid

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition duration-300 ${
        solid ? 'bg-white shadow-[0_2px_20px_-8px_rgba(11,63,107,0.25)]' : 'bg-transparent'
      }`}
    >
      {/* utility row (desktop, top of page only) */}
      <div
        className={`hidden overflow-hidden transition-all duration-300 lg:block ${solid ? 'max-h-0 opacity-0' : 'max-h-12 opacity-100'}`}
        inert={solid ? '' : undefined}
      >
        <div className="container-x flex items-center justify-end gap-6 pt-4 text-xs font-semibold text-white">
          <a href={site.phoneHref} className="flex items-center gap-2 hover:text-white/80">
            <PhoneIcon className="h-4 w-4" />
            {site.phoneDisplay}
          </a>
          <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label={`Instagram ${site.instagramHandle}`} className="hover:text-white/80">
            <InstagramIcon className="h-4 w-4" />
          </a>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="hover:text-white/80">
            <WhatsAppIcon className="h-4 w-4" />
          </a>
          <LanguageToggle onBlue />
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-white !px-3 !py-1.5 !text-[11px]">
            {t.nav.quote}
          </a>
        </div>
      </div>

      <nav className="container-x flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]" aria-label="Main">
        <a href="#home" className="flex items-center gap-2.5" aria-label="Waterfly, home">
          <Logo className="h-10 w-10" />
          <span className="text-xl font-extrabold lowercase tracking-tight text-sea">waterfly</span>
        </a>

        <div className="hidden items-center gap-6 lg:flex">
          <ul className="flex items-center gap-6">
            {links.map((id) => (
              <li key={id}>
                <a
                  href={anchor(id)}
                  aria-current={active === id ? 'true' : undefined}
                  className={`group relative py-2 text-xs font-semibold uppercase tracking-[0.12em] transition ${
                    onBlue ? 'text-white' : active === id ? 'text-sea' : 'text-slate-600 hover:text-sea'
                  }`}
                >
                  {t.nav[id]}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-0.5 transition-all duration-300 group-hover:w-full ${
                      active === id ? 'w-full' : 'w-0'
                    } ${onBlue ? 'bg-white' : 'bg-sea'}`}
                  />
                </a>
              </li>
            ))}
          </ul>
          {solid && (
            <>
              <LanguageToggle />
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-solid !px-4 !py-2.5">
                {t.nav.quote}
              </a>
            </>
          )}
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center text-sea lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-slate-100 bg-white transition-[max-height,opacity] duration-300 lg:hidden ${
          open ? 'max-h-[calc(100dvh-4rem)] opacity-100' : 'pointer-events-none max-h-0 opacity-0'
        }`}
        inert={open ? undefined : ''}
      >
        <ul className="container-x flex flex-col py-4">
          {links.map((id) => (
            <li key={id}>
              <a
                href={anchor(id)}
                onClick={() => setOpen(false)}
                className="block border-b border-slate-100 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-sea"
              >
                {t.nav[id]}
              </a>
            </li>
          ))}
          <li className="flex flex-wrap items-center justify-between gap-4 pt-6 pb-2">
            <LanguageToggle />
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-solid">
              <WhatsAppIcon className="h-4 w-4" />
              {t.nav.quote}
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
