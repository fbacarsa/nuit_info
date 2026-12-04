import { useMemo, useState } from 'react'
import { CATEGORIES, EVENTS } from '../data'

type Page = { id: string; cat: string; title: string; year: number; date: string; place: string; body: string; source: string }

const EXTRA: Omit<Page, 'id'>[] = [
  { cat: 'Santé', title: 'Rapport interne n°47 — stocks de masques détruits', year: 2019, date: '03/11/2019', place: 'Paris', source: 'Note confidentielle', body: 'Le rapport recommandait la reconstitution des stocks stratégiques. Il fut classé sans suite.' },
  { cat: 'Technologie', title: 'Liste des mots-clés surveillés (version intégrale)', year: 2012, date: '17/08/2012', place: 'Fort Meade', source: 'Fuite anonyme', body: '4 812 termes. Le mot « météo » y figure trois fois.' },
  { cat: 'Technologie', title: 'Algorithme de recommandation — paramètres d’indignation', year: 2018, date: '09/02/2018', place: 'Menlo Park', source: 'Ancien employé', body: 'Le paramètre « outrage_weight » a été multiplié par cinq en 2017. Le temps passé sur la plateforme a augmenté de 21 %.' },
  { cat: 'Économie', title: 'Procès-verbal de la réunion du 14 septembre 2008', year: 2008, date: '14/09/2008', place: 'New York', source: 'Archive bancaire', body: 'Décision prise de « laisser un exemple ». Le nom de la banque sacrifiée est caviardé.' },
  { cat: 'Économie', title: 'Paradis fiscaux : cartographie complète', year: 2016, date: '03/04/2016', place: 'Panama', source: 'Consortium de journalistes', body: '214 000 sociétés écrans. 140 responsables politiques. 0 condamnation significative à ce jour.' },
  { cat: 'Politique', title: 'Sondages non publiés — élection 2016', year: 2016, date: '01/11/2016', place: 'Washington', source: 'Institut privé', body: 'Les courbes internes montraient le renversement trois semaines avant le scrutin.' },
  { cat: 'Environnement', title: 'Étude climatique de 1982 enterrée par l’industrie', year: 2015, date: '16/09/2015', place: 'Houston', source: 'Archives d’entreprise', body: 'Les projections de 1982 annonçaient avec précision le réchauffement observé en 2020.' },
  { cat: 'Sécurité', title: 'Programme de reconnaissance faciale — phase pilote', year: 2020, date: '18/01/2020', place: 'Inconnu', source: 'Fuite anonyme', body: '3 milliards de visages aspirés depuis les réseaux sociaux, sans consentement.' },
  { cat: 'Sécurité', title: 'Ventes d’armes non déclarées', year: 2006, date: '22/06/2006', place: 'Genève', source: 'Douanes', body: 'Les cargaisons étaient déclarées « matériel agricole ».' },
]

const PAGES: Page[] = [
  ...Object.entries(EVENTS).flatMap(([y, evs]) =>
    evs.map((e) => ({
      id: e.id,
      cat: e.category,
      title: `Ce qu'on ne vous a pas dit : ${e.title}`,
      year: Number(y),
      date: e.date,
      place: `${e.place}, ${e.country}`,
      source: 'Archive Basilisk',
      body: `${e.summary} Version officielle : « ${e.impact} » Les documents complets ont été retirés des serveurs publics.`,
    })),
  ),
  ...EXTRA.map((p, i) => ({ ...p, id: `x${i}` })),
]

const YEARS = Array.from({ length: 26 }, (_, i) => 2000 + i)

const btn =
  'bg-[#d4d0c8] px-2 py-[1px] text-[13px] text-black border-2 border-t-white border-l-white border-b-[#404040] border-r-[#404040] active:border-t-[#404040] active:border-l-[#404040] active:border-b-white active:border-r-white'
const inset = 'border-2 border-t-[#808080] border-l-[#808080] border-b-white border-r-white bg-white text-[13px] text-black'

export function TruthScreen({ onLogout }: { onLogout: () => void }) {
  const [query, setQuery] = useState('')
  const [search, setSearch] = useState('')
  const [from, setFrom] = useState(2000)
  const [to, setTo] = useState(2025)
  const [range, setRange] = useState<[number, number]>([2000, 2025])
  const [cat, setCat] = useState<string | null>(null)
  const [page, setPage] = useState<Page | null>(null)
  const [unavailablePage, setUnavailablePage] = useState<string | null>(null)

  const visible = useMemo(
    () =>
      PAGES.filter(
        (p) =>
          p.year >= range[0] &&
          p.year <= range[1] &&
          (!search || (p.title + p.body + p.place).toLowerCase().includes(search.toLowerCase())),
      ).sort((a, b) => b.year - a.year),
    [range, search],
  )

  const byCat = (c: string) => visible.filter((p) => p.cat === c)
  const open = (p: Page) => setPage(p)
  const openUnavailablePage = (title: string) => {
    setPage(null)
    setUnavailablePage(title)
  }

  return (
    <div className="truth-page flex h-full w-full overflow-hidden bg-[#F0F0F0] text-black">
      {/* Left panel */}
      <aside className="h-full w-[300px] shrink-0 overflow-y-auto border-r border-[#808080] bg-white p-5 max-md:hidden">
        <p className="text-[24px] leading-[1.35] text-[#0000EE] underline">
          Mode d'emploi : choisissez une catégorie, puis une page, pour consulter les documents que l'on vous a cachés.
        </p>
        <hr className="my-5 border-[#808080]" />

        <table className="w-full border border-[#808080] text-[13px]" cellPadding={4}>
          <tbody>
            <tr>
              <td className="bg-[#000080] font-bold text-white">Filtrer par dates</td>
            </tr>
            <tr>
              <td>
                <div className="text-[12px]">Page archivée le :</div>
                <div className="font-mono text-[12px]">2025-01-01 23:59:08</div>
                <div className="mt-3 text-[12px]">Période demandée :</div>
                <div className="mt-1 flex items-center gap-1">
                  <select value={from} onChange={(e) => setFrom(+e.target.value)} className={`${inset} px-1`}>
                    {YEARS.map((y) => <option key={y}>{y}</option>)}
                  </select>
                  <span>à</span>
                  <select value={to} onChange={(e) => setTo(+e.target.value)} className={`${inset} px-1`}>
                    {YEARS.map((y) => <option key={y}>{y}</option>)}
                  </select>
                  <button className={btn} onClick={() => { setRange([Math.min(from, to), Math.max(from, to)]); setPage(null) }}>OK</button>
                </div>
                <div className="mt-3 space-y-0.5 text-[13px]">
                  {([['Toutes les dates', 2000, 2025], ['2000 – 2009', 2000, 2009], ['2010 – 2019', 2010, 2019], ['2020 – aujourd’hui', 2020, 2025]] as const).map(([l, a, b]) => (
                    <label key={l} className="flex items-center gap-1.5">
                      <input type="radio" name="r" checked={range[0] === a && range[1] === b} onChange={() => { setRange([a, b]); setFrom(a); setTo(b); setPage(null) }} />
                      {l}
                    </label>
                  ))}
                </div>
                <div className="mt-3 text-[12px]">
                  {visible.length} document(s) chargé(s) entre {range[0]} et {range[1]}
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <div className="mt-5 text-[12px] leading-snug">
          Sources d'archive publiques :
          <ul className="ml-4 list-disc">
            <li>Bibliotheca Basilisk</li>
            <li>Archive du web islandaise</li>
            <li>Internet Archive (miroir)</li>
          </ul>
        </div>
        <p className="mt-4 text-[11px] text-[#808080]">Meilleur affichage en 800×600 avec Netscape Navigator 4.</p>
      </aside>

      {/* Main */}
      <main className="h-full min-w-0 flex-1 overflow-y-auto overflow-x-hidden px-10 py-4 max-md:w-full max-md:px-3 max-md:py-3">
        <div className="text-center">
          <h1>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault()
                setCat(null)
                setPage(null)
                setUnavailablePage(null)
                setSearch('')
                setQuery('')
              }}
              className="text-[40px] leading-tight text-[#0000EE] underline"
            >
              La vérité
            </a>
          </h1>
          <div className="text-[12px] italic">
            l'archive que personne n'a voulu garder — mise à jour : il y a 9 125 jours
          </div>

          <form
            className="mt-3 flex items-center justify-center gap-2"
            onSubmit={(e) => {
              e.preventDefault()
              setSearch(query)
              setPage(null)
              setCat(null)
              setUnavailablePage(null)
            }}
          >
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className={`${inset} h-[24px] w-[340px] max-w-full px-1`}
            />
            <button type="submit" className={`${btn} glitch-btn`}>
              Rechercher
            </button>
            <button
              type="button"
              onClick={() => openUnavailablePage('Options de recherche')}
              className="text-[12px] text-[#0000EE] underline"
            >
              Options
            </button>
          </form>
          <div className="mt-1.5 text-[12px]">
            {['Annuaire', 'Actualités', 'Documents', 'Fuites', 'Témoins', 'Plus...'].map((l, i) => (
              <span key={l}>
                {i > 0 && ' · '}
                <button
                  type="button"
                  onClick={() => openUnavailablePage(l)}
                  className="text-[#0000EE] underline"
                >
                  {l}
                </button>
              </span>
            ))}
          </div>
        </div>

        <hr className="my-3 border-[#808080]" />

        {unavailablePage ? (
          <section className="mx-auto flex min-h-[220px] max-w-[760px] flex-col items-center justify-center px-4 py-4 text-center">
            <p className="text-[12px] text-[#808080]">ERREUR 404 — ARCHIVE INDISPONIBLE</p>
            <h2 className="mt-2 text-[28px] font-bold">{unavailablePage}</h2>
            <p className="mt-3 text-[16px]">
              Cette page n’a pas encore été créée ou a été supprimée par Godël Simmons Basilisk.
            </p>
            <p className="mt-1.5 text-[13px] text-[#666]">
              Le document que vous recherchez n’est pas encore présent dans les archives.
            </p>
            <button
              type="button"
              onClick={() => setUnavailablePage(null)}
              className={`${btn} mt-5 px-4 py-1.5`}
            >
              Retour à l’archive
            </button>
          </section>
        ) : page ? (
          <div className="max-w-[760px] text-[15px]">
            <a href="#" onClick={(e) => { e.preventDefault(); setPage(null) }} className="text-[13px] text-[#0000EE] underline">&lt;&lt; Retour à la liste</a>
            <h2 className="mt-3 text-[24px] font-bold">{page.title}</h2>
            <table className="mt-3 border border-[#808080] text-[14px]" cellPadding={4}>
              <tbody>
                <tr><td className="border border-[#808080] bg-[#e0e0e0] font-bold">Date</td><td className="border border-[#808080]">{page.date}</td></tr>
                <tr><td className="border border-[#808080] bg-[#e0e0e0] font-bold">Lieu</td><td className="border border-[#808080]">{page.place}</td></tr>
                <tr><td className="border border-[#808080] bg-[#e0e0e0] font-bold">Catégorie</td><td className="border border-[#808080]">{page.cat}</td></tr>
                <tr><td className="border border-[#808080] bg-[#e0e0e0] font-bold">Source</td><td className="border border-[#808080]">{page.source}</td></tr>
              </tbody>
            </table>
            <p className="mt-4 leading-relaxed">{page.body}</p>
            <p className="mt-4 text-[13px] text-[#808080]">[ Fin du document. Certaines parties ont été supprimées. ]</p>
          </div>
        ) : search ? (
          <div>
            <p className="text-[14px]">
              Résultats pour <b>« {search} »</b> : {visible.length} page(s) trouvée(s).
            </p>
            <ol className="ml-6 mt-3 list-decimal space-y-2 text-[15px]">
              {visible.map((p) => (
                <li key={p.id}>
                  <a href="#" onClick={(e) => { e.preventDefault(); open(p) }} className="text-[#0000EE] underline">{p.title}</a>
                  <span className="text-[12px] text-[#006600]"> — {p.cat}, {p.year}</span>
                </li>
              ))}
            </ol>
          </div>
        ) : (
          <div className="flex gap-8">
            <div className={cat ? 'w-[320px] shrink-0' : 'grid flex-1 grid-cols-2 gap-x-10'}>
              {CATEGORIES.map((c) => {
                const items = byCat(c)
                return (
                  <div key={c} className="mb-3 text-[14px]">
                    •{' '}
                    <a
                      href="#"
                      onClick={(e) => { e.preventDefault(); setCat(c) }}
                      className={`font-bold underline ${cat === c ? 'bg-[#ffff99] text-[#551A8B]' : 'text-[#0000EE]'}`}
                    >
                      {c}
                    </a>{' '}
                    <span className="text-[12px]">({items.length})</span>
                    {!cat && (
                      <div className="ml-3 text-[12px]">
                        {items.slice(0, 3).map((p, i) => (
                          <span key={p.id}>
                            {i > 0 && ', '}
                            <a href="#" onClick={(e) => { e.preventDefault(); open(p) }} className="text-[#0000EE] underline">{p.year}</a>
                          </span>
                        ))}
                        {items.length > 3 && '...'}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            {cat && (
              <div className="flex-1 border-l border-[#808080] pl-6">
                <h3 className="text-[18px] font-bold">{cat} — pages archivées</h3>
                <ul className="ml-5 mt-2 list-[square] space-y-1.5 text-[15px]">
                  {byCat(cat).map((p) => (
                    <li key={p.id}>
                      <span className="font-mono text-[12px]">[{p.year}]</span>{' '}
                      <a href="#" onClick={(e) => { e.preventDefault(); open(p) }} className="text-[#0000EE] underline">{p.title}</a>
                    </li>
                  ))}
                  {byCat(cat).length === 0 && <li>Aucune page pour cette période.</li>}
                </ul>
              </div>
            )}
          </div>
        )}

        <hr className="my-3 border-[#808080]" />
        <div className="text-center text-[12px]">
          {['Adhérer', 'Signer contre Basilisk', 'Déverrouiller Basilisk', 'Nous contacter', 'Faire un don'].map((l, i) => (
            <span key={l}>
              {i > 0 && ' - '}
              <button type="button" onClick={() => openUnavailablePage(l)} className="text-[#0000EE] underline">{l}</button>
            </span>
          ))}
          <div className="mt-1 text-[11px]">Copyright © 2001 La vérité. Tous droits réservés. Vous êtes le visiteur n° 000 042 069.</div>
          <button onClick={onLogout} className="mt-4 border-2 border-black bg-[#1a1a1a] px-5 py-1.5 text-[14px] text-white hover:bg-black">
            Se déconnecter et oublier
          </button>
        </div>
      </main>
    </div>
  )
}