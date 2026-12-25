import { useTranslation } from 'react-i18next'
import { useScrollReveal } from '../hooks/useScrollReveal'
import Publications from './Publications'

export default function Research() {
  const ref = useScrollReveal()
  const { t } = useTranslation()

  return (
    <section id="research" className="py-32 relative" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy-900/20 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <p className="reveal font-mono text-cyan-400 text-sm uppercase tracking-widest mb-3">
            {t('research.sectionLabel')}
          </p>
          <h2 className="reveal reveal-delay-1 section-title text-white">
            {t('research.title')} <span className="gradient-text">{t('research.titleHighlight')}</span>
          </h2>
          <p className="reveal reveal-delay-2 mt-4 text-slate-400 max-w-xl mx-auto">
            {t('research.subtitle')}
          </p>
        </div>

        {/* Master's Thesis — Featured Card */}
        <div className="reveal reveal-delay-1 mb-6">
          <div className="relative glass-card p-6 sm:p-8 border border-cyan-400/20 hover:border-cyan-400/40 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10 group overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-600/10 via-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div className="relative">
              {/* Top row */}
              <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-cyan-400/10 text-cyan-400 flex items-center justify-center text-2xl flex-shrink-0">
                    🔬
                  </div>
                  <div>
                    <p className="font-mono text-xs text-cyan-400 uppercase tracking-wider">
                      {t('research.mastersThesis.label')}
                    </p>
                    <p className="text-sm text-slate-400">
                      {t('research.mastersThesis.institution')}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono bg-green-400/10 text-green-400 border border-green-400/20 px-2.5 py-0.5 rounded-full">
                    ● {t('research.status.active')}
                  </span>
                  <span className="text-xs font-mono text-slate-500 bg-white/5 px-2 py-1 rounded">
                    {t('research.mastersThesis.period')}
                  </span>
                </div>
              </div>

              {/* Thesis title */}
              <h3 className="font-display text-lg sm:text-xl text-white font-bold mb-3 leading-snug group-hover:text-cyan-50 transition-colors">
                {t('research.mastersThesis.title')}
              </h3>

              {/* Description */}
              <p className="text-slate-400 text-sm leading-relaxed mb-5">
                {t('research.mastersThesis.description')}
              </p>

              {/* Two research topics */}
              <div className="grid sm:grid-cols-2 gap-4 mb-5">

                {/* Topic 1 — Velocity PID (with ROBOMECH badge) */}
                <div className="p-4 rounded-xl bg-cyan-500/5 border border-cyan-400/20">
                  <p className="font-mono text-xs text-cyan-400 uppercase tracking-wider mb-1">
                    {t('research.mastersThesis.topic1.label')}
                  </p>
                  <h4 className="text-white font-semibold text-sm mb-2">
                    {t('research.mastersThesis.topic1.title')}
                  </h4>
                  <p className="text-slate-400 text-xs leading-relaxed mb-3">
                    {t('research.mastersThesis.topic1.description')}
                  </p>
                  <div className="flex items-start gap-2 p-2.5 rounded-lg bg-violet-500/10 border border-violet-500/20">
                    <span className="text-sm flex-shrink-0">📄</span>
                    <div>
                      <p className="text-xs font-semibold text-violet-300 leading-snug">
                        {t('research.mastersThesis.topic1.paperTitle')}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {t('research.mastersThesis.topic1.conference')}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Topic 2 — Impedance Cutting */}
                <div className="p-4 rounded-xl bg-teal-500/5 border border-teal-400/20">
                  <p className="font-mono text-xs text-teal-400 uppercase tracking-wider mb-1">
                    {t('research.mastersThesis.topic2.label')}
                  </p>
                  <h4 className="text-white font-semibold text-sm mb-2">
                    {t('research.mastersThesis.topic2.title')}
                  </h4>
                  <p className="text-slate-400 text-xs leading-relaxed mb-3">
                    {t('research.mastersThesis.topic2.description')}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono bg-green-400/10 text-green-400 border border-green-400/20 px-2 py-0.5 rounded-full">
                    ● {t('research.status.active')}
                  </span>
                </div>

              </div>

              {/* Next goal */}
              <div className="p-4 rounded-xl bg-violet-500/5 border border-violet-400/20 mb-5">
                <p className="font-mono text-xs text-violet-400 uppercase tracking-wider mb-1">
                  {t('research.nextGoal.label')}
                </p>
                <h4 className="text-white font-semibold text-sm mb-2">
                  {t('research.nextGoal.title')}
                </h4>
                <p className="text-slate-400 text-xs leading-relaxed">
                  {t('research.nextGoal.description')}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {['ROS2', 'Impedance Control', 'Velocity PID', 'Digital Twin', 'Genesis Simulator', 'Crane X7', 'Megarover 2.1'].map(tag => (
                  <span key={tag} className="tag-cyan text-xs">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Undergraduate thesis — compact card */}
        <div className="reveal reveal-delay-2">
          <div className="relative glass-card p-5 sm:p-6 border border-violet-400/20 hover:border-violet-400/40 transition-all duration-300 hover:shadow-xl hover:shadow-violet-500/10 group overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 via-violet-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div className="relative flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-4 flex-1 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-violet-500/10 text-violet-400 flex items-center justify-center text-xl flex-shrink-0">
                  🔗
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-xs text-violet-400 uppercase tracking-wider mb-1">
                    {t('research.undergradThesis.label')}
                  </p>
                  <h3 className="font-display text-base text-white font-bold mb-1">
                    {t('research.undergradThesis.title')}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {t('research.undergradThesis.description')}
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2 flex-shrink-0">
                <span className="text-xs font-mono bg-slate-400/10 text-slate-400 border border-slate-400/20 px-2.5 py-0.5 rounded-full whitespace-nowrap">
                  ✓ {t('research.status.complete')}
                </span>
              </div>
            </div>
          </div>
        </div>

        <Publications />

      </div>
    </section>
  )
}
