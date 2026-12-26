import { useTranslation } from 'react-i18next'
import { useScrollReveal } from '../hooks/useScrollReveal'

const TIMELINE = [
  {
    id: 1,
    itemKey: 'masters',
    institution: 'Tokyo University of Agriculture and Technology',
    short: 'TUAT',
    icon: '🎓',
    color: 'violet',
    statusKey: 'active',
  },
  {
    id: 2,
    itemKey: 'research',
    institution: 'Tokyo University of Agriculture and Technology',
    short: 'TUAT',
    icon: '🔬',
    color: 'cyan',
    statusKey: 'complete',
  },
  {
    id: 3,
    itemKey: 'ruet',
    institution: 'Rajshahi University of Engineering & Technology',
    short: 'RUET',
    icon: '🏛️',
    color: 'teal',
    statusKey: 'complete',
  },
]

const COLOR_MAP = {
  cyan: {
    dot: 'bg-cyan-400 shadow-cyan-400/50',
    border: 'border-cyan-400/20',
    title: 'text-cyan-400',
    tag: 'bg-cyan-400/10 text-cyan-300 border-cyan-400/30',
  },
  violet: {
    dot: 'bg-violet-400 shadow-violet-400/50',
    border: 'border-violet-400/20',
    title: 'text-violet-400',
    tag: 'bg-violet-500/10 text-violet-300 border-violet-500/30',
  },
  teal: {
    dot: 'bg-teal-400 shadow-teal-400/50',
    border: 'border-teal-400/20',
    title: 'text-teal-400',
    tag: 'bg-teal-500/10 text-teal-300 border-teal-500/30',
  },
}

const TAGS = {
  masters: ['Robotics', 'Mechatronics', 'Digital Twin', 'Mobile Manipulators'],
  research: ['Robotics', 'Control Systems', 'TUAT', 'Pre-Master\'s'],
  ruet: ['Mechatronics', 'Robotics', 'Mars Rover', 'AI Systems'],
}

export default function Education() {
  const ref = useScrollReveal()
  const { t } = useTranslation()

  return (
    <section id="education" className="py-32 relative" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy-900/20 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="reveal font-mono text-cyan-400 text-sm uppercase tracking-widest mb-3">
            {t('education.sectionLabel')}
          </p>
          <h2 className="reveal reveal-delay-1 section-title text-white">
            {t('education.title')} <span className="gradient-text">{t('education.titleHighlight')}</span>
          </h2>
          <p className="reveal reveal-delay-2 mt-4 text-slate-400 max-w-xl mx-auto">
            {t('education.subtitle')}
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400/50 via-violet-500/30 to-transparent hidden sm:block" />

            <div className="space-y-8">
              {TIMELINE.map((item, i) => {
                const c = COLOR_MAP[item.color]
                const role = t(`education.items.${item.itemKey}.role`)
                const period = t(`education.items.${item.itemKey}.period`)
                const location = t(`education.items.${item.itemKey}.location`)
                const description = t(`education.items.${item.itemKey}.description`)
                const highlights = t(`education.items.${item.itemKey}.highlights`, { returnObjects: true })
                const statusLabel = t(`education.status.${item.statusKey}`)

                return (
                  <div
                    key={item.id}
                    className={`reveal reveal-delay-${i + 1} relative flex gap-6 sm:gap-8`}
                  >
                    <div className="hidden sm:flex flex-col items-center flex-shrink-0">
                      <div className={`w-12 h-12 rounded-xl ${c.dot} shadow-lg flex items-center justify-center text-xl bg-navy-900 border-2 ${c.border} z-10`}>
                        {item.icon}
                      </div>
                    </div>

                    <div className={`glass-card-hover p-6 flex-1 border ${c.border}`}>
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4 mb-4">
                        <div>
                          <p className={`font-mono text-xs uppercase tracking-wider mb-1 ${c.title}`}>
                            {item.short} · {location}
                          </p>
                          <h3 className="font-display text-lg text-white font-bold">{role}</h3>
                          <p className="text-sm text-slate-400 mt-0.5">{item.institution}</p>
                        </div>
                        <div className="flex sm:flex-col items-center sm:items-end gap-2 flex-shrink-0 whitespace-nowrap">
                          <span className="text-xs font-mono text-slate-500 bg-white/5 px-2 py-1 rounded">
                            {period}
                          </span>
                          <span
                            className={`text-xs px-2 py-0.5 rounded-full font-mono border ${
                              item.statusKey === 'active'
                                ? 'bg-green-400/10 text-green-400 border-green-400/20'
                                : item.statusKey === 'upcoming'
                                ? 'bg-violet-400/10 text-violet-400 border-violet-400/20'
                                : 'bg-slate-400/10 text-slate-400 border-slate-400/20'
                            }`}
                          >
                            {statusLabel}
                          </span>
                        </div>
                      </div>

                      <p className="text-sm text-slate-400 leading-relaxed mb-4">{description}</p>

                      {Array.isArray(highlights) && highlights.length > 0 && (
                        <ul className="space-y-1.5 mb-4">
                          {highlights.map(h => (
                            <li key={h} className="flex items-center gap-2 text-sm text-slate-300">
                              <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${c.dot}`} />
                              {h}
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="flex flex-wrap gap-2">
                        {TAGS[item.itemKey].map(tag => (
                          <span key={tag} className={`tag text-xs ${c.tag}`}>{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
