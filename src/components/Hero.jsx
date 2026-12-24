import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation, Trans } from 'react-i18next'
import { CITATIONS, SCHOLAR_URL } from '../publications'

export default function Hero() {
  const { t, i18n } = useTranslation()
  const canvasRef = useRef(null)
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)

  const roles = t('hero.roles', { returnObjects: true })
  const stats = t('hero.stats', { returnObjects: true, citations: CITATIONS })

  // Reset typing animation when language changes
  useEffect(() => {
    setRoleIndex(0)
    setDisplayed('')
    setTyping(true)
  }, [i18n.language])

  // Typing animation
  useEffect(() => {
    const target = roles[roleIndex] || ''
    let i = displayed.length
    let timeout

    if (typing) {
      if (i < target.length) {
        timeout = setTimeout(() => setDisplayed(target.slice(0, i + 1)), 60)
      } else {
        timeout = setTimeout(() => setTyping(false), 2000)
      }
    } else {
      if (i > 0) {
        timeout = setTimeout(() => setDisplayed(target.slice(0, i - 1)), 30)
      } else {
        setRoleIndex(r => (r + 1) % roles.length)
        setTyping(true)
      }
    }
    return () => clearTimeout(timeout)
  }, [displayed, typing, roleIndex, roles])

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId
    let particles = []
    const W = () => (canvas.width = window.innerWidth)
    const H = () => (canvas.height = window.innerHeight)
    W(); H()

    class Particle {
      constructor() { this.reset() }
      reset() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 1.5 + 0.5
        this.speedX = (Math.random() - 0.5) * 0.4
        this.speedY = (Math.random() - 0.5) * 0.4
        this.opacity = Math.random() * 0.5 + 0.1
        this.color = Math.random() > 0.6 ? '#22d3ee' : '#8b5cf6'
      }
      update() {
        this.x += this.speedX
        this.y += this.speedY
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset()
      }
      draw() {
        ctx.save()
        ctx.globalAlpha = this.opacity
        ctx.fillStyle = this.color
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }
    }

    for (let i = 0; i < 120; i++) particles.push(new Particle())

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 100) {
            ctx.save()
            ctx.globalAlpha = (1 - dist / 100) * 0.12
            ctx.strokeStyle = '#22d3ee'
            ctx.lineWidth = 0.5
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
            ctx.restore()
          }
        }
      }
      particles.forEach(p => { p.update(); p.draw() })
      animId = requestAnimationFrame(draw)
    }
    draw()

    const onResize = () => { W(); H() }
    window.addEventListener('resize', onResize)
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', onResize) }
  }, [])

  return (
    <section id="hero" className="relative min-h-[88vh] flex items-center justify-center overflow-hidden grid-bg">
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />

      <div className="absolute top-1/4 left-1/4 w-96 h-96 orb opacity-20" style={{ background: 'radial-gradient(circle, #22d3ee, transparent)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 orb opacity-15" style={{ background: 'radial-gradient(circle, #8b5cf6, transparent)', animationDelay: '3s' }} />
      <div className="absolute top-1/2 right-1/3 w-64 h-64 orb opacity-10" style={{ background: 'radial-gradient(circle, #2dd4bf, transparent)', animationDelay: '5s' }} />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-6">
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-14 text-center md:text-left">
          {/* Profile photo */}
          <div className="relative flex-shrink-0 animate-fade-in">
            <div className="w-28 h-28 md:w-56 md:h-56 lg:w-64 lg:h-64 rounded-full p-[3px] bg-gradient-to-br from-cyan-400 via-violet-500 to-teal-400 glow-cyan">
              <img
                src="/fahad.jpg"
                alt="Md Fahad Sahed"
                className="w-full h-full rounded-full object-cover object-top border-2 border-navy-950"
              />
            </div>
          </div>

          <div className="min-w-0">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs sm:text-sm font-mono mb-4 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse flex-shrink-0" />
              {t('hero.badge')}
            </div>

            {/* Name */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight animate-slide-up">
              FAHAD <span className="gradient-text text-glow-cyan">SAHED</span>
            </h1>

            {/* Role - typing effect */}
            <div className="h-10 flex items-center justify-center md:justify-start mt-2 mb-3">
              <p className="font-mono text-sm sm:text-xl text-cyan-300 typing-cursor">{displayed}</p>
            </div>

            {/* Description */}
            <p className="max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed font-light">
              <Trans
                i18nKey="hero.description"
                components={{
                  cv: <span className="text-cyan-400 font-medium" />,
                  ml: <span className="text-violet-400 font-medium" />,
                  rob: <span className="text-teal-400 font-medium" />,
                }}
              />
            </p>

            {/* Key facts */}
            <ul className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-1.5 mt-4 text-sm text-slate-300">
              <li>🎓 {t('about.info.level.value')}</li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                {t('about.card.openTo')}
              </li>
            </ul>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-6">
              <Link to="/projects" className="btn-primary flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
                {t('hero.viewProjects')}
              </Link>
              <Link to="/contact" className="btn-outline flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                {t('hero.contactMe')}
              </Link>
            </div>
          </div>
        </div>

        {/* Goal */}
        <p className="mt-8 px-5 py-3 rounded-xl border border-teal-400/20 border-l-4 border-l-teal-400 bg-teal-500/10 text-slate-200 leading-relaxed">
          <Trans i18nKey="hero.goal" components={{ b: <strong className="text-teal-300 font-semibold" /> }} />
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
          {stats.map(({ value, label, scholar }) => {
            const Tag = scholar ? 'a' : 'div'
            const link = scholar ? { href: SCHOLAR_URL, target: '_blank', rel: 'noopener noreferrer' } : {}
            return (
              <Tag key={label} {...link} className={`${scholar ? 'glass-card-hover' : 'glass-card'} py-3 px-3 text-center`}>
                <p className="font-display text-xl text-cyan-400 font-bold">{value}</p>
                <p className="text-xs text-slate-400 mt-1 font-mono uppercase tracking-wider">{label}{scholar && ' ↗'}</p>
              </Tag>
            )
          })}
        </div>
      </div>
    </section>
  )
}
