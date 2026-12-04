import { useRef, useState } from 'react'
import { playRouletteCue } from '../components/AudioManager'
import { CoinIcon } from '../components/CoinIcon'

type Segment = { label: string; mult: number; jackpot?: boolean; quip: string }

const SEGMENTS: Segment[] = [
  { label: 'Krach boursier', mult: 0, quip: 'Vos économies se sont évaporées en 4 minutes.' },
  { label: 'Pandémie', mult: 2, quip: 'Vous aviez misé sur les masques. Le malheur des uns…' },
  { label: 'Censure totale', mult: 0, quip: 'Ce résultat n’a jamais existé.' },
  { label: 'Crise énergétique', mult: 3, quip: 'Le baril flambe. Vos actions aussi.' },
  { label: 'Faillite', mult: 0, quip: 'Votre banque a fermé ses portes. Aucun renflouement prévu.' },
  { label: 'Guerre civile', mult: 2, quip: 'Les marchands d’armes vous saluent.' },
  { label: 'Famine', mult: 0, quip: 'Les greniers sont vides. Vos pièces aussi.' },
  { label: 'JACKPOT +10 000 PIÈCES', mult: 0, jackpot: true, quip: 'Le système vous sourit. Pour l’instant.' },
  { label: 'Surveillance de masse', mult: 1, quip: 'Mise rendue. Nous savons où vous habitez.' },
  { label: 'Exode climatique', mult: 0, quip: 'Votre mise est partie vers le nord.' },
  { label: 'Coup d’État', mult: 1.5, quip: 'Le nouveau régime récompense les loyaux.' },
  { label: 'Effondrement', mult: 0, quip: 'Il n’y a plus rien à parier.' },
]

const N = SEGMENTS.length
const STEP = 360 / N
const R = 560
const CX = 720
const CY = 960

const pt = (deg: number, r: number) => {
  const a = (deg * Math.PI) / 180
  return [CX + r * Math.sin(a), CY - r * Math.cos(a)]
}

function segPath(i: number) {
  const a0 = i * STEP - STEP / 2
  const a1 = a0 + STEP
  const [x0, y0] = pt(a0, R)
  const [x1, y1] = pt(a1, R)
  return `M${CX},${CY} L${x0},${y0} A${R},${R} 0 0 1 ${x1},${y1} Z`
}

const STAKES = [100, 250, 500]

type Props = { coins: number; setCoins: (fn: (c: number) => number) => void; onClose: () => void }

export function Roulette({ coins, setCoins, onClose }: Props) {
  const [rotation, setRotation] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const [stake, setStake] = useState(250)
  const [result, setResult] = useState<{ seg: Segment; delta: number } | null>(null)
  const timer = useRef<number>(0)

  const spin = () => {
    if (spinning || coins < stake) return
    setResult(null)
    setSpinning(true)
    playRouletteCue('spin')
    setCoins((c) => c - stake)
    const jackpotIdx = SEGMENTS.findIndex((s) => s.jackpot)
    let target = Math.floor(Math.random() * N)
    if (target === jackpotIdx && Math.random() > 0.35) target = (target + 1) % N
    const jitter = (Math.random() - 0.5) * STEP * 0.7
    const base = rotation - (rotation % 360)
    const next = base + 360 * 6 + (360 - target * STEP) + jitter
    setRotation(next)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      const seg = SEGMENTS[target]
      const win = seg.jackpot ? 10000 : Math.round(stake * seg.mult)
      playRouletteCue(win >= stake ? 'win' : 'loss')
      setCoins((c) => c + win)
      setResult({ seg, delta: win - stake })
      setSpinning(false)
    }, 5600)
  }

  return (
    <div className="absolute inset-0 z-20 overflow-hidden bg-abyss/80" onClick={() => !spinning && onClose()}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,rgba(255,107,107,0.18),transparent_70%)]" />

      {/* Controls */}
      <div className="fade-up absolute left-1/2 top-[118px] z-10 w-[760px] -translate-x-1/2 text-center" onClick={(e) => e.stopPropagation()}>
        <p className="text-[11px] tracking-[0.5em] text-coral">ROUE DU DESTIN</p>
        <h2 className="mt-3 text-[34px] font-semibold leading-tight">Pariez sur la prochaine catastrophe.</h2>
        <div className="mt-7 flex items-center justify-center gap-3">
          <span className="mr-2 text-[11px] tracking-[0.3em] text-white/45">MISE</span>
          {STAKES.map((s) => (
            <button
              key={s}
              disabled={spinning}
              onClick={() => setStake(s)}
              className={`h-10 min-w-[76px] border px-4 text-[13px] tabular-nums transition ${
                stake === s ? 'border-coral bg-coral/15 text-coral' : 'border-white/25 text-white/70 hover:border-white/60'
              }`}
            >
              {s}
            </button>
          ))}
          <button
            onClick={spin}
            disabled={spinning || coins < stake}
            className="ml-4 h-10 bg-coral px-7 z-10 text-[12px] font-semibold tracking-[0.3em] text-abyss shadow-[0_0_30px_rgba(255,107,107,0.5)] transition hover:shadow-[0_0_50px_rgba(255,107,107,0.8)] disabled:opacity-40"
          >
            {spinning ? 'EN COURS…' : 'LANCER'}
          </button>
        </div>
        <div className="mt-5 h-12">
          {result && (
            <div className="fade-up">
              <div className={`text-[18px] font-semibold ${result.seg.jackpot ? 'text-[#F5C451]' : result.delta >= 0 ? 'text-white' : 'text-coral'}`}>
                {result.seg.jackpot ? 'JACKPOT' : result.seg.label} · {result.delta >= 0 ? '+' : '−'}
                {Math.abs(result.delta).toLocaleString('fr-FR')} pièces
              </div>
              <div className="mt-1 text-[13px] text-white/50">{result.seg.quip}</div>
            </div>
          )}
        </div>
      </div>

      <button
        onClick={(e) => { e.stopPropagation(); if (!spinning) onClose() }}
        className="absolute right-12 top-[110px] z-10 text-[12px] tracking-[0.3em] text-white/50 hover:text-coral"
      >
        FERMER ×
      </button>

      {/* Wheel */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 900" onClick={(e) => e.stopPropagation()}>
        <defs>
          <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFF3B0" />
            <stop offset="0.45" stopColor="#F5C451" />
            <stop offset="1" stopColor="#B07A12" />
          </linearGradient>
          <radialGradient id="hub">
            <stop offset="0" stopColor="#1a2c44" />
            <stop offset="1" stopColor="#05070D" />
          </radialGradient>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="10" />
          </filter>
        </defs>

        <circle cx={CX} cy={CY} r={R + 26} fill="#05070D" stroke="#FF6B6B" strokeOpacity="0.35" strokeWidth="1" />
        <circle cx={CX} cy={CY} r={R + 30} fill="none" stroke="#FF6B6B" strokeOpacity="0.4" strokeWidth="6" filter="url(#glow)" />

        <g
          style={{
            transform: `rotate(${rotation}deg)`,
            transformOrigin: `${CX}px ${CY}px`,
            transition: spinning ? 'transform 5.5s cubic-bezier(0.12, 0.6, 0.08, 1)' : 'none',
          }}
        >
          {SEGMENTS.map((s, i) => {
            const fill = s.jackpot ? 'url(#gold)' : i % 2 === 0 ? '#0D1B2A' : '#FF6B6B'
            const text = s.jackpot ? '#3a2600' : i % 2 === 0 ? '#ffffff' : '#05070D'
            return (
              <g key={i}>
                <path d={segPath(i)} fill={fill} stroke="#05070D" strokeWidth="3" />
                <g transform={`rotate(${i * STEP} ${CX} ${CY})`}>
                  <text
                    x={CX}
                    y={CY - R + 42}
                    transform={`rotate(90 ${CX} ${CY - R + 42})`}
                    fill={text}
                    fontFamily="Space Grotesk, sans-serif"
                    fontWeight={s.jackpot ? 700 : 600}
                    fontSize={s.jackpot ? 19 : 21}
                    letterSpacing="1.5"
                    dominantBaseline="middle"
                  >
                    {s.label.toUpperCase()}
                  </text>
                  {!s.jackpot && (
                    <text
                      x={CX}
                      y={CY - 170}
                      textAnchor="middle"
                      fill={text}
                      opacity="0.6"
                      fontFamily="Space Grotesk, sans-serif"
                      fontSize="14"
                    >
                      ×{s.mult}
                    </text>
                  )}
                  {/* rim studs */}
                  <circle cx={pt(STEP / 2, R + 13)[0]} cy={pt(STEP / 2, R + 13)[1]} r="4" fill="#FF6B6B" opacity="0.8" />
                </g>
              </g>
            )
          })}
        </g>

        <circle cx={CX} cy={CY} r="140" fill="url(#hub)" stroke="#FF6B6B" strokeOpacity="0.5" />

        {/* Pointer */}
        <g transform={`translate(${CX} ${CY - R - 34})`}>
          <path d="M-22 -6 L22 -6 L0 40 Z" fill="#FF6B6B" filter="url(#glow)" opacity="0.8" />
          <path d="M-20 -6 L20 -6 L0 38 Z" fill="#FF6B6B" stroke="#fff" strokeWidth="2" />
        </g>
      </svg>

      <div className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 text-center">
        <div className="text-[10px] tracking-[0.35em] text-white/45">SOLDE</div>
        <div className="flex items-center justify-center gap-2 text-[26px] font-semibold tabular-nums text-[#F5C451]">
          <CoinIcon className="h-7 w-7" />
          {coins.toLocaleString('fr-FR')}
        </div>
      </div>
    </div>
  )
}
