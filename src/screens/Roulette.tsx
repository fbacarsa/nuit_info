import { useRef, useState } from 'react'
import { playRouletteCue } from '../components/AudioManager'
import { CoinIcon } from '../components/CoinIcon'
import { DepositModal } from './DepositModal'
import { SEGMENTS, pt, segPath, STAKES, N, STEP, R, CX, CY, Segment } from '@/data'

type Props = { coins: number; setCoins: (fn: (c: number) => number) => void; onClose: () => void }

export function Roulette({ coins, setCoins, onClose }: Props) {
  const [rotation, setRotation] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const [stake, setStake] = useState(250)
  const [result, setResult] = useState<{ seg: Segment; delta: number } | null>(null)
  const [depositOpen, setDepositOpen] = useState(false)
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
    <div
      className={`absolute inset-0 ${depositOpen ? 'z-[60]' : 'z-20'} overflow-hidden bg-abyss/80 transition-colors duration-700`}
      onClick={() => !spinning && onClose()}
    >
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 100%, var(--mood-glow), transparent 70%)' }}
      />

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
              className={`h-10 min-w-[76px] border px-4 text-[13px] tabular-nums transition ${stake === s ? 'border-coral bg-coral/15 text-coral' : 'border-white/25 text-white/70 hover:border-white/60'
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

        <circle cx={CX} cy={CY} r={R + 26} fill="#05070D" stroke="var(--mood-accent)" strokeOpacity="0.35" strokeWidth="1" />
        <circle cx={CX} cy={CY} r={R + 30} fill="none" stroke="var(--mood-accent)" strokeOpacity="0.4" strokeWidth="6" filter="url(#glow)" />

        <g
          style={{
            transform: `rotate(${rotation}deg)`,
            transformOrigin: `${CX}px ${CY}px`,
            transition: spinning ? 'transform 5.5s cubic-bezier(0.12, 0.6, 0.08, 1)' : 'none',
          }}
        >
          {SEGMENTS.map((s, i) => {
            const fill = s.jackpot ? 'url(#gold)' : i % 2 === 0 ? 'var(--mood-depth)' : 'var(--mood-accent)'
            const text = s.jackpot ? '#3a2600' : i % 2 === 0 ? '#ffffff' : '#05070D'
            return (
              <g key={i}>
                <path d={segPath(i)} fill={fill} stroke="#05070D" strokeWidth="3" style={{ transition: 'fill 700ms ease' }} />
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
                  <circle cx={pt(STEP / 2, R + 13)[0]} cy={pt(STEP / 2, R + 13)[1]} r="4" fill="var(--mood-accent)" opacity="0.8" />
                </g>
              </g>
            )
          })}
        </g>

        <circle cx={CX} cy={CY} r="140" fill="url(#hub)" stroke="var(--mood-accent)" strokeOpacity="0.5" />

        {/* Pointer */}
        <g transform={`translate(${CX} ${CY - R - 34})`}>
          <path d="M-22 -6 L22 -6 L0 40 Z" fill="var(--mood-accent)" filter="url(#glow)" opacity="0.8" />
          <path d="M-20 -6 L20 -6 L0 38 Z" fill="var(--mood-accent)" stroke="#fff" strokeWidth="2" />
        </g>
      </svg>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
        <div className="pointer-events-none">
          <div className="text-[10px] tracking-[0.35em] text-white/45">SOLDE</div>
          <div className="flex items-center justify-center gap-2 text-[26px] font-semibold tabular-nums text-[#F5C451]">
            <CoinIcon className="h-7 w-7" />
            {coins.toLocaleString('fr-FR')}
          </div>
        </div>
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            setDepositOpen(true)
          }}
          className="mt-2 border border-[#F5C451]/50 px-4 py-2 text-[10px] font-medium tracking-[0.2em] text-[#F5C451] transition hover:border-[#F5C451] hover:bg-[#F5C451]/10"
        >
          + AJOUTER DES FONDS
        </button>
      </div>

      {depositOpen && <DepositModal coins={coins} setCoins={setCoins} onClose={() => setDepositOpen(false)} />}
    </div>
  )
}
