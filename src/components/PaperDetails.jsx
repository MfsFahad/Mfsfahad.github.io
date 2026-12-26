import { useTranslation } from 'react-i18next'

const MY_NAME = 'M. F. Sahed'

function Heading({ children }) {
  return <h5 className="font-mono text-xs text-cyan-400 uppercase tracking-wider mb-2">{children}</h5>
}

// Opens under a publication. The figures load only after it is opened.
export default function PaperDetails({ id, authors, keywords, abstract, figures, credit, licence }) {
  const { t } = useTranslation()
  const [before, after] = authors.split(MY_NAME)

  return (
    <details className="group mt-3">
      <summary className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-cyan-400/50 text-cyan-400 text-sm font-semibold hover:bg-cyan-400/10 transition-colors cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        {t('research.details')}
        <span aria-hidden="true" className="transition-transform group-open:rotate-180">▾</span>
      </summary>

      <div className="mt-4 pt-5 border-t border-white/10 space-y-6 text-sm text-slate-300 leading-relaxed">
        <div>
          <Heading>{t('research.summary')}</Heading>
          <p>{t(`research.paperDetails.${id}.summary`)}</p>
        </div>
        <div>
          <Heading>{t('research.authors')}</Heading>
          <p>{before}<strong className="text-white">{MY_NAME}</strong>{after}</p>
        </div>
        <div>
          <Heading>{t('research.keywords')}</Heading>
          <ul className="flex flex-wrap gap-2">
            {keywords.map(keyword => <li key={keyword} className="tag-cyan text-xs">{keyword}</li>)}
          </ul>
        </div>
        <div>
          <Heading>{t('research.abstract')}</Heading>
          <p lang="en">{abstract}</p>
        </div>
        <div>
          <Heading>{t('research.figures')}</Heading>
          <div className="grid md:grid-cols-2 gap-5">
            {figures.map(({ id: figureId, src, width, height, caption }) => (
              <figure key={figureId}>
                <a href={src} target="_blank" rel="noopener noreferrer" className="block rounded-lg overflow-hidden bg-white p-2">
                  <img src={src} width={width} height={height} loading="lazy" alt={t(`research.paperDetails.${id}.${figureId}Alt`)} className="w-full h-auto" />
                </a>
                <figcaption className="mt-2 text-xs text-slate-400" lang="en">{caption}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-4 text-xs text-slate-400" lang="en">
            {credit}{' '}
            <a href={licence.url} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300">{licence.name}</a>
          </p>
        </div>
      </div>
    </details>
  )
}
