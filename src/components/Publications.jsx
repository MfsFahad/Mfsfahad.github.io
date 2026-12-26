import { useTranslation } from 'react-i18next'
import { PUBLICATIONS, SCHOLAR_URL } from '../publications'
import PaperDetails from './PaperDetails'

export default function Publications() {
  const { t } = useTranslation()

  return (
    <div className="reveal mt-14" id="publications">
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5">
        <h3 className="font-display text-xl text-white font-bold">{t('research.publications')}</h3>
        <a href={SCHOLAR_URL} target="_blank" rel="noopener noreferrer" className="text-sm text-cyan-400 hover:text-cyan-300">
          Google Scholar ↗
        </a>
      </div>
      <ol className="space-y-3">
        {PUBLICATIONS.map(({ title, authors, venue, year, type, citations, url, details }) => (
          <li key={title} className="glass-card p-5">
            <div className="flex flex-wrap items-center gap-2 mb-2 text-xs font-mono">
              <span className="tag-violet">{t(`research.pubType.${type}`)}</span>
              {citations > 0 && <span className="text-slate-400">{t('research.citedBy', { count: citations })}</span>}
            </div>
            <h4 className="text-white font-semibold leading-snug">{title}</h4>
            <p className="text-sm text-slate-400 mt-1">{authors}</p>
            <p className="text-sm text-slate-500 mt-0.5">{venue}, {year}</p>
            {url && (
              <a href={url} target="_blank" rel="noopener noreferrer" className="inline-block mt-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300">
                {t('research.readPaper')} ↗
              </a>
            )}
            {details && <PaperDetails {...details} />}
          </li>
        ))}
      </ol>
    </div>
  )
}
