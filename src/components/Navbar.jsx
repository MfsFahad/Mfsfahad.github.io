import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'

const NAV_HREFS = [
  { key: 'about', href: '#about' },
  { key: 'skills', href: '#skills' },
  { key: 'projects', href: '#projects' },
  { key: 'research', href: '#research' },
  { key: 'education', href: '#education' },
  { key: 'content', href: '#content' },
  { key: 'contact', href: '#contact' },
]

export default function Navbar() {
  const { t, i18n } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  const toggleLang = () => i18n.changeLanguage(i18n.language === 'en' ? 'ja' : 'en')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const ids = NAV_HREFS.map(l => l.href.replace('#', ''))
      for (const id of [...ids].reverse()) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'nav-blur bg-navy-950/80 border-b border-white/5 py-3 shadow-xl shadow-black/20'
          : 'bg-transparent py-5'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-500 to-violet-600 flex items-center justify-center glow-cyan">
            <span className="font-display text-white text-sm font-bold">FS</span>
          </div>
          <span className="font-display text-white text-sm font-semibold hidden sm:block group-hover:text-cyan-400 transition-colors">
            FAHAD<span className="text-cyan-400">.</span>SAHED
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_HREFS.map(({ key, href }) => {
            const id = href.replace('#', '')
            return (
              <li key={key}>
                <a
                  href={href}
                  className={`px-4 py-2 rounded-lg font-body text-sm font-medium transition-all duration-200 ${
                    activeSection === id
                      ? 'text-cyan-400 bg-cyan-400/10'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {t(`nav.${key}`)}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Right controls */}
        <div className="hidden md:flex items-center gap-2">
          {/* Language toggle */}
          <button
            onClick={toggleLang}
            className="px-3 py-2 rounded-lg text-sm font-mono border border-white/10 text-slate-400 hover:text-white hover:border-white/20 transition-all duration-200"
            aria-label="Toggle language"
          >
            {i18n.language === 'en' ? '日本語' : 'English'}
          </button>

          {/* CV button */}
          <a
            href="#"
            onClick={e => { e.preventDefault(); alert('Add your CV PDF link here!') }}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-cyan-400/40 text-cyan-400 text-sm font-semibold hover:bg-cyan-400/10 hover:border-cyan-400 transition-all duration-200"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            {t('nav.downloadCV')}
          </a>
        </div>

        {/* Mobile menu btn */}
        <button
          className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="nav-blur bg-navy-900/90 border-t border-white/5 px-4 py-4 flex flex-col gap-1">
          {NAV_HREFS.map(({ key, href }) => (
            <a
              key={key}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="px-4 py-3 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 font-medium transition-colors"
            >
              {t(`nav.${key}`)}
            </a>
          ))}
          {/* Mobile language toggle */}
          <button
            onClick={() => { toggleLang(); setMenuOpen(false) }}
            className="px-4 py-3 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 font-mono text-sm text-left transition-colors"
          >
            {i18n.language === 'en' ? '🌐 日本語に切り替え' : '🌐 Switch to English'}
          </button>
          <a
            href="#"
            onClick={e => { e.preventDefault(); setMenuOpen(false); alert('Add your CV PDF link here!') }}
            className="mt-2 px-4 py-3 rounded-lg border border-cyan-400/40 text-cyan-400 font-semibold text-center hover:bg-cyan-400/10 transition-colors"
          >
            {t('nav.downloadCV')}
          </a>
        </div>
      </div>
    </header>
  )
}
