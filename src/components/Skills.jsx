import { useTranslation } from 'react-i18next'
import { useScrollReveal } from '../hooks/useScrollReveal'

const SKILL_GROUPS = [
  {
    categoryKey: 'programming',
    icon: '💻',
    color: 'cyan',
    skills: [
      { name: 'ROS2', level: 82, yearsKey: 'activeResearch' },
      { name: 'MATLAB / Simulink', level: 85, yearsKey: 'twoYrs' },
      { name: 'Python', level: 75, yearsKey: 'oneYr' },
      { name: 'C++', level: 65, yearsKey: 'intermediate' },
    ],
  },
  {
    categoryKey: 'roboticsHardware',
    icon: '🤖',
    color: 'violet',
    skills: [
      { name: 'Crane X7 Manipulator', level: 80, yearsKey: 'activeResearch' },
      { name: 'Vstone Megarover 2.1', level: 78, yearsKey: 'activeResearch' },
      { name: 'CAD (Fusion360 / SolidWorks)', level: 72, yearsKey: 'proficient' },
      { name: 'Arduino', level: 70, yearsKey: 'proficient' },
    ],
  },
  {
    categoryKey: 'simulationControl',
    icon: '⚙️',
    color: 'teal',
    skills: [
      { name: 'Gazebo', level: 75, yearsKey: 'proficient' },
      { name: 'Genesis Simulator', level: 72, yearsKey: 'activeResearch' },
      { name: 'Isaac Sim', level: 65, yearsKey: 'intermediate' },
      { name: 'Impedance / PID Control', level: 80, yearsKey: 'proficient' },
    ],
  },
]

const TECH_BADGES = [
  { name: 'ROS2', tag: 'primary' },
  { name: 'MATLAB', tag: 'primary' },
  { name: 'Simulink', tag: 'primary' },
  { name: 'Python', tag: 'primary' },
  { name: 'Genesis Simulator', tag: 'highlight' },
  { name: 'Digital Twin', tag: 'highlight' },
  { name: 'C++', tag: 'secondary' },
  { name: 'Gazebo', tag: 'secondary' },
  { name: 'Isaac Sim', tag: 'secondary' },
  { name: 'Crane X7', tag: 'secondary' },
  { name: 'Megarover 2.1', tag: 'secondary' },
  { name: 'Mobile Manipulation', tag: 'secondary' },
  { name: 'Impedance Control', tag: 'secondary' },
  { name: 'Velocity PID', tag: 'secondary' },
  { name: 'Fusion360', tag: 'muted' },
  { name: 'SolidWorks', tag: 'muted' },
  { name: 'Arduino', tag: 'muted' },
  { name: 'Force / Torque Sensing', tag: 'muted' },
  { name: 'Depth Cameras', tag: 'muted' },
  { name: 'LiDAR', tag: 'muted' },
]

function SkillBar({ name, level, years, color }) {
  const colorMap = {
    cyan: 'from-cyan-500 to-cyan-300',
    violet: 'from-violet-500 to-violet-300',
    teal: 'from-teal-500 to-teal-300',
  }
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1.5">
        <div>
          <span className="text-sm text-white font-medium">{name}</span>
          <span className="text-xs text-slate-500 ml-2 font-mono">{years}</span>
        </div>
        <span className={`text-xs font-mono text-${color === 'cyan' ? 'cyan' : color === 'violet' ? 'violet' : 'teal'}-400`}>
          {level}%
        </span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${colorMap[color]} transition-all duration-1000`}
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const ref = useScrollReveal()
  const { t } = useTranslation()

  return (
    <section id="skills" className="py-32 relative" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy-900/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

        {/* Skill groups */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {SKILL_GROUPS.map(({ categoryKey, icon, color, skills }) => (
            <div key={categoryKey} className="reveal glass-card-hover p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg
                  ${color === 'cyan' ? 'bg-cyan-400/10' : color === 'violet' ? 'bg-violet-500/10' : 'bg-teal-500/10'}`}>
                  {icon}
                </div>
                <h3 className={`font-display text-sm font-bold uppercase tracking-wider
                  ${color === 'cyan' ? 'text-cyan-400' : color === 'violet' ? 'text-violet-400' : 'text-teal-400'}`}>
                  {t(`skills.categories.${categoryKey}`)}
                </h3>
              </div>
              {skills.map(s => (
                <SkillBar
                  key={s.name}
                  name={s.name}
                  level={s.level}
                  years={t(`skills.levels.${s.yearsKey}`)}
                  color={color}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Tech badge cloud */}
        <div className="reveal text-center">
          <p className="text-sm text-slate-500 font-mono uppercase tracking-wider mb-6">
            {t('skills.technologiesConcepts')}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {TECH_BADGES.map(({ name, tag }) => {
              const styles = {
                primary: 'bg-cyan-400/15 text-cyan-300 border-cyan-400/40',
                highlight: 'bg-violet-500/15 text-violet-300 border-violet-500/40',
                secondary: 'bg-white/5 text-slate-300 border-white/10 hover:border-cyan-400/30 hover:text-cyan-300',
                muted: 'bg-white/3 text-slate-400 border-white/5 hover:border-white/15',
              }
              return (
                <span
                  key={name}
                  className={`px-3 py-1.5 rounded-lg border text-sm font-mono transition-all duration-200 cursor-default ${styles[tag]}`}
                >
                  {name}
                </span>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
