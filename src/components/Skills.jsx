import { useTranslation } from 'react-i18next'
import { useScrollReveal } from '../hooks/useScrollReveal'

// Each skill says what it was used for. The descriptions are in src/i18n (skills.uses).
const CURRENT = [
  { id: 'control' },
  { id: 'robots', name: 'Crane X7 + Vstone Megarover 2.1' },
  { id: 'python', name: 'Python' },
  { id: 'cpp', name: 'C++' },
  { id: 'ros2', name: 'ROS2' },
  { id: 'matlab', name: 'MATLAB / Simulink' },
  { id: 'genesis', name: 'Genesis Simulator' },
  { id: 'fusion', name: 'Fusion 360' },
]

const PAST = [
  { id: 'ros', name: 'ROS' },
  { id: 'gazebo', name: 'Gazebo' },
  { id: 'isaac', name: 'Isaac Sim' },
  { id: 'yolox', name: 'YOLOX' },
  { id: 'solidworks', name: 'SolidWorks' },
  { id: 'arduino', name: 'Arduino' },
]

// Shown by name only. To describe one, move it to a list above and add its text to skills.uses.
const ALSO = ['LiDAR']
const ALSO_TRANSLATED = ['depthCameras', 'forceSensing']

const STYLES = {
  cyan: { title: 'text-cyan-400', card: 'border-l-cyan-400' },
  violet: { title: 'text-violet-400', card: 'border-l-violet-400' },
}

function SkillList({ title, items, color }) {
  const { t } = useTranslation()
  return (
    <div className="reveal mb-12">
      <h3 className={`font-display text-base font-bold mb-5 ${STYLES[color].title}`}>{title}</h3>
      <ul className="grid sm:grid-cols-2 gap-4">
        {items.map(({ id, name }) => (
          <li key={id} className={`glass-card p-5 border-l-4 ${STYLES[color].card}`}>
            <p className="text-white font-semibold">{name ?? t(`skills.names.${id}`)}</p>
            <p className="mt-1 text-sm text-slate-400 leading-relaxed">{t(`skills.uses.${id}`)}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Skills() {
  const ref = useScrollReveal()
  const { t } = useTranslation()
  const also = [...ALSO, ...ALSO_TRANSLATED.map(id => t(`skills.names.${id}`))]

  return (
    <section id="skills" className="py-32 relative" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy-900/30 to-transparent" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="reveal font-mono text-cyan-400 text-sm uppercase tracking-widest mb-3">
            {t('skills.sectionLabel')}
          </p>
          <h2 className="reveal reveal-delay-1 section-title text-white">
            {t('skills.title')} <span className="gradient-text">{t('skills.titleHighlight')}</span>
          </h2>
          <p className="reveal reveal-delay-2 mt-4 text-slate-400 max-w-xl mx-auto">
            {t('skills.subtitle')}
          </p>
        </div>

        <SkillList title={t('skills.groups.current')} items={CURRENT} color="cyan" />
        <SkillList title={t('skills.groups.past')} items={PAST} color="violet" />

        <div className="reveal">
          <h3 className="font-display text-base font-bold mb-5 text-teal-400">{t('skills.groups.also')}</h3>
          <ul className="flex flex-wrap gap-3">
            {also.map(name => (
              <li key={name} className="px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 text-sm text-slate-300">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
