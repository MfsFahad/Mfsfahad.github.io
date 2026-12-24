import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useScrollReveal } from '../hooks/useScrollReveal'

const PROJECT_DATA = [
  {
    id: 1,
    itemKey: 'mobileDT',
    tags: ['ROS2', 'Digital Twin', 'Crane X7', 'Impedance Control', 'Genesis'],
    categoryFilter: 'Robotics',
    statusKey: 'active',
    highlight: true,
    icon: '🦾',
    gradient: 'from-cyan-600/20 via-cyan-500/5 to-transparent',
    accent: 'cyan',
    links: { github: null, demo: null },
    metricValues: [
      { labelKey: 'robot', value: 'Crane X7' },
      { labelKey: 'sim', value: 'Genesis' },
      { labelKey: 'type', value: 'Research' },
    ],
  },
  {
    id: 2,
    itemKey: 'thesisDT',
    tags: ['ROS', 'Python', 'C++', 'Digital Twin', 'PyTorch'],
    categoryFilter: 'Robotics',
    statusKey: 'complete',
    highlight: false,
    icon: '🔗',
    gradient: 'from-violet-600/20 via-violet-500/5 to-transparent',
    accent: 'violet',
    links: { github: null, demo: null },
    metricValues: [
      { labelKey: 'type', value: 'Thesis' },
      { labelKey: 'tools', value: 'ROS + AI' },
      { labelKey: 'year', value: '2023' },
    ],
  },
  {
    id: 3,
    itemKey: 'marsRover',
    tags: ['Fusion360', 'CAD', 'KeyShot', 'Team Lead'],
    categoryFilter: 'Mechanical Design',
    statusKey: 'complete',
    highlight: false,
    icon: '🚀',
    gradient: 'from-teal-600/20 via-teal-500/5 to-transparent',
    accent: 'teal',
    links: { github: null, demo: null },
    metricValues: [
      { labelKey: 'rank', value: '11th' },
      { labelKey: 'event', value: 'IRDC 2023' },
      { labelKey: 'role', value: 'CAD Lead' },
    ],
  },
  {
    id: 4,
    itemKey: 'formulaCar',
    tags: ['SolidWorks', 'CAD', 'SAE', 'Mechanical Design'],
    categoryFilter: 'Mechanical Design',
    statusKey: 'complete',
    highlight: false,
    icon: '🏎️',
    gradient: 'from-indigo-600/20 via-indigo-500/5 to-transparent',
    accent: 'violet',
    links: { github: null, demo: null },
    metricValues: [
      { labelKey: 'spec', value: 'SAE' },
      { labelKey: 'tool', value: 'SolidWorks' },
      { labelKey: 'year', value: '2019' },
    ],
  },
  {
    id: 5,
    itemKey: 'battlebot',
    tags: ['Mechanical Design', 'CAD', 'Combat Robot', 'Team Project'],
    categoryFilter: 'Robotics',
    statusKey: 'complete',
    highlight: false,
    icon: '⚔️',
    gradient: 'from-orange-600/20 via-orange-500/5 to-transparent',
    accent: 'teal',
    links: { github: null, demo: null },
    metricValues: [
      { labelKey: 'type', value: 'Combat Robot' },
      { labelKey: 'team', value: 'Team Build' },
      { labelKey: 'event', value: 'Competition' },
    ],
  },
  {
    id: 6,
    itemKey: 'lfr',
    tags: ['Arduino', 'PID Control', 'IR Sensors', 'Embedded Systems'],
    categoryFilter: 'Robotics',
    statusKey: 'complete',
    highlight: false,
    icon: '🛤️',
    gradient: 'from-emerald-600/20 via-emerald-500/5 to-transparent',
    accent: 'cyan',
    links: { github: null, demo: null },
    metricValues: [
      { labelKey: 'type', value: 'Autonomous' },
      { labelKey: 'control', value: 'PID' },
      { labelKey: 'platform', value: 'Arduino' },
    ],
  },
]

const FILTER_KEYS = [
  { key: 'All', tKey: 'all' },
  { key: 'Robotics', tKey: 'robotics' },
  { key: 'Mechanical Design', tKey: 'mechanicalDesign' },
]

const ACCENT_STYLES = {
  cyan: {
    border: 'hover:border-cyan-400/40',
    icon: 'bg-cyan-400/10 text-cyan-400',
    metric: 'text-cyan-400',
    glow: 'hover:shadow-cyan-500/10',
  },
  violet: {
    border: 'hover:border-violet-500/40',
    icon: 'bg-violet-500/10 text-violet-400',
    metric: 'text-violet-400',
    glow: 'hover:shadow-violet-500/10',
  },
  teal: {
    border: 'hover:border-teal-500/40',
    icon: 'bg-teal-500/10 text-teal-400',
    metric: 'text-teal-400',
    glow: 'hover:shadow-teal-500/10',
  },
}

const STATUS_STYLES = {
  active: 'bg-green-400/10 text-green-400 border border-green-400/20',
  complete: 'bg-blue-400/10 text-blue-400 border border-blue-400/20',
  planned: 'bg-slate-400/10 text-slate-400 border border-slate-400/20',
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')
  const ref = useScrollReveal()
  const { t } = useTranslation()

  const filtered =
    activeFilter === 'All'
      ? PROJECT_DATA
      : PROJECT_DATA.filter(p => p.categoryFilter === activeFilter)

  return (
    <section id="projects" className="py-32 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="reveal font-mono text-cyan-400 text-sm uppercase tracking-widest mb-3">
            {t('projects.sectionLabel')}
          </p>
          <h2 className="reveal reveal-delay-1 section-title text-white">
            {t('projects.title')} <span className="gradient-text">{t('projects.titleHighlight')}</span>
          </h2>
          <p className="reveal reveal-delay-2 mt-4 text-slate-400 max-w-xl mx-auto">
            {t('projects.subtitle')}
          </p>
        </div>

        {/* Filter tabs */}
        <div className="reveal flex flex-wrap justify-center gap-2 mb-12">
          {FILTER_KEYS.map(({ key, tKey }) => (
            <button
              key={key}
              onClick={() => setActiveFilter(key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium font-mono transition-all duration-200 ${
                activeFilter === key
                  ? 'bg-cyan-400/15 text-cyan-300 border border-cyan-400/40'
                  : 'text-slate-400 border border-white/5 hover:border-white/15 hover:text-white'
              }`}
            >
              {t(`projects.filters.${tKey}`)}
            </button>
          ))}
        </div>

        {/* Project grid */}
        <div className="grid sm:grid-cols-2 gap-6">
          {filtered.map((project, i) => {
            const a = ACCENT_STYLES[project.accent]
            const title = t(`projects.items.${project.itemKey}.title`)
            const description = t(`projects.items.${project.itemKey}.description`)
            const statusLabel = t(`projects.status.${project.statusKey}`)

            return (
              <div
                key={project.id}
                className={`reveal reveal-delay-${(i % 4) + 1} relative glass-card p-6 transition-all duration-300 hover:bg-white/10 ${a.border} hover:shadow-xl ${a.glow} group overflow-hidden
                  ${project.highlight ? 'border-cyan-400/20' : ''}`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                <div className="relative flex items-start justify-between mb-5">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${a.icon}`}>
                    {project.icon}
                  </div>
                  <div className="flex items-center gap-2">
                    {project.highlight && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-400/15 text-cyan-300 border border-cyan-400/30 font-mono">
                        {t('projects.featured')}
                      </span>
                    )}
                    <span className={`text-xs px-2 py-0.5 rounded-full font-mono ${STATUS_STYLES[project.statusKey]}`}>
                      {statusLabel}
                    </span>
                  </div>
                </div>

                <div className="relative mb-4">
                  <h3 className="font-display text-lg text-white font-bold mb-2 group-hover:text-cyan-50 transition-colors">
                    {title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
                </div>

                {/* Metrics */}
                <div className="relative grid grid-cols-3 gap-2 mb-5 py-3 border-t border-white/5">
                  {project.metricValues.map(({ labelKey, value }) => (
                    <div key={labelKey} className="text-center">
                      <p className={`text-sm font-mono font-semibold ${a.metric}`}>{value}</p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {t(`projects.items.${project.itemKey}.metrics.${labelKey}`)}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="relative flex flex-wrap gap-2 mb-5">
                  {project.tags.map(tag => (
                    <span key={tag} className="tag-cyan text-xs">{tag}</span>
                  ))}
                </div>

                {/* Links */}
                <div className="relative flex gap-3">
                  {project.links.github ? (
                    <a
                      href={project.links.github}
                      className="flex items-center gap-1.5 text-sm text-slate-300 hover:text-white transition-colors"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                      </svg>
                      {t('projects.github')}
                    </a>
                  ) : (
                    <span className="flex items-center gap-1.5 text-sm text-slate-600 cursor-not-allowed">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                      </svg>
                      {t('projects.comingSoon')}
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
