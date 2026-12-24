import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { CITATIONS, H_INDEX, SCHOLAR_URL } from '../publications'

// Form ID from formspree.io: the last part of https://formspree.io/f/xxxxxxxx
const FORMSPREE_ID = 'mjyrjbjr'

const CONTACT_LINKS = [
  {
    key: 'email-personal',
    label: 'Email (Personal)',
    value: 'sahed.fahad@gmail.com',
    href: 'mailto:sahed.fahad@gmail.com',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    key: 'email-tuat',
    label: 'Email (TUAT)',
    value: 's258872w@st.go.tuat.ac.jp',
    href: 'mailto:s258872w@st.go.tuat.ac.jp',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    value: 'md-fahad-sahed',
    href: 'https://www.linkedin.com/in/md-fahad-sahed-a14133169/',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    key: 'github',
    label: 'GitHub',
    value: 'github.com/MfsFahad',
    href: 'https://github.com/MfsFahad',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    key: 'youtube',
    label: 'YouTube',
    value: "Fahad's JapanXP | YouTube",
    href: 'https://www.youtube.com/channel/UC9yrFk9tQNfgDz9byaZMzDw',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    key: 'scholar',
    label: 'Google Scholar',
    value: `${CITATIONS} citations · h-index ${H_INDEX}`,
    href: SCHOLAR_URL,
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 24a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm0-24L0 9.5l4.838 3.94A8 8 0 0 1 12 9a8 8 0 0 1 7.162 4.44L24 9.5z" />
      </svg>
    ),
  },
  {
    key: 'instagram',
    label: 'Instagram',
    value: '@fahad.sahed',
    href: 'https://www.instagram.com/fahad.sahed/',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
      </svg>
    ),
  },
]

export default function Contact() {
  const ref = useScrollReveal()
  const { t } = useTranslation()
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleSubmit = async e => {
    e.preventDefault()
    if (status === 'sending') return
    const form = e.currentTarget
    setStatus('sending')
    try {
      if (!FORMSPREE_ID) throw new Error('FORMSPREE_ID is not set')
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      })
      if (!res.ok) throw new Error(`Formspree returned ${res.status}`)
      form.reset()
      setStatus('sent')
    } catch (err) {
      console.error('Contact form:', err)
      setStatus('error')
    }
  }

  const langList = t('contact.langList', { returnObjects: true })

  return (
    <section id="contact" className="py-32 relative" ref={ref}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #22d3ee, transparent 70%)' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="reveal font-mono text-cyan-400 text-sm uppercase tracking-widest mb-3">
            {t('contact.sectionLabel')}
          </p>
          <h2 className="reveal reveal-delay-1 section-title text-white">
            {t('contact.title')} <span className="gradient-text">{t('contact.titleHighlight')}</span>
          </h2>
          <p className="reveal reveal-delay-2 mt-4 text-slate-400 max-w-xl mx-auto">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-10">
          {/* Left column */}
          <div className="reveal space-y-4">

            {/* Main contact links */}
            <div className="glass-card p-6">
              <h3 className="font-display text-white font-bold mb-4 text-sm uppercase tracking-wider">
                {t('contact.getInTouch')}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-5">
                {t('contact.getInTouchDesc')}
              </p>
              <div className="space-y-2">
                {CONTACT_LINKS.map(({ key, label, value, href, icon }) => (
                  <a
                    key={key}
                    href={href}
                    target={href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-cyan-400/10 flex items-center justify-center text-cyan-400 flex-shrink-0 group-hover:bg-cyan-400/20 transition-colors">
                      {icon}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500 font-mono">{label}</p>
                      <p className="text-sm text-slate-300 group-hover:text-white transition-colors truncate">{value}</p>
                    </div>
                    <svg className="w-3.5 h-3.5 text-slate-600 group-hover:text-cyan-400 ml-auto flex-shrink-0 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* ORCID + Location row */}
            <div className="grid grid-cols-2 gap-4">
              {/* ORCID QR */}
              <div className="glass-card p-4 flex flex-col items-center text-center gap-3">
                <p className="text-xs text-slate-500 font-mono uppercase tracking-wider">ORCID</p>
                <div className="bg-white p-1.5 rounded-lg">
                  <img
                    src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=https://orcid.org/0009-0006-7559-9195"
                    alt="ORCID QR Code"
                    className="w-24 h-24"
                  />
                </div>
                <div>
                  <p className="text-xs text-white font-mono">0009-0006-7559-9195</p>
                  <a
                    href="https://orcid.org/0009-0006-7559-9195"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    {t('contact.orcidScan')}
                  </a>
                </div>
              </div>

              {/* Location + Languages */}
              <div className="flex flex-col gap-4">
                <div className="glass-card p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center text-xl flex-shrink-0">
                    🗼
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">{t('contact.basedIn')}</p>
                    <p className="text-xs text-slate-400">{t('contact.campus')}</p>
                  </div>
                </div>

                {/* Languages */}
                <div className="glass-card p-4 flex-1">
                  <p className="text-xs text-slate-500 font-mono uppercase tracking-wider mb-3">
                    {t('contact.languages')}
                  </p>
                  <div className="space-y-1.5">
                    {langList.map(({ flag, name, level }) => (
                      <div key={name} className="flex items-center gap-2">
                        <span className="text-base leading-none">{flag}</span>
                        <div className="min-w-0">
                          <span className="text-xs text-slate-300 font-medium">{name}</span>
                          <span className="text-xs text-slate-600 ml-1.5">{level}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right column — form */}
          <div className="reveal reveal-delay-2">
            <div className="glass-card p-6 h-full">
              <h3 className="font-display text-white font-bold mb-6 text-sm uppercase tracking-wider">
                {t('contact.sendMessage')}
              </h3>
              <form
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                {/* Spam trap: hidden from people, filled in by bots */}
                <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-slate-500 font-mono uppercase tracking-wider mb-2">
                      {t('contact.form.name')}
                    </label>
                    <input
                      type="text"
                      required
                      name="name"
                      placeholder={t('contact.form.namePlaceholder')}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400/50 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 font-mono uppercase tracking-wider mb-2">
                      {t('contact.form.email')}
                    </label>
                    <input
                      type="email"
                      required
                      name="email"
                      placeholder={t('contact.form.emailPlaceholder')}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400/50 transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-slate-500 font-mono uppercase tracking-wider mb-2">
                    {t('contact.form.subject')}
                  </label>
                  <input
                    type="text"
                    required
                    name="subject"
                    placeholder={t('contact.form.subjectPlaceholder')}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400/50 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-500 font-mono uppercase tracking-wider mb-2">
                    {t('contact.form.message')}
                  </label>
                  <textarea
                    rows={6}
                    required
                    name="message"
                    placeholder={t('contact.form.messagePlaceholder')}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400/50 transition-all resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {t(status === 'sending' ? 'contact.form.sending' : 'contact.form.submit')}
                </button>
                <div role="status" className="text-sm text-center">
                  {status === 'sent' && <p className="text-teal-400">{t('contact.form.sent')}</p>}
                  {status === 'error' && (
                    <p className="text-red-400">
                      {t('contact.form.error')}{' '}
                      <a href="mailto:sahed.fahad@gmail.com" className="underline">sahed.fahad@gmail.com</a>
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
