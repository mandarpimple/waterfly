import { useLang } from '../i18n/LanguageContext'
import { site, waLink } from '../data/site'
import Logo from './Logo'
import { InstagramIcon, WhatsAppIcon } from './Icons'

export default function Footer() {
  const { t } = useLang()
  const f = t.footer

  return (
    <footer className="on-dark bg-sea-deep text-white">
      <div className="container-x flex flex-col items-center gap-6 py-10 text-center sm:flex-row sm:justify-between sm:text-left">
        <a href="#home" className="flex items-center gap-3" aria-label="Waterfly, back to top">
          <Logo className="h-11 w-11" />
          <span>
            <span className="block text-xl font-extrabold lowercase tracking-tight">waterfly</span>
            <span className="block text-xs text-white/60">{f.tagline}</span>
          </span>
        </a>
        <div className="flex gap-3">
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram ${site.instagramHandle}`}
            className="flex h-10 w-10 items-center justify-center ring-1 ring-white/25 transition hover:bg-white hover:text-sea"
          >
            <InstagramIcon className="h-5 w-5" />
          </a>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="flex h-10 w-10 items-center justify-center ring-1 ring-white/25 transition hover:bg-white hover:text-sea"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-x py-5 text-center text-xs font-semibold text-white/60">{f.rights}</p>
      </div>
    </footer>
  )
}
