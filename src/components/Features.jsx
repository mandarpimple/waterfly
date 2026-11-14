import { useLang } from '../i18n/LanguageContext'
import Reveal from './Reveal'
import Heading from './Heading'
import ProductBottle from './ProductBottle'
import { BottleIcon, DropletIcon, ShieldIcon, TagIcon, TruckIcon } from './Icons'

const icons = {
  custom: TagIcon,
  purity: DropletIcon,
  quality: ShieldIcon,
  sizes: BottleIcon,
  delivery: TruckIcon,
}

export default function Features() {
  const { t } = useLang()
  const f = t.features

  return (
    <section id="why" className="section bg-white">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
        <Reveal className="flex justify-center">
          <ProductBottle
            brand="YOUR CAFE"
            tagline="CUSTOM LABEL BY WATERFLY"
            className="h-[22rem] w-auto drop-shadow-[0_24px_30px_rgba(11,63,107,0.2)] sm:h-[30rem]"
          />
        </Reveal>

        <Reveal delay={100}>
          <Heading light={f.titleLight} bold={f.titleBold} />
          <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {f.items.map((item) => {
              const Icon = icons[item.key]
              return (
                <li key={item.key} className="flex gap-4">
                  <Icon className="mt-0.5 h-6 w-6 shrink-0 text-sea" />
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-[0.08em] text-sea">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
