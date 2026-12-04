import { useEffect, useRef, useState } from 'react'
import type { Screen } from '../App'
import globeTrack from '../audio/globe-ambient.mp3'
import rouletteTrack from '../audio/roulette-tension.mp3'
import truthTrack from '../audio/truth-crt.mp3'

type TrackKey = 'globe' | 'roulette' | 'truth'
type RouletteCue = 'spin' | 'win' | 'loss'
type AudioNote = {
  frequency: number
  endFrequency?: number
  duration: number
  volume: number
  type: OscillatorType
  delay?: number
}

const ROULETTE_CUE_EVENT = 'ndi:roulette-audio-cue'

export function playRouletteCue(cue: RouletteCue) {
  window.dispatchEvent(new CustomEvent<RouletteCue>(ROULETTE_CUE_EVENT, { detail: cue }))
}

const TRACKS: Record<TrackKey, { src: string; maxVolume: number }> = {
  globe: { src: globeTrack, maxVolume: 0.25 },
  roulette: { src: rouletteTrack, maxVolume: 0.35 },
  truth: { src: truthTrack, maxVolume: 1 },
}

function getTrackForScreen(screen: Screen, rouletteSpinning: boolean): TrackKey | null {
  if (screen === 'index') return null
  if (screen === 'roulette' && rouletteSpinning) return 'roulette'
  if (screen === 'truth') return 'truth'
  return 'globe' // 'globe', 'filters', 'login'
}

export function AudioManager({ screen }: { screen: Screen }) {
  const [muted, setMuted] = useState(false)
  const [unlocked, setUnlocked] = useState(false)
  const [rouletteSpinning, setRouletteSpinning] = useState(false)
  const audioContextRef = useRef<AudioContext | null>(null)
  const audioRefs = useRef<Record<TrackKey, HTMLAudioElement | null>>({
    globe: null,
    roulette: null,
    truth: null,
  })

  // Déverrouille l'audio au premier clic utilisateur (contrainte navigateurs)
  useEffect(() => {
    const unlock = () => setUnlocked(true)
    window.addEventListener('pointerdown', unlock, { once: true })
    window.addEventListener('keydown', unlock, { once: true })
    return () => {
      window.removeEventListener('pointerdown', unlock)
      window.removeEventListener('keydown', unlock)
    }
  }, [])

  // Gestion des transitions entre les 3 pistes
  useEffect(() => {
    const activeTrack = getTrackForScreen(screen, rouletteSpinning)
    const keys: TrackKey[] = ['globe', 'roulette', 'truth']
    const timers: number[] = []

    keys.forEach((key) => {
      const audio = audioRefs.current[key]
      if (!audio) return

      const shouldPlay = unlocked && !muted && activeTrack === key
      const targetVol = shouldPlay ? TRACKS[key].maxVolume : 0

      if (shouldPlay) {
        if (audio.paused) {
          audio.volume = 0
          audio.play().catch(() => {
            // Lecture bloquée tant qu'il n'y a pas eu d'interaction
          })
        }
      }

      // Coupure nette quand on bascule sur "La vérité" pour marquer la rupture
      if (!shouldPlay && activeTrack === 'truth' && key !== 'truth') {
        audio.pause()
        audio.currentTime = 0
        audio.volume = 0
        return
      }

      // Fondu doux (fade in / fade out) pour les autres transitions
      const step = 0.02
      const interval = window.setInterval(() => {
        if (Math.abs(audio.volume - targetVol) <= step) {
          audio.volume = targetVol
          if (targetVol === 0 && !audio.paused) {
            audio.pause()
            if (key !== 'globe') audio.currentTime = 0
          }
          window.clearInterval(interval)
        } else {
          audio.volume += audio.volume < targetVol ? step : -step
        }
      }, 40)

      timers.push(interval)
    })

    return () => timers.forEach((id) => window.clearInterval(id))
  }, [screen, muted, unlocked, rouletteSpinning])

  useEffect(() => {
    const playCue = (event: Event) => {
      const cue = (event as CustomEvent<RouletteCue>).detail
      if (cue === 'spin') setRouletteSpinning(true)
      if (cue === 'win' || cue === 'loss') setRouletteSpinning(false)
      if (muted || !unlocked) return

      const notes: AudioNote[] =
        cue === 'spin'
          ? [{ frequency: 90, endFrequency: 260, duration: 1.1, volume: 0.08, type: 'sawtooth' }]
          : cue === 'win'
            ? [
                { frequency: 660, duration: 0.35, volume: 0.12, type: 'sine', delay: 0 },
                { frequency: 880, duration: 0.5, volume: 0.12, type: 'sine', delay: 0.13 },
              ]
            : [{ frequency: 220, endFrequency: 110, duration: 0.65, volume: 0.1, type: 'triangle' }]

      try {
        const context = audioContextRef.current ?? new AudioContext()
        audioContextRef.current = context
        if (context.state === 'suspended') {
          void context.resume().catch((error: unknown) => {
            console.error('Impossible de démarrer les effets audio de la roulette.', error)
          })
        }

        const now = context.currentTime
        notes.forEach(({ frequency, endFrequency, duration, volume, type, delay = 0 }) => {
          const oscillator = context.createOscillator()
          const gain = context.createGain()
          const start = now + delay
          oscillator.type = type
          oscillator.frequency.setValueAtTime(frequency, start)
          if (endFrequency) oscillator.frequency.exponentialRampToValueAtTime(endFrequency, start + duration)
          gain.gain.setValueAtTime(0.0001, start)
          gain.gain.exponentialRampToValueAtTime(volume, start + 0.03)
          gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
          oscillator.connect(gain)
          gain.connect(context.destination)
          oscillator.start(start)
          oscillator.stop(start + duration)
        })
      } catch (error) {
        console.error('Impossible de jouer un effet audio de la roulette.', error)
      }
    }

    window.addEventListener(ROULETTE_CUE_EVENT, playCue)
    return () => window.removeEventListener(ROULETTE_CUE_EVENT, playCue)
  }, [muted, unlocked])

  const isTruth = screen === 'truth'

  return (
    <>
      <audio ref={(el) => { audioRefs.current.globe = el }} src={TRACKS.globe.src} loop preload="auto" />
      <audio ref={(el) => { audioRefs.current.roulette = el }} src={TRACKS.roulette.src} loop preload="auto" />
      <audio ref={(el) => { audioRefs.current.truth = el }} src={TRACKS.truth.src} loop preload="auto" />

      {screen !== 'index' && (
        <button
          type="button"
          onClick={() => {
            setUnlocked(true)
            setMuted((m) => !m)
          }}
          aria-label={muted ? 'Activer le son' : 'Couper le son'}
          title={muted ? 'Activer le son' : 'Couper le son'}
          className={
            isTruth
              ? 'fixed bottom-3 right-3 z-50 border border-black bg-[#F0F0F0] px-2.5 py-1 font-serif text-xs text-black shadow-sm active:translate-y-px'
              : 'fixed bottom-9 right-28 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white/60 backdrop-blur-sm transition hover:border-coral hover:text-coral hover:shadow-[0_0_20px_rgba(255,107,107,0.4)]'
          }
        >
          {isTruth ? (
            muted ? '[SON : OFF]' : '[SON : ON]'
          ) : muted ? (
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M11 5L6 9H2v6h4l5 4V5zM22 9l-6 6M16 9l6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M11 5L6 9H2v6h4l5 4V5zM15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>
      )}
    </>
  )
}