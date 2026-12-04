import type { CSSProperties } from 'react'

const BASE_ACCENT = [255, 107, 107] as const
const HIGH_BALANCE_ACCENT = [34, 211, 238] as const
const LOW_BALANCE_ACCENT = [255, 38, 63] as const
const BASE_DEPTH = [13, 27, 42] as const
const HIGH_BALANCE_DEPTH = [10, 36, 72] as const

type RGB = readonly [number, number, number]

type EconomyMoodStyle = CSSProperties & {
    '--mood-accent': string
    '--mood-glow': string
    '--mood-depth': string
}

function mixColor(from: RGB, to: RGB, amount: number): RGB {
    return from.map((channel, index) => Math.round(channel + (to[index] - channel) * amount)) as unknown as RGB
}

function toRgb(color: RGB): string {
    return color.join(', ')
}

export function getEconomyMoodStyle(coins: number): EconomyMoodStyle {
    const highBalance = Math.min(1, Math.max(0, (coins - 2000) / 4000))
    const lowBalance = Math.min(1, Math.max(0, (800 - coins) / 800))
    const accent = highBalance > 0
        ? mixColor(BASE_ACCENT, HIGH_BALANCE_ACCENT, highBalance)
        : mixColor(BASE_ACCENT, LOW_BALANCE_ACCENT, lowBalance)
    const depth = mixColor(BASE_DEPTH, HIGH_BALANCE_DEPTH, highBalance)
    const intensity = Math.max(highBalance, lowBalance)

    return {
        '--mood-accent': `rgb(${toRgb(accent)})`,
        '--mood-glow': `rgb(${toRgb(accent)} / ${(0.18 + intensity * 0.3).toFixed(2)})`,
        '--mood-depth': `rgb(${toRgb(depth)})`,
    }
}