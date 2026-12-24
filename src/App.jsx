import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { PAGES, HOME_TITLE, pageTitle } from './routes'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SelectedWork from './components/SelectedWork'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Research from './components/Research'
import Education from './components/Education'
import BeyondResearch from './components/BeyondResearch'
import Contact from './components/Contact'
import Footer from './components/Footer'

const PAGE_COMPONENTS = {
  about: About,
  skills: Skills,
  projects: Projects,
  research: Research,
  education: Education,
  beyond: BeyondResearch,
  contact: Contact,
}

export default function App() {
  const { pathname } = useLocation()

  // On page change: start at the top and update the tab title
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    const page = PAGES.find(p => p.path === pathname.replace(/\/$/, ''))
    document.title = page ? pageTitle(page.title) : HOME_TITLE
  }, [pathname])

  return (
    <div className="relative bg-navy-950 min-h-screen">
      {/* Global grid background */}
      <div className="fixed inset-0 grid-bg opacity-40 pointer-events-none z-0" />

      {/* Ambient orbs - fixed in background */}
      <div className="fixed top-0 right-0 w-[500px] h-[500px] pointer-events-none z-0 opacity-5"
        style={{ background: 'radial-gradient(circle at 70% 30%, #22d3ee, transparent 60%)' }} />
      <div className="fixed bottom-0 left-0 w-[500px] h-[500px] pointer-events-none z-0 opacity-5"
        style={{ background: 'radial-gradient(circle at 30% 70%, #8b5cf6, transparent 60%)' }} />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex flex-col">
          <Routes>
            <Route path="/" element={<><Hero /><SelectedWork /></>} />
            {PAGES.map(({ key, path }) => {
              const Page = PAGE_COMPONENTS[key]
              return <Route key={key} path={path} element={<Page />} />
            })}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </div>
  )
}
