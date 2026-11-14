import { useLang } from '../i18n/LanguageContext'
import Reveal from './Reveal'
import Heading from './Heading'
import ProductBottle from './ProductBottle'
import { SplashWave } from './Splash'

export default function About() {
  const { t } = useLang()
  const a = t.about

  return (
    <section id="about" className="relative overflow-hidden bg-mist pt-20 pb-32 sm:pt-24 sm:pb-40 lg:pb-44">
      {/* wave running along the foot of the section, behind and around the bottle */}
      <SplashWave className="pointer-events-none absolute inset-x-0 bottom-0 h-48 w-full sm:h-64 lg:h-72" />

      <div className="container-x relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="order-2 flex justify-center lg:order-1">
          <ProductBottle className="h-[24rem] w-auto translate-y-10 rotate-[-4deg] lg:translate-y-24 drop-shadow-[0_24px_30px_rgba(11,63,107,0.2)] sm:h-[30rem] lg:h-[34rem]" />
        </Reveal>

        <Reveal delay={100} className="order-1 lg:order-2">
          <Heading light={a.titleLight} bold={a.titleBold} />
          <p className="mt-8 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">{a.text}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#how-it-works" className="btn-solid">
              {a.ctaPrimary}
            </a>
            <a href="#gallery" className="btn-line">
              {a.ctaSecondary}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
