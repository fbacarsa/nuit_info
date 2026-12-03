import { useMemo, useState } from 'react'
import { EVENTS, YEARS, type GeoEvent } from '../data'
import type { Filters } from '../App'
import { Stars } from './IndexScreen'
import { EyeMark } from './LoginScreen'
import { FiltersModal } from './FiltersModal'
import { Roulette } from './Roulette'

type Props = {
  overlay: 'filters' | 'roulette' | null
  setOverlay: (o: 'filters' | 'roulette' | null) => void
  coins: number
  setCoins: (fn: (c: number) => number) => void
  filters: Filters
  setFilters: (f: Filters) => void
  onLogin: () => void
}

// Globe geometry inside the 1440×900 artboard
const G = { size: 660, left: 300, top: 160 }

export function GlobeScreen({ overlay, setOverlay, coins, setCoins, filters, setFilters, onLogin }: Props) {
  const [yearIdx, setYearIdx] = useState(YEARS.indexOf(2006))
  const year = YEARS[yearIdx]
  const events = useMemo(
    () =>
      EVENTS[year].filter(
        (e) => filters.category.has(e.category) && filters.importance.has(e.importance) && filters.country.has(e.country),
      ),
    [year, filters],
  )
  const [selectedId, setSelectedId] = useState<string | null>(EVENTS[2006][0].id)
  const [seen, setSeen] = useState<Set<string>>(new Set([EVENTS[2006][0].id]))
  const selected = events.find((e) => e.id === selectedId) ?? null
  const remaining = events.filter((e) => !seen.has(e.id)).length

  const select = (e: GeoEvent) => {
    setSelectedId(e.id)
    if (!seen.has(e.id)) setCoins((c) => c + 10)
    setSeen((s) => new Set(s).add(e.id))
  }

  const dimmed = overlay !== null

  return (
    <div className="relative h-full w-full overflow-hidden bg-abyss font-grotesk text-white" onClick={() => setSelectedId(null)}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_44%_55%,#0D1B2A_0%,transparent_55%)]" />
      <Stars />

      <div className={`absolute inset-0 transition duration-500 ${dimmed ? 'scale-[0.99] blur-[2px]' : ''}`}>
        {/* Top bar */}
        <header className="absolute left-12 right-12 top-9 flex h-12 items-center justify-between">
          <button
            onClick={(e) => { e.stopPropagation(); setOverlay('filters') }}
            className="flex h-10 items-center gap-3 border border-white/60 px-5 text-[12px] tracking-[0.35em] transition hover:border-coral hover:text-coral"
          >
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M1 3h14M4 8h8M6.5 13h3" />
            </svg>
            FILTRES
          </button>

          <div className="absolute left-1/2 flex -translate-x-1/2 items-center gap-8" onClick={(e) => e.stopPropagation()}>
            <button
              disabled={yearIdx === 0}
              onClick={() => { setYearIdx((i) => i - 1); setSelectedId(null) }}
              className="text-[22px] text-white/70 transition hover:text-coral disabled:opacity-20"
              aria-label="Année précédente"
            >
              ‹
            </button>
            <div className="text-center">
              <div key={year} className="fade-up text-[40px] font-bold leading-none tracking-[0.06em]">
                {year}
              </div>
              <div className="mt-2 flex justify-center gap-1.5">
                {YEARS.map((y, i) => (
                  <span key={y} className={`h-[3px] rounded-full transition-all ${i === yearIdx ? 'w-5 bg-coral' : 'w-1.5 bg-white/20'}`} />
                ))}
              </div>
            </div>
            <button
              disabled={yearIdx === YEARS.length - 1}
              onClick={() => { setYearIdx((i) => i + 1); setSelectedId(null) }}
              className="text-[22px] text-white/70 transition hover:text-coral disabled:opacity-20"
              aria-label="Année suivante"
            >
              ›
            </button>
          </div>

          <button
            onClick={(e) => { e.stopPropagation(); setOverlay('roulette') }}
            className="group flex items-center gap-4"
            title="Parier des pièces"
          >
            <div className="text-right">
              <div className="text-[10px] tracking-[0.3em] text-white/45">PIÈCES</div>
              <div className="text-[15px] font-medium tabular-nums">{coins.toLocaleString('fr-FR')}</div>
            </div>
            <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-coral bg-coral/10 text-[17px] font-semibold text-coral shadow-[0_0_24px_rgba(255,107,107,0.55),inset_0_0_12px_rgba(255,107,107,0.3)] transition group-hover:bg-coral group-hover:text-abyss">
              {remaining}
              <span className="absolute -inset-1 rounded-full border border-coral/30" />
            </div>
          </button>
        </header>

        {/* Globe */}
        <div className="absolute" style={{ left: G.left, top: G.top, width: G.size, height: G.size }}>
          <div className="absolute inset-[7%] rounded-full shadow-[0_0_80px_10px_rgba(40,100,190,0.45),0_0_200px_40px_rgba(13,27,42,0.9)]" />
          <img src="/earth.png" alt="Globe terrestre" className="relative h-full w-full select-none" draggable={false} />
          <div className="absolute inset-[7%] rounded-full bg-[radial-gradient(circle_at_35%_30%,transparent_45%,rgba(5,7,13,0.65)_80%)]" />

          <div key={year} className="absolute inset-0">
            {events.map((e, i) => {
              const active = e.id === selectedId
              return (
                <button
                  key={e.id}
                  onClick={(ev) => { ev.stopPropagation(); select(e) }}
                  className="fade-up group absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${e.x}%`, top: `${e.y}%`, animationDelay: `${i * 0.12}s` }}
                  aria-label={e.title}
                >
                  <span className="ping-soft absolute inset-0 rounded-full bg-coral" />
                  <span
                    className={`relative block rounded-full border-2 border-white bg-coral transition-all ${
                      active ? 'h-5 w-5 shadow-[0_0_24px_6px_rgba(255,107,107,0.8)]' : 'h-3.5 w-3.5 shadow-[0_0_14px_3px_rgba(255,107,107,0.7)]'
                    } ${!seen.has(e.id) ? '' : 'opacity-80'}`}
                  />
                  <span className="pointer-events-none absolute left-6 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-sm bg-abyss/80 px-2 py-1 text-[11px] tracking-wide opacity-0 transition group-hover:opacity-100">
                    {e.place}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Connector */}
        {selected && (
          <svg className="pointer-events-none absolute inset-0 h-full w-full">
            <line
              x1={G.left + (selected.x / 100) * G.size}
              y1={G.top + (selected.y / 100) * G.size}
              x2={1040}
              y2={330}
              stroke="#FF6B6B"
              strokeWidth="1"
              strokeDasharray="3 4"
            />
            <circle cx={1040} cy={330} r="3" fill="#FF6B6B" />
          </svg>
        )}

        {/* Event card */}
        <aside
          onClick={(e) => e.stopPropagation()}
          className={`absolute left-[1040px] top-[230px] w-[340px] bg-white text-[#0A0F18] shadow-[0_30px_80px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.4)] transition duration-500 ${
            selected ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-6 opacity-0'
          }`}
        >
          {selected && (
            <div key={selected.id} className="fade-up">
              <div className="h-1 w-full bg-coral" />
              <div className="p-7">
                <div className="flex items-center justify-between text-[10px] font-medium tracking-[0.28em] text-[#0A0F18]/50">
                  <span>RÉSUMÉ {year}</span>
                  <button onClick={() => setSelectedId(null)} className="text-[16px] text-[#0A0F18]/40 hover:text-coral" aria-label="Fermer">
                    ×
                  </button>
                </div>
                <h3 className="mt-4 text-[24px] font-semibold leading-tight tracking-[-0.01em]">{selected.title}</h3>
                <p className="mt-2 text-[13px] text-[#0A0F18]/55">
                  {selected.place}, {selected.country} · {selected.date}
                </p>
                <div className="mt-4 flex gap-2">
                  <span className="bg-coral/15 px-2.5 py-1 text-[11px] font-medium text-[#d9474a]">{selected.category}</span>
                  <span className="border border-[#0A0F18]/15 px-2.5 py-1 text-[11px] text-[#0A0F18]/60">{selected.importance}</span>
                </div>
                <p className="mt-5 text-[14px] leading-relaxed text-[#0A0F18]/80">{selected.summary}</p>
                <div className="mt-5 border-t border-[#0A0F18]/10 pt-4">
                  <div className="text-[10px] tracking-[0.28em] text-[#0A0F18]/45">CONSÉQUENCE</div>
                  <p className="mt-1.5 text-[13px] font-medium leading-snug">{selected.impact}</p>
                </div>
              </div>
            </div>
          )}
        </aside>

        {/* Hint when nothing is selected */}
        {!selected && (
          <div className="fade-up absolute left-[1040px] top-[300px] w-[300px] text-[13px] leading-relaxed text-white/45">
            <div className="mb-3 h-px w-10 bg-coral" />
            {events.length > 0
              ? `${events.length} événement${events.length > 1 ? 's' : ''} recensé${events.length > 1 ? 's' : ''} en ${year}. Sélectionnez un point lumineux pour ouvrir son résumé.`
              : `Aucun événement ne correspond à vos filtres en ${year}.`}
          </div>
        )}

        {/* Bottom-left legend */}
        <div className="absolute bottom-10 left-12 flex items-center gap-6 text-[11px] tracking-[0.2em] text-white/40">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-coral shadow-[0_0_8px_#FF6B6B]" /> ÉVÉNEMENT
          </span>
          <span>{seen.size} CONSULTÉ{seen.size > 1 ? 'S' : ''}</span>
        </div>

        {/* Login entry */}
        <button
          onClick={(e) => { e.stopPropagation(); onLogin() }}
          className="absolute bottom-9 right-12 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white/60 transition hover:border-coral hover:text-coral hover:shadow-[0_0_20px_rgba(255,107,107,0.4)]"
          aria-label="Connexion"
          title="Connexion"
        >
          <EyeMark className="h-5 w-5" />
        </button>
      </div>

      {overlay === 'filters' && <FiltersModal filters={filters} setFilters={setFilters} onClose={() => setOverlay(null)} />}
      {overlay === 'roulette' && <Roulette coins={coins} setCoins={setCoins} onClose={() => setOverlay(null)} />}
    </div>
  )
}
