import { useLang } from '../i18n/LanguageContext'
import { site } from '../data/site'
import { useWaHref } from '../journey/parts'
import { InstagramIcon, PhoneIcon, WhatsAppIcon } from './Icons'

export default function Footer() {
  const { t } = useLang()
  const f = t.footer
  const href = useWaHref()
  return (
    <footer className="site-foot">
      <div className="foot-in">
        <div className="foot-brand">
          <img src="/logo.png" alt="" width="56" height="56" />
          <p className="display">{f.tagline}</p>
        </div>
        <ul className="foot-links">
          <li>
            <a href={href} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              WhatsApp
            </a>
          </li>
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
      </div>
      <p className="foot-legal">{f.rights}</p>
    </footer>
  )
}
