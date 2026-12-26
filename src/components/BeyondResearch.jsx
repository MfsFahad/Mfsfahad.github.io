import { lazy, Suspense } from 'react'
import { useTranslation } from 'react-i18next'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { TRAVELS } from '../travels'

// Shown in place of the map if its file cannot load, for example when the connection is weak
// or the site was updated while the page was open. Without it, the whole site would go blank.
function MapError() {
  const { t } = useTranslation()
  return (
    <div data-map-error className="aspect-[1.1] sm:aspect-[2] rounded-2xl bg-navy-900 border border-white/10 flex flex-col items-center justify-center gap-4 p-6 text-center">
      <p className="text-slate-300">{t('beyond.travelError')}</p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="px-4 py-2 rounded-lg border border-cyan-400/50 text-cyan-400 text-sm font-semibold hover:bg-cyan-400/10 transition-colors"
      >
        {t('beyond.travelReload')}
      </button>
    </div>
  )
}

// Loaded only on this page, because the map data is large
const TravelMap = lazy(() => import('./TravelMap').catch(() => ({ default: MapError })))

const CHANNEL_URL = 'https://www.youtube.com/channel/UC9yrFk9tQNfgDz9byaZMzDw'

// To change a video, replace its id (the part after "v=" in the YouTube link) and title
const VIDEOS = [
  { id: 'T-xxhlVW2Ck', title: 'R34 GT-R Unboxing: Tomica Premium V-Spec II Nür 2002' },
  { id: 'qxal__iHn5U', title: 'MINI GT 743 Liberty Walk Nissan Silvia S15: Full Unboxing & Details' },
  { id: 'O9eqw05Ptes', title: 'Tokyo Car Culture Hits Different: A-PIT Super Autobacs' },
]

export default function BeyondResearch() {
  const ref = useScrollReveal()
  const { t } = useTranslation()

  return (
    <section id="beyond-research" className="py-32 relative" ref={ref}>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="reveal font-mono text-cyan-400 text-sm uppercase tracking-widest mb-3">
            {t('beyond.sectionLabel')}
          </p>
          <h2 className="reveal reveal-delay-1 section-title text-white">
            {t('beyond.title')} <span className="gradient-text">{t('beyond.titleHighlight')}</span>
          </h2>
          <p className="reveal reveal-delay-2 mt-4 text-slate-400 max-w-xl mx-auto">{t('beyond.subtitle')}</p>
        </div>

        {/* Diecast models and YouTube */}
        <div className="reveal flex flex-wrap items-end justify-between gap-4 mb-6">
          <div className="max-w-2xl">
            <h3 className="font-display text-xl text-white font-bold mb-2">🏎️ {t('beyond.diecastTitle')}</h3>
            <p className="text-slate-400 leading-relaxed">{t('beyond.diecastText')}</p>
          </div>
          <a
            href={CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-sm font-semibold transition-colors"
          >
            {t('beyond.watchChannel')} ↗
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {VIDEOS.map(({ id, title }) => (
            <a
              key={id}
              href={`https://www.youtube.com/watch?v=${id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="reveal glass-card-hover overflow-hidden"
            >
              <img
                src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
                alt=""
                loading="lazy"
                className="w-full aspect-video object-cover bg-navy-800"
              />
              <h4 className="p-5 text-white font-semibold leading-snug">{title}</h4>
            </a>
          ))}
        </div>

        {/* Travel map */}
        <div className="reveal mt-14">
          <h3 className="font-display text-xl text-white font-bold mb-2">✈️ {t('beyond.travelTitle')}</h3>
          <p className="text-slate-400 leading-relaxed mb-5">
            {t('beyond.travelText', { countries: TRAVELS.length, places: TRAVELS.flatMap(c => c.places).length })}
          </p>
          <Suspense fallback={<div className="aspect-[1.1] sm:aspect-[2] rounded-2xl bg-navy-900" />}>
            <TravelMap />
          </Suspense>
        </div>

        {/* Mentoring */}
        <div className="reveal glass-card p-6 mt-10">
          <h3 className="font-display text-xl text-white font-bold mb-2">🎓 {t('beyond.mentoringTitle')}</h3>
          <p className="text-slate-400 leading-relaxed">{t('beyond.mentoringText')}</p>
        </div>
      </div>
    </section>
  )
}
