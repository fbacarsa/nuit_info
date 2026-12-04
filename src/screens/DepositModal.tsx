import { useEffect, useState } from 'react'
import { CoinIcon } from '../components/CoinIcon'

type Props = {
  coins: number
  setCoins: (fn: (coins: number) => number) => void
  onClose: () => void
}

type PaymentMethod = 'card' | 'wallet'

const QUICK_AMOUNTS = [500, 1000, 2500, 5000]

export function DepositModal({ coins, setCoins, onClose }: Props) {
  const [amountInput, setAmountInput] = useState('1000')
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card')
  const [creditedAmount, setCreditedAmount] = useState<number | null>(null)

  const amount = Number(amountInput)
  const isValidAmount =
    Number.isSafeInteger(amount) && amount >= 100 && Number.isSafeInteger(coins + amount)
  const previewBalance = coins + (creditedAmount !== null ? 0 : isValidAmount ? amount : 0)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const addFunds = () => {
    if (!isValidAmount || creditedAmount !== null) return

    setCoins((currentCoins) => currentCoins + amount)
    setCreditedAmount(amount)
  }

  return (
    <div
      className="absolute inset-0 z-30 flex items-center justify-center bg-[#03050a]/80 px-6 backdrop-blur-sm"
      onClick={(event) => {
        event.stopPropagation()
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="deposit-title"
        className="fade-up max-h-[calc(100dvh-2rem)] w-full max-w-[820px] overflow-y-auto border border-white/10 bg-[#0b111b] text-white shadow-[0_35px_120px_rgba(0,0,0,0.75)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-white/10 px-8 py-3 sm:px-10">
          <div>
            <p className="text-[10px] tracking-[0.35em] text-[#F5C451]">ESPACE DE DÉMONSTRATION</p>
            <h2 id="deposit-title" className="mt-2 text-[26px] font-semibold tracking-tight">
              Ajouter des fonds
            </h2>
            <p className="mt-1 text-[13px] text-white/50">Rechargez votre solde de pièces fictives.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/15 text-[20px] text-white/60 transition hover:border-coral hover:text-coral"
            aria-label="Fermer la fenêtre de recharge"
          >
            ×
          </button>
        </div>

        <div className="grid gap-4 px-8 py-3 sm:px-10 md:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            <section aria-labelledby="amount-heading">
              <h3 id="amount-heading" className="mb-2 text-[11px] font-medium tracking-[0.25em] text-white/55">
                CHOISIR UN MONTANT
              </h3>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {QUICK_AMOUNTS.map((quickAmount) => (
                  <button
                    key={quickAmount}
                    type="button"
                    onClick={() => {
                      setAmountInput(String(quickAmount))
                      setCreditedAmount(null)
                    }}
                    className={`h-11 border text-[13px] tabular-nums transition ${
                      amountInput === String(quickAmount)
                        ? 'border-[#F5C451] bg-[#F5C451]/10 text-[#F5C451]'
                        : 'border-white/15 text-white/70 hover:border-white/40'
                    }`}
                  >
                    {quickAmount.toLocaleString('fr-FR')}
                  </button>
                ))}
              </div>
              <label className="mt-4 block text-[12px] text-white/55" htmlFor="deposit-amount">
                Ou saisir un montant personnalisé
              </label>
              <div className="mt-2 flex h-12 items-center border border-white/15 bg-black/20 px-4 focus-within:border-[#F5C451]/70">
                <input
                  id="deposit-amount"
                  type="number"
                  min="100"
                  max={Number.MAX_SAFE_INTEGER - coins}
                  step="100"
                  inputMode="numeric"
                  value={amountInput}
                  onChange={(event) => {
                    setAmountInput(event.target.value)
                    setCreditedAmount(null)
                  }}
                  className="min-w-0 flex-1 bg-transparent text-[16px] tabular-nums text-white outline-none"
                  aria-describedby="deposit-amount-help"
                />
                <span className="ml-3 text-[12px] tracking-wider text-[#F5C451]">PIÈCES</span>
              </div>
              <p id="deposit-amount-help" className="mt-2 text-[11px] text-white/35">
                Minimum : 100 pièces. Montant entier uniquement.
              </p>
            </section>

            <section aria-labelledby="method-heading">
              <h3 id="method-heading" className="mb-3 text-[11px] font-medium tracking-[0.25em] text-white/55">
                MOYEN DE PAIEMENT SIMULÉ
              </h3>
              <div className="grid gap-2 sm:grid-cols-2">
                <PaymentOption
                  title="Carte de démonstration"
                  detail="Aucune carte réelle demandée"
                  selected={paymentMethod === 'card'}
                  onClick={() => setPaymentMethod('card')}
                  icon={<CardIcon />}
                />
                <PaymentOption
                  title="Portefeuille fictif"
                  detail="Simulation instantanée"
                  selected={paymentMethod === 'wallet'}
                  onClick={() => setPaymentMethod('wallet')}
                  icon={<WalletIcon />}
                />
              </div>
            </section>
          </div>

          <aside className="flex flex-col border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-center justify-between text-[12px] text-white/50">
              <span>Solde actuel</span>
              <span className="tabular-nums">{coins.toLocaleString('fr-FR')}</span>
            </div>
            <div className="mt-4 flex items-center justify-between border-b border-white/10 pb-4 text-[12px] text-white/50">
              <span>Frais de simulation</span>
              <span>0 pièce</span>
            </div>
            <div className="mt-4 flex items-center justify-between text-[12px] text-white/70">
              <span>Ajout fictif</span>
              <span className="tabular-nums text-[#F5C451]">+{isValidAmount ? amount.toLocaleString('fr-FR') : '0'}</span>
            </div>
            <div className="mt-5 border-t border-white/10 pt-5">
              <p className="text-[10px] tracking-[0.25em] text-white/40">NOUVEAU SOLDE ESTIMÉ</p>
              <div className="mt-2 flex items-center gap-2 text-[25px] font-semibold tabular-nums text-[#F5C451]">
                <CoinIcon className="h-7 w-7" />
                {previewBalance.toLocaleString('fr-FR')}
              </div>
            </div>
            <div className="mt-auto pt-6 text-[11px] leading-relaxed text-white/40">
              Cette expérience est entièrement fictive : aucun argent réel ne sera prélevé et aucune donnée bancaire ne doit être saisie.
            </div>
          </aside>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 px-8 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <p className="flex items-center gap-2 text-[11px] text-white/45">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F5C451]" />
            100 % fictif · crédit instantané de démonstration
          </p>
          {creditedAmount !== null ? (
            <div className="flex items-center gap-4">
              <p role="status" className="text-[12px] font-medium text-emerald-300">
                +{creditedAmount.toLocaleString('fr-FR')} pièces ajoutées
              </p>
              <button
                type="button"
                onClick={onClose}
                className="h-11 bg-[#F5C451] px-7 text-[11px] font-semibold tracking-[0.2em] text-[#17120a] transition hover:bg-[#ffe18a]"
              >
                TERMINER
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={addFunds}
              disabled={!isValidAmount}
              className="h-11 bg-[#F5C451] px-7 text-[11px] font-semibold tracking-[0.2em] text-[#17120a] transition hover:bg-[#ffe18a] disabled:cursor-not-allowed disabled:opacity-40"
            >
              AJOUTER {isValidAmount ? amount.toLocaleString('fr-FR') : ''} PIÈCES
            </button>
          )}
        </div>
      </section>
    </div>
  )
}

function PaymentOption({
  title,
  detail,
  selected,
  onClick,
  icon,
}: {
  title: string
  detail: string
  selected: boolean
  onClick: () => void
  icon: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`flex min-h-[68px] items-center gap-3 border px-3 text-left transition ${
        selected ? 'border-[#F5C451]/70 bg-[#F5C451]/[0.07]' : 'border-white/10 hover:border-white/30'
      }`}
    >
      <span className={selected ? 'text-[#F5C451]' : 'text-white/45'}>{icon}</span>
      <span>
        <span className="block text-[12px] text-white/85">{title}</span>
        <span className="mt-1 block text-[10px] text-white/40">{detail}</span>
      </span>
    </button>
  )
}

function CardIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 10h18M7 15h4" />
    </svg>
  )
}

function WalletIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M5 6.5h14a2 2 0 0 1 2 2v10H5a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2h13" />
      <path d="M21 11h-5a2 2 0 0 0 0 4h5M16 13h.01" />
    </svg>
  )
}
