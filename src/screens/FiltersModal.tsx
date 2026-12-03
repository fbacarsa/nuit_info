import { useState } from 'react'
import { CATEGORIES, IMPORTANCES, ZONES } from '../data'
import type { Filters } from '../App'

type Props = { filters: Filters; setFilters: (f: Filters) => void; onClose: () => void }

export function FiltersModal({ filters, setFilters, onClose }: Props) {
  const [draft, setDraft] = useState<Filters>({
    importance: new Set(filters.importance),
    category: new Set(filters.category),
    country: new Set(filters.country),
  })

  const toggle = (key: keyof Filters, value: string) => {
    const next = new Set(draft[key])
    next.has(value) ? next.delete(value) : next.add(value)
    setDraft({ ...draft, [key]: next })
  }
  const toggleMany = (key: keyof Filters, values: string[]) => {
    const all = values.every((v) => draft[key].has(v))
    const next = new Set(draft[key])
    values.forEach((v) => (all ? next.delete(v) : next.add(v)))
    setDraft({ ...draft, [key]: next })
  }

  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center bg-abyss/75" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="fade-up w-[760px] bg-white text-[#0A0F18] shadow-[0_40px_120px_rgba(0,0,0,0.7)]"
      >
        <div className="flex items-center justify-between border-b border-[#0A0F18]/10 px-10 py-7">
          <div>
            <div className="text-[10px] tracking-[0.3em] text-[#0A0F18]/45">AFFINER L’EXPLORATION</div>
            <h2 className="mt-1 text-[26px] font-semibold tracking-[-0.01em]">Filtrer par</h2>
          </div>
          <button onClick={onClose} className="flex h-9 w-9 items-center justify-center border border-[#0A0F18]/15 text-[18px] hover:border-coral hover:text-coral" aria-label="Fermer">
            ×
          </button>
        </div>

        <div className="grid grid-cols-[1.25fr_1fr] gap-10 px-10 py-8">
          <section>
            <Heading>Zones géographiques</Heading>
            <div className="space-y-5">
              {ZONES.map((z) => (
                <div key={z.continent}>
                  <Check
                    bold
                    checked={z.countries.every((c) => draft.country.has(c))}
                    partial={z.countries.some((c) => draft.country.has(c))}
                    onChange={() => toggleMany('country', z.countries)}
                    label={z.continent}
                  />
                  <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-2 pl-7">
                    {z.countries.map((c) => (
                      <Check key={c} checked={draft.country.has(c)} onChange={() => toggle('country', c)} label={c} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="space-y-8 border-l border-[#0A0F18]/10 pl-10">
            <section>
              <Heading>Catégories</Heading>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                {CATEGORIES.map((c) => (
                  <Check key={c} checked={draft.category.has(c)} onChange={() => toggle('category', c)} label={c} />
                ))}
              </div>
            </section>
            <section>
              <Heading>Importance</Heading>
              <div className="space-y-2.5">
                {IMPORTANCES.map((c) => (
                  <Check key={c} checked={draft.importance.has(c)} onChange={() => toggle('importance', c)} label={c} />
                ))}
              </div>
            </section>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#0A0F18]/10 px-10 py-5">
          <button
            onClick={() =>
              setDraft({
                importance: new Set(IMPORTANCES),
                category: new Set(CATEGORIES),
                country: new Set(ZONES.flatMap((z) => z.countries)),
              })
            }
            className="text-[13px] text-[#0A0F18]/55 underline-offset-4 hover:text-coral hover:underline"
          >
            Tout réinitialiser
          </button>
          <div className="flex gap-3">
            <button onClick={onClose} className="border border-[#0A0F18]/20 px-6 py-2.5 text-[12px] tracking-[0.25em] hover:border-[#0A0F18]">
              ANNULER
            </button>
            <button
              onClick={() => { setFilters(draft); onClose() }}
              className="bg-[#0A0F18] px-6 py-2.5 text-[12px] tracking-[0.25em] text-white transition hover:bg-coral hover:text-[#0A0F18]"
            >
              APPLIQUER
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-4 flex items-center gap-2 text-[11px] font-semibold tracking-[0.28em] text-[#0A0F18]/60">
      <span className="h-px w-4 bg-coral" />
      {String(children).toUpperCase()}
    </h3>
  )
}

function Check({
  checked, partial, onChange, label, bold,
}: { checked: boolean; partial?: boolean; onChange: () => void; label: string; bold?: boolean }) {
  return (
    <label className="group flex cursor-pointer items-center gap-3 text-[14px]">
      <input type="checkbox" checked={checked} onChange={onChange} className="sr-only" />
      <span
        className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center border transition ${
          checked ? 'border-coral bg-coral' : partial ? 'border-coral' : 'border-[#0A0F18]/30 group-hover:border-coral'
        }`}
      >
        {checked ? (
          <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="white" strokeWidth="2">
            <path d="M2.5 6.2 5 8.5l4.5-5" />
          </svg>
        ) : partial ? (
          <span className="h-0.5 w-2 bg-coral" />
        ) : null}
      </span>
      <span className={bold ? 'font-semibold' : 'text-[#0A0F18]/80'}>{label}</span>
    </label>
  )
}
