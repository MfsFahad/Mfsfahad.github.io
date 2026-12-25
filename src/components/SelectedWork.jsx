import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { DIGITAL_TWIN_REVIEW } from '../publications'
import CardVideo from './CardVideo'
import FacebookVideo from './FacebookVideo'

const ROVER_VIDEO = 'https://www.facebook.com/team.ogrodoot/videos/233600689266010/'

const CARD = 'reveal glass-card-hover overflow-hidden flex flex-col'
const BANNER = 'w-full aspect-[4/3]'
const LINK = 'mt-auto pt-4 text-sm font-semibold text-cyan-400 hover:text-cyan-300'

export default function SelectedWork() {
  const ref = useScrollReveal()
  const { t } = useTranslation()

  const cards = [
    {
      id: 'masters',
      video: '/mobile-manipulator-demo.mp4',
      poster: '/mobile-manipulator-poster.jpg',
      videoLabel: t('home.videoLabel'),
      label: t('home.mastersLabel'),
      title: t('projects.items.mobileDT.title'),
      text: t('home.mastersText'),
      to: '/research',
      link: t('home.researchLink'),
    },
    {
      id: 'paper',
      image: '/heliyon-2023-first-page.jpg',
      imageLink: DIGITAL_TWIN_REVIEW.url,
      imageAlt: t('home.paperImageAlt'),
      imageClass: 'object-contain p-3 bg-gradient-to-br from-violet-600/40 to-navy-900',
      credit: '© 2023 The Authors, Heliyon (Elsevier), CC BY-NC-ND 4.0',
      label: t('home.paperLabel', { count: DIGITAL_TWIN_REVIEW.citations }),
      title: DIGITAL_TWIN_REVIEW.title,
      text: t('home.paperText'),
      href: DIGITAL_TWIN_REVIEW.url,
      link: t('research.readPaper'),
    },
    {
      id: 'rover',
      image: '/rover-card.jpg',
      imageLink: '/rover-system.jpg',
      facebookVideo: ROVER_VIDEO,
      imageAlt: t('home.roverImageAlt'),
      imageClass: 'object-cover',
      label: t('home.roverLabel'),
      title: t('projects.items.marsRover.title'),
      text: t('home.roverText'),
      to: '/projects',
      link: t('home.projectsLink'),
    },
  ]

  return (
    <section id="selected-work" className="relative pt-6 pb-12" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="reveal font-display text-2xl font-bold text-white mb-6">{t('home.title')}</h2>
        <div className="grid md:grid-cols-3 gap-5">
          {cards.map(({ id, video, poster, videoLabel, image, imageLink, imageAlt, imageClass, facebookVideo, credit, label, title, text, to, href, link }) => (
            <article key={id} className={CARD}>
              {video ? (
                <CardVideo src={video} poster={poster} label={videoLabel} className={BANNER} />
              ) : (
                <div className={`relative ${BANNER}`}>
                  <a href={imageLink} target="_blank" rel="noopener noreferrer">
                    <img src={image} alt={imageAlt} loading="lazy" className={`absolute inset-0 w-full h-full ${imageClass}`} />
                  </a>
                </div>
              )}
              <div className="p-6 flex flex-col flex-1">
                <p className="font-mono text-xs text-teal-400 mb-2">{label}</p>
                <h3 className="text-white font-semibold leading-snug mb-2">{title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{text}</p>
                {facebookVideo && <FacebookVideo url={facebookVideo} title={title} />}
                {credit && <p className="mt-2 text-xs text-slate-500">{credit}</p>}
                {to ? (
                  <Link to={to} className={LINK}>{link} →</Link>
                ) : (
                  <a href={href} target="_blank" rel="noopener noreferrer" className={LINK}>{link} ↗</a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
