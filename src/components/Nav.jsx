import { useLang } from '../i18n/LanguageContext'
import { languages } from '../i18n/translations'
import { useChapterAt } from '../journey/JourneyContext'
import { useWaHref } from '../journey/parts'
import { WhatsAppIcon } from './Icons'

function LanguageToggle() {
  const { lang, setLang, t } = useLang()
  return (
    <div className="lang" role="group" aria-label={t.nav.language}>
      {languages.map((l) => (
        <button key={l.code} type="button" lang={l.htmlLang} aria-pressed={l.code === lang} aria-label={l.name} onClick={() => setLang(l.code)}>
          {l.label}
        </button>
      ))}
    </div>
  )
}

/* Top bar: takes the colour of the chapter scrolling beneath it. */
export default function Nav() {
  const { t } = useLang()
  const { id, theme } = useChapterAt(0.045)
  const href = useWaHref()
  return (
    <header className={`nav tone-${id}`} data-theme={theme}>
      <a className="brand" href="#home" aria-label="Waterfly, back to top">
        <img src="/logo.png" alt="" width="40" height="40" />
        <span>waterfly</span>
      </a>
      <div className="nav-r">
        <LanguageToggle />
        <a className="btn btn-primary btn-sm" href={href} target="_blank" rel="noopener noreferrer" aria-label={t.nav.quote}>
          <WhatsAppIcon />
          <span className="nav-quote-text">{t.nav.quote}</span>
        </a>
      </div>
    </header>
  )
}
