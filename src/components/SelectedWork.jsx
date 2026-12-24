import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { DIGITAL_TWIN_REVIEW } from '../publications'

const CARD = 'reveal glass-card-hover p-6 flex flex-col'
const LINK = 'mt-auto pt-4 text-sm font-semibold text-cyan-400 hover:text-cyan-300'

export default function SelectedWork() {
  const ref = useScrollReveal()
  const { t } = useTranslation()

  const cards = [
    {
      icon: '🦾',
      label: t('home.mastersLabel'),
      title: t('projects.items.mobileDT.title'),
      text: t('home.mastersText'),
      to: '/research',
      link: t('home.researchLink'),
    },
    {
      icon: '📄',
      label: t('home.paperLabel', { count: DIGITAL_TWIN_REVIEW.citations }),
      title: DIGITAL_TWIN_REVIEW.title,
      text: t('home.paperText'),
      href: DIGITAL_TWIN_REVIEW.url,
      link: t('research.readPaper'),
    },
    {
      icon: '🚀',
      label: t('home.roverLabel'),
      title: t('projects.items.marsRover.title'),
      text: t('home.roverText'),
      to: '/projects',
      link: t('home.projectsLink'),
    },
  ]

  return (
    <section id="selected-work" className="relative py-12" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="reveal font-display text-2xl font-bold text-white mb-6">{t('home.title')}</h2>
        <div className="grid md:grid-cols-3 gap-5">
          {cards.map(({ icon, label, title, text, to, href, link }) => (
            <article key={icon} className={CARD}>
              <span className="text-3xl mb-3" aria-hidden="true">{icon}</span>
              <p className="font-mono text-xs text-teal-400 mb-2">{label}</p>
              <h3 className="text-white font-semibold leading-snug mb-2">{title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{text}</p>
              {to ? (
                <Link to={to} className={LINK}>{link} →</Link>
              ) : (
                <a href={href} target="_blank" rel="noopener noreferrer" className={LINK}>{link} ↗</a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
