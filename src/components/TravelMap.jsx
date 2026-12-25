import { useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { TRAVELS } from '../travels'
import LAND, { BORDERS, COUNTRIES, LAND_LIGHT } from '../worldLand'

// The map uses Mercator units: hundredths of a degree, with y pointing down
const project = ([lon, lat]) => [
  lon * 100,
  (-18000 / Math.PI) * Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)),
]

const LABEL_SIDE = {
  top: 'bottom-full left-1/2 -translate-x-1/2 mb-0.5',
  bottom: 'top-full left-1/2 -translate-x-1/2 mt-0.5',
  left: 'right-full top-1/2 -translate-y-1/2 mr-1',
  right: 'left-full top-1/2 -translate-y-1/2 ml-1',
}

const googleMapsUrl = (place, country) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place.search ?? place.en}, ${country.en}`)}`

// A view is the centre of the map and its width; the height follows from the shape of the box
function countryView({ places, frame }, aspect) {
  const wide = aspect > 1.5
  const framed = wide && frame
  const points = (framed || places.map(p => p.at)).map(project)
  const margin = framed ? 1.1 : wide ? 1.7 : 1.4
  const xs = points.map(p => p[0])
  const ys = points.map(p => p[1])
  const spanX = Math.max(...xs) - Math.min(...xs)
  const spanY = Math.max(...ys) - Math.min(...ys)
  return {
    x: (Math.max(...xs) + Math.min(...xs)) / 2,
    y: (Math.max(...ys) + Math.min(...ys)) / 2,
    w: Math.max(wide ? 1600 : 1000, spanX * margin, spanY * margin * aspect),
  }
}

// Phones start closer in, on Europe to Japan, because a whole world map is too small to read
const worldView = aspect => (aspect > 1.5 ? { x: 1000, y: -2300, w: 36000 } : { x: 7600, y: -2600, w: 17500 })

function useSmallScreen() {
  const query = '(max-width: 639px)'
  const [small, setSmall] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const media = window.matchMedia(query)
    const update = () => setSmall(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  return small
}

// Move smoothly from the current view to the target
function useAnimatedView(target) {
  const [view, setView] = useState(target)
  const current = useRef(target)
  useEffect(() => {
    const from = current.current
    const show = v => { current.current = v; setView(v) }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { show(target); return }
    let frame
    const start = performance.now()
    const step = now => {
      const p = Math.min(1, Math.max(0, (now - start) / 700))
      const e = 1 - (1 - p) ** 3
      const w = from.w * (target.w / from.w) ** e
      // Move the centre in step with the zoom, so the place stays in sight
      const m = from.w === target.w ? e : (from.w - w) / (from.w - target.w)
      show(p === 1 ? target : { x: from.x + (target.x - from.x) * m, y: from.y + (target.y - from.y) * m, w })
      if (p < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [target])
  return view
}

export default function TravelMap() {
  const { t, i18n } = useTranslation()
  const name = item => (i18n.language?.startsWith('ja') ? item.ja : item.en)
  const aspect = useSmallScreen() ? 1.1 : 2
  const [countryId, setCountryId] = useState(null)
  const [placeName, setPlaceName] = useState(null)
  const buttons = useRef({})
  const map = useRef(null)

  const country = TRAVELS.find(c => c.id === countryId)
  const place = country?.places.find(p => p.en === placeName)
  const target = useMemo(() => (country ? countryView(country, aspect) : worldView(aspect)), [country, aspect])
  const view = useAnimatedView(target)
  const h = view.w / aspect
  const moving = view !== target

  const open = (id, placeEn = null) => { setCountryId(id); setPlaceName(placeEn) }
  const openFromMap = id => { open(id); buttons.current[id]?.focus({ preventScroll: true }) }
  const openFromList = (id, placeEn) => {
    open(id, placeEn)
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    map.current?.scrollIntoView({ block: 'nearest', behavior: smooth ? 'smooth' : 'auto' })
  }

  const markers = country
    ? country.places.map(p => ({ key: p.en, item: p, active: p.en === placeName, onClick: () => setPlaceName(p.en) }))
    : TRAVELS.map(c => ({ key: c.id, item: c, active: false, onClick: () => openFromMap(c.id) }))

  const chip = active =>
    `px-3 py-1.5 rounded-lg border text-sm transition-colors ${active
      ? 'bg-cyan-400/20 border-cyan-400/60 text-cyan-200'
      : 'bg-white/5 border-white/10 text-slate-300 hover:border-cyan-400/40 hover:text-cyan-300'}`

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label={t('beyond.travelChoose')}>
        <button type="button" className={chip(!country)} aria-pressed={!country} onClick={() => open(null)}>
          🌍 {t('beyond.travelWorld')}
        </button>
        {TRAVELS.map(c => (
          <button
            key={c.id}
            ref={el => { buttons.current[c.id] = el }}
            type="button"
            className={chip(c.id === countryId)}
            aria-pressed={c.id === countryId}
            onClick={() => open(c.id)}
          >
            {name(c)}
          </button>
        ))}
      </div>

      <div
        ref={map}
        id="travel-map"
        role="group"
        aria-label={t('beyond.travelMapLabel')}
        className="relative overflow-hidden rounded-2xl border border-white/10 bg-navy-900 scroll-mt-24"
        style={{ aspectRatio: aspect }}
      >
        <svg
          viewBox={`${view.x - view.w / 2} ${view.y - h / 2} ${view.w} ${h}`}
          className="absolute inset-0 w-full h-full"
          aria-hidden="true"
        >
          {/* A lighter map while zooming and for the whole world keeps the movement smooth */}
          <path d={moving || !country ? LAND_LIGHT : LAND} fill="#172d4d" stroke="#38bdf8" strokeOpacity="0.4" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
          {!moving && <path d={BORDERS} fill="none" stroke="#7dd3fc" strokeOpacity={country ? 0.35 : 0.18} strokeWidth="0.8" vectorEffect="non-scaling-stroke" />}
          {/* Highlight every visited country, or only the chosen one */}
          {TRAVELS.filter(c => !country || c === country).map(c => (
            <path key={c.id} d={COUNTRIES[c.id]} fill="#2f6299" stroke="#38bdf8" strokeOpacity="0.8" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          ))}
        </svg>

        {markers.map(({ key, item, active, onClick }) => {
          const [x, y] = project(item.at)
          return (
            <button
              key={key}
              type="button"
              onClick={onClick}
              aria-pressed={country ? active : undefined}
              className={`group absolute w-6 h-6 -ml-3 -mt-3 flex items-center justify-center rounded-full ${active ? 'z-20' : 'z-10'}`}
              style={{ left: `${((x - view.x) / view.w + 0.5) * 100}%`, top: `${((y - view.y) / h + 0.5) * 100}%` }}
            >
              <span
                className={`w-3 h-3 rounded-full border-2 border-white transition-transform group-hover:scale-125 ${active
                  ? 'bg-violet-500 scale-150 shadow-[0_0_14px_#8b5cf6]'
                  : 'bg-cyan-400 shadow-[0_0_12px_#22d3ee]'}`}
              />
              <span
                className={`absolute whitespace-nowrap text-[11px] sm:text-sm font-semibold text-white [text-shadow:0_0_4px_#020817,0_0_4px_#020817,0_1px_2px_#020817] ${LABEL_SIDE[item.label]}`}
              >
                {name(item)}
              </span>
            </button>
          )
        })}
      </div>

      <p className="mt-3 text-sm text-slate-400" aria-live="polite">
        {place ? `📍 ${t('beyond.travelPlace', { place: name(place), country: name(country) })}`
          : country ? t('beyond.travelCount', { country: name(country), count: country.places.length })
            : t('beyond.travelHint')}
      </p>
      {place && (
        <a
          href={googleMapsUrl(place, country)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-3 px-4 py-2 rounded-lg border border-cyan-400/50 text-cyan-400 text-sm font-semibold hover:bg-cyan-400/10 transition-colors"
        >
          {t('beyond.travelGoogle')} ↗
        </a>
      )}

      {/* The same places as a list, for small screens, keyboards and screen readers */}
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {TRAVELS.map(c => (
          <li key={c.id} className="glass-card p-4">
            <h4 className="text-white font-semibold mb-3">{name(c)}</h4>
            <ul className="flex flex-wrap gap-2">
              {c.places.map(p => {
                const active = c.id === countryId && p.en === placeName
                return (
                  <li key={p.en}>
                    <button type="button" className={chip(active)} aria-pressed={active} onClick={() => openFromList(c.id, p.en)}>
                      {name(p)}
                    </button>
                  </li>
                )
              })}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  )
}
