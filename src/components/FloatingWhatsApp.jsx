import { useLang } from '../i18n/LanguageContext'
import { waLink } from '../data/site'
import { WhatsAppIcon } from './Icons'

export default function FloatingWhatsApp() {
  const { t } = useLang()
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.floating}
      title={t.floating}
      className="fixed bottom-5 right-5 z-30 hidden h-14 w-14 min-[860px]:flex items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-6px_rgba(37,211,102,0.6)] transition hover:scale-105 sm:bottom-8 sm:right-8"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-pulse-ring" aria-hidden="true" />
      <WhatsAppIcon className="relative h-7 w-7" />
    </a>
  )
}
