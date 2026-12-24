import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

// Silent looping video. It loads and plays only while on screen, and can be paused.
export default function CardVideo({ src, poster, label, className }) {
  const { t } = useTranslation()
  const videoRef = useRef(null)
  const pausedByUser = useRef(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    video.muted = true
    pausedByUser.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause()
      else if (!pausedByUser.current) video.play().catch(() => {})
    }, { threshold: 0.4 })
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  const toggle = () => {
    const video = videoRef.current
    pausedByUser.current = !video.paused
    if (video.paused) video.play().catch(() => {})
    else video.pause()
  }

  return (
    <div className={`relative ${className}`}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        aria-label={label}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="w-full h-full object-cover"
      />
      <span className="absolute left-3 top-3 px-2 py-0.5 rounded bg-black/60 text-white text-xs font-mono">
        {t('home.simulation')}
      </span>
      <button
        type="button"
        onClick={toggle}
        aria-label={t(playing ? 'home.pauseVideo' : 'home.playVideo')}
        className="absolute right-3 bottom-3 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center"
      >
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d={playing ? 'M6 5h4v14H6zM14 5h4v14h-4z' : 'M8 5v14l11-7z'} />
        </svg>
      </button>
    </div>
  )
}
