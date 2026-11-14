import { useLang } from '../i18n/LanguageContext'
import { clients } from '../data/site'

function Client({ client, hidden }) {
  return (
    <li className="flex shrink-0 items-center px-8 sm:px-12" aria-hidden={hidden || undefined}>
      {client.logo ? (
        <img
          src={client.logo}
          alt={hidden ? '' : client.name}
          loading="lazy"
          className="h-10 w-auto object-contain opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0"
        />
      ) : (
        <span className="whitespace-nowrap text-sm font-extrabold uppercase tracking-[0.14em] text-slate-400 transition hover:text-sea">
          {client.name}
        </span>
      )}
    </li>
  )
}

/* Auto-scrolling client band under the hero (pauses on hover). */
export default function ClientStrip() {
  const { t } = useLang()

  return (
    <section id="customers" className="border-b border-slate-100 bg-white py-8 sm:py-10" aria-label={t.clients.label}>
      <p className="text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-sea">{t.clients.label}</p>
      <div className="group relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
        <ul className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
          {clients.map((c, i) => (
            <Client key={`a${i}`} client={c} />
          ))}
          {clients.map((c, i) => (
            <Client key={`b${i}`} client={c} hidden />
          ))}
        </ul>
      </div>
    </section>
  )
}
