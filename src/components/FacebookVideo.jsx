import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

// Button that opens a public Facebook video in a pop-up player.
// Nothing is loaded from Facebook until the button is clicked.
export default function FacebookVideo({ url, title }) {
  const { t } = useTranslation()
  const dialogRef = useRef(null)
  const [size, setSize] = useState(null)

  const open = () => {
    const width = Math.round(Math.min(window.innerWidth - 32, 960, ((window.innerHeight - 140) * 16) / 9))
    setSize({ width, height: Math.round((width * 9) / 16) })
    dialogRef.current.showModal()
  }

  return (
    <>
      <button
        type="button"
        onClick={open}
        className="self-start mt-3 px-4 py-1.5 rounded-full border border-cyan-400/40 text-cyan-400 hover:bg-cyan-400/10 text-sm font-semibold transition-colors"
      >
        ▶ {t('home.watchVideo')}
      </button>
      <dialog
        ref={dialogRef}
        aria-label={title}
        onClose={() => setSize(null)}
        onClick={e => e.target === e.currentTarget && dialogRef.current.close()}
        className="m-auto p-0 max-w-none rounded-xl overflow-hidden bg-navy-900 text-white backdrop:bg-black/80"
      >
        {size && (
          <div style={{ width: size.width }}>
            <iframe
              src={`https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&width=${size.width}`}
              title={title}
              width={size.width}
              height={size.height}
              allow="autoplay; encrypted-media; picture-in-picture; web-share"
              allowFullScreen
              className="block border-0 bg-black"
            />
            <div className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
              <a href={url} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300">
                {t('home.openFacebook')} ↗
              </a>
              <button type="button" onClick={() => dialogRef.current.close()} className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20">
                {t('home.close')}
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
