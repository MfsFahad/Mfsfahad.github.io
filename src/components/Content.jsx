import { useTranslation } from 'react-i18next'
import { useScrollReveal } from '../hooks/useScrollReveal'

const CHANNEL_URL = 'https://www.youtube.com/channel/UC9yrFk9tQNfgDz9byaZMzDw'

const CARD_GRADIENTS = [
  'from-red-900/50 via-red-800/20 to-navy-950',
  'from-orange-900/50 via-orange-800/20 to-navy-950',
  'from-pink-900/50 via-pink-800/20 to-navy-950',
]

function VideoCard({ title, description, gradient, index }) {
  return (
    <div className={`reveal reveal-delay-${index + 1} glass-card overflow-hidden group hover:border-red-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-red-500/5`}>
      {/* Placeholder thumbnail */}
      <div className={`relative w-full aspect-video bg-gradient-to-br ${gradient} flex items-center justify-center overflow-hidden`}>
        <div className="w-16 h-16 rounded-full bg-black/30 backdrop-blur-sm border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-red-600/80 transition-all duration-300">
          <svg className="w-7 h-7 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
        <span className="absolute top-3 right-3 bg-black/50 text-white/70 text-xs font-mono px-2 py-0.5 rounded">
          Coming Soon
        </span>
      </div>

      {/* Card body */}
      <div className="p-5">
        <h3 className="font-display text-white font-bold text-base mb-2 group-hover:text-red-300 transition-colors leading-snug">
          {title}
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-4">{description}</p>
        <a
          href={CHANNEL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-red-400 hover:text-red-300 font-medium transition-colors"
        >
          <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
            <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
          </svg>
          Watch on YouTube
        </a>
      </div>
    </div>
  )
}

export default function Content() {
  const ref = useScrollReveal()
  const { t } = useTranslation()
  const videos = t('content.videos', { returnObjects: true })

  return (
    <section id="content" className="py-32 relative" ref={ref}>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-12">
          <p className="reveal font-mono text-red-400 text-sm uppercase tracking-widest mb-3">
            {t('content.sectionLabel')}
          </p>
          <h2 className="reveal reveal-delay-1 section-title text-white">
            {t('content.title')} <span className="text-red-400">{t('content.titleHighlight')}</span>
          </h2>
          <p className="reveal reveal-delay-2 mt-4 text-slate-400 max-w-xl mx-auto">
            {t('content.subtitle')}
          </p>
        </div>

        {/* Channel banner */}
        <div className="reveal mb-10 glass-card p-5 sm:p-6 border border-red-500/20 hover:border-red-500/30 transition-colors">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-red-600/20">
                <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">Fahad's JapanXP</h3>
                <p className="text-slate-400 text-sm mt-0.5">{t('content.channelDesc')}</p>
              </div>
            </div>
            <a
              href={CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-sm font-semibold transition-colors shadow-lg shadow-red-600/20"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              {t('content.watchChannel')}
            </a>
          </div>
        </div>

        {/* Video cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.isArray(videos) && videos.map((video, i) => (
            <VideoCard
              key={i}
              title={video.title}
              description={video.description}
              gradient={CARD_GRADIENTS[i % CARD_GRADIENTS.length]}
              index={i}
            />
          ))}
        </div>

      </div>
    </section>
  )
}
