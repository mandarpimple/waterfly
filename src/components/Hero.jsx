import { useLang } from '../i18n/LanguageContext'
import { waLink } from '../data/site'
import ProductBottle from './ProductBottle'

/* Split hero: copy on white (left), blue panel with the giant wordmark (right),
 * and a branded bottle bursting out of a splash right on the seam. */
export default function Hero() {
  const { t } = useLang()
  const h = t.hero

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white pt-28 pb-[27rem] sm:pb-[30rem] lg:flex lg:h-[100svh] lg:max-h-[880px] lg:min-h-[640px] lg:items-center lg:py-0"
    >
      {/* blue panel: bottom band on mobile, right half on desktop */}
      <div className="absolute inset-x-0 bottom-0 h-[17rem] bg-sea sm:h-[19rem] lg:inset-y-0 lg:left-1/2 lg:h-auto" aria-hidden="true" />

      {/* giant wordmark */}
      <p
        className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 select-none text-[4.5rem] font-extrabold lowercase leading-none tracking-[-0.05em] text-white/95 sm:text-[6rem] lg:bottom-auto lg:left-[calc(50%+7vw)] lg:top-1/2 lg:-translate-x-0 lg:-translate-y-1/2 lg:text-[min(9.5vw,9rem)]"
        aria-hidden="true"
      >
        waterfly
      </p>

      {/* photo splash at the bottle's base. Kept outside the bottle wrapper: that wrapper's
          transform would isolate it, and multiply needs to blend with the white/blue panels
          so the photo's white background disappears on both halves. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[5.5rem] h-[21rem] sm:bottom-[6.5rem] sm:h-[24rem] lg:bottom-[4%] lg:h-[84%]" aria-hidden="true">
        <img
          src="/images/splash.png"
          alt=""
          width="729"
          height="576"
          className="absolute bottom-0 left-1/2 h-[85%] w-auto max-w-none -translate-x-1/2 translate-y-[30%] mix-blend-multiply [mask-image:linear-gradient(to_bottom,#000_70%,transparent_95%)]"
        />
      </div>

      {/* bottle on the seam */}
      <div className="pointer-events-none absolute bottom-[5.5rem] left-1/2 h-[21rem] -translate-x-1/2 sm:bottom-[6.5rem] sm:h-[24rem] lg:bottom-[4%] lg:h-[84%]">
        <ProductBottle className="bottle-float relative h-full w-auto drop-shadow-[0_24px_30px_rgba(11,63,107,0.25)]" />
      </div>

      <div className="container-x relative">
        <div className="max-w-md lg:max-w-[calc(50%-8rem)]">
          <h1 className="text-[2.6rem] font-extrabold uppercase leading-[1.05] tracking-tight text-sea sm:text-6xl lg:text-[3.4rem]">
            {h.titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-slate-600 sm:text-base">{h.subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-solid min-w-[9rem]">
              {h.ctaQuote}
            </a>
            <a href="#gallery" className="btn-line min-w-[9rem]">
              {h.ctaWork}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
