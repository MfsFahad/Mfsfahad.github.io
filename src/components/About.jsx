import { useTranslation, Trans } from 'react-i18next'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function About() {
  const ref = useScrollReveal()
  const { t } = useTranslation()

  const INFO_ITEMS = [
    { icon: '📍', ...t('about.info.location', { returnObjects: true }) },
    { icon: '🏛️', ...t('about.info.institution', { returnObjects: true }), href: 'https://www.tuat.ac.jp/en/' },
    { icon: '🎓', ...t('about.info.level', { returnObjects: true }) },
    { icon: '🚀', ...t('about.info.goal', { returnObjects: true }) },
  ]

  return (
    <section id="about" className="py-32 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            <p className="reveal font-mono text-cyan-400 text-sm uppercase tracking-widest mb-3">
              {t('about.sectionLabel')}
            </p>
            <h2 className="reveal reveal-delay-1 section-title text-white mb-6">
              {t('about.titleLine1')}{' '}
              <span className="gradient-text">{t('about.titleHighlight')}</span>
            </h2>

            <div className="space-y-5 text-slate-300 leading-relaxed">
              <p className="reveal reveal-delay-2">
                <Trans
                  i18nKey="about.p1"
                  components={{
                    name: <span className="text-white font-semibold" />,
                    uni: <span className="text-white font-medium" />,
                    cyan: <span className="text-cyan-400 font-medium" />,
                    tuatlink: <a href="https://www.tuat.ac.jp/en/" target="_blank" rel="noopener noreferrer" className="text-white font-medium hover:text-cyan-300 underline-offset-2 hover:underline transition-colors" />,
                    aislink: <a href="https://www.tuat.ac.jp/english/ais/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 font-medium hover:text-cyan-300 underline-offset-2 hover:underline transition-colors" />,
                  }}
                />
              </p>
              <p className="reveal reveal-delay-3">
                <Trans
                  i18nKey="about.p2"
                  components={{
                    uni: <span className="text-white font-medium" />,
                    violet: <span className="text-violet-400 font-medium" />,
                    teal: <span className="text-teal-400 font-medium" />,
                    marslink: <a href="https://www.instagram.com/reels/CsGxLV3vty5/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 font-medium hover:text-cyan-300 underline-offset-2 hover:underline transition-colors" />,
                    ruetlink: <a href="https://www.ruet.ac.bd" target="_blank" rel="noopener noreferrer" className="text-white font-medium hover:text-cyan-300 underline-offset-2 hover:underline transition-colors" />,
                    mtelink: <a href="https://www.mte.ruet.ac.bd" target="_blank" rel="noopener noreferrer" className="text-cyan-400 font-medium hover:text-cyan-300 underline-offset-2 hover:underline transition-colors" />,
                  }}
                />
              </p>
              <p className="reveal reveal-delay-4">
                <Trans
                  i18nKey="about.p3"
                  components={{
                    violet: <span className="text-violet-400 font-medium" />,
                    teal: <span className="text-teal-400 font-medium" />,
                    cyan: <span className="text-cyan-400 font-medium" />,
                    tumlink: <a href="https://www.tum.de" target="_blank" rel="noopener noreferrer" className="text-cyan-400 font-medium hover:text-cyan-300 underline-offset-2 hover:underline transition-colors" />,
                    tachlink: <a href="https://www.metro.ed.jp/tachikawa-h/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 font-medium hover:text-cyan-300 underline-offset-2 hover:underline transition-colors" />,
                    mextlink: <a href="https://www.mext.go.jp/en/index.htm" target="_blank" rel="noopener noreferrer" className="text-violet-400 font-medium hover:text-violet-300 underline-offset-2 hover:underline transition-colors" />,
                    irdclink: <a href="https://roverchallenge.org" target="_blank" rel="noopener noreferrer" className="text-teal-400 font-medium hover:text-teal-300 underline-offset-2 hover:underline transition-colors" />,
                  }}
                />
              </p>
              <p className="reveal reveal-delay-4">
                <Trans
                  i18nKey="about.p4"
                  components={{
                    ytlink: <a href="https://www.youtube.com/channel/UC9yrFk9tQNfgDz9byaZMzDw" target="_blank" rel="noopener noreferrer" className="text-cyan-400 font-medium hover:text-cyan-300 underline-offset-2 hover:underline transition-colors" />,
                    violet: <span className="text-violet-400 font-medium" />,
                  }}
                />
              </p>
            </div>

            {/* Quick info */}
            <div className="reveal mt-8 grid grid-cols-2 gap-4">
              {INFO_ITEMS.map(({ icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-3">
                  <span className="text-lg">{icon}</span>
                  <div>
                    <p className="text-xs text-slate-500 font-mono uppercase tracking-wider">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-cyan-400 font-medium mt-0.5 hover:text-cyan-300 transition-colors underline-offset-2 hover:underline"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm text-white font-medium mt-0.5">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual card */}
          <div className="reveal lg:pl-8">
            <div className="relative">
              <div className="glass-card p-8 relative overflow-hidden">
                <svg className="absolute top-0 right-0 w-48 h-48 opacity-5" viewBox="0 0 200 200">
                  <path d="M20 100 H80 V20 H160 V80 H100 V160 H20" stroke="#22d3ee" strokeWidth="2" fill="none" />
                  <circle cx="20" cy="100" r="4" fill="#22d3ee" />
                  <circle cx="80" cy="20" r="4" fill="#22d3ee" />
                  <circle cx="160" cy="80" r="4" fill="#22d3ee" />
                  <circle cx="100" cy="160" r="4" fill="#22d3ee" />
                </svg>

                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-cyan-500 to-violet-600 flex items-center justify-center mb-6 glow-cyan">
                  <span className="font-display text-white text-3xl font-bold">FS</span>
                </div>

                <h3 className="font-display text-xl text-white font-bold mb-1">{t('about.card.title')}</h3>
                <p className="text-cyan-400 text-sm font-mono mb-6">{t('about.card.subtitle')}</p>

                <div className="space-y-3">
                  <p className="text-xs text-slate-500 font-mono uppercase tracking-wider mb-3">
                    {t('about.card.researchFocus')}
                  </p>
                  {[
                    { label: 'Mobile Manipulator', pct: 90, color: 'from-cyan-500 to-cyan-300' },
                    { label: 'Control Engineering (Compliance / Impedance Control)', pct: 85, color: 'from-teal-500 to-teal-300' },
                    { label: 'Digital Twin Technology', pct: 75, color: 'from-violet-500 to-violet-300' },
                  ].map(({ label, pct, color }) => (
                    <div key={label}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-300 font-medium">{label}</span>
                        <span className="text-slate-500 font-mono">{pct}%</span>
                      </div>
                      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${color}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="absolute -bottom-4 -right-4 glass-card px-4 py-3 border-cyan-400/30">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-sm text-white font-medium">{t('about.card.openTo')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
