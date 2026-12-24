import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Research from './components/Research'
import Education from './components/Education'
import Content from './components/Content'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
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
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Research />
          <Education />
          <Content />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}
