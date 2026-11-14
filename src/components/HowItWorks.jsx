import { useLang } from '../i18n/LanguageContext'
import { waLink } from '../data/site'
import Reveal from './Reveal'
import Heading from './Heading'
import { SplashSpray } from './Splash'
import { WhatsAppIcon } from './Icons'

/* Photo shown in the circle: a real order from the gallery. */
const photo = '/gallery/12.jpg'

export default function HowItWorks() {
  const { t } = useLang()
  const p = t.process

  return (
    <section id="how-it-works" className="on-dark section relative overflow-hidden bg-sea text-white">
      <SplashSpray className="pointer-events-none absolute -left-16 bottom-0 w-56 sm:w-72" />
      <SplashSpray seed={21} className="pointer-events-none absolute -right-12 -top-6 w-48 -scale-x-100 sm:w-64" />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <Heading light={p.titleLight} bold={p.titleBold} tone="white" />

          <ol className="mt-10 space-y-6">
            {p.steps.map((s, i) => (
              <li key={i} className="flex gap-5">
                <span className="w-10 shrink-0 text-3xl font-light leading-none text-white/60">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-[0.1em]">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/80">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>

          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-line-white mt-10">
            <WhatsAppIcon className="h-4 w-4" />
            {p.cta}
          </a>
        </Reveal>

        <Reveal delay={120} className="flex justify-center">
          <div className="aspect-square w-full max-w-[26rem] overflow-hidden rounded-full border-[6px] border-white/90 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)]">
            <img src={photo} alt={p.imageAlt} loading="lazy" className="h-full w-full object-cover object-[center_78%]" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
