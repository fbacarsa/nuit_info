import { useState } from 'react'
import { Stars } from './IndexScreen'
import { CONNEXIONS } from '@/data';

export function LoginScreen({ onBack, onLogin }: { onBack: () => void; onLogin: () => void }) {
  const [id, setId] = useState('')
  const [pw, setPw] = useState('')
  const [error, setError] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()

    // Vérifie si un utilisateur dans CONNEXIONS possède exactement cet id et ce password
    const isValidUser = CONNEXIONS.some(
      (user) => user.id === id.trim() && user.password === pw
    )

    if (isValidUser) {
      setError(false)
      onLogin() // Redirige vers la page truth (gérée par le composant parent)
    } else {
      setError(true) // Affiche le message d'erreur déjà prévu dans ton JSX
    }
  }

  const field =
    'mt-3 h-12 w-full border border-white/25 bg-white/[0.02] px-4 text-center text-[14px] text-white outline-none transition placeholder:text-white/30 focus:border-coral focus:shadow-[0_0_20px_rgba(255,107,107,0.2)]'

  return (
    <div className="relative h-full w-full overflow-hidden bg-[linear-gradient(180deg,#05070D_0%,#05070D_35%,#0D1B2A_100%)] font-grotesk text-white">
      <Stars />
      <div className="absolute -bottom-40 left-1/2 h-[400px] w-[900px] -translate-x-1/2 rounded-full bg-[#1b3a5c]/40 blur-[120px]" />

      <button
        onClick={onBack}
        className="absolute left-12 top-10 text-[14px] tracking-[0.15em] text-white/70 transition hover:text-coral"
      >
        &lt;- Retour
      </button>

      <form onSubmit={submit} className="fade-up absolute left-1/2 top-1/2 w-[460px] -translate-x-1/2 -translate-y-1/2 text-center">
        <div className="mx-auto mb-10 flex h-14 w-14 items-center justify-center rounded-full border border-coral/60 shadow-[0_0_30px_rgba(255,107,107,0.3)]">
          <EyeMark />
        </div>
        <p className="mb-2 text-[11px] tracking-[0.5em] text-coral">PASSERELLE</p>
        <h2 className="mb-12 text-[28px] font-medium">Accès à l’archive</h2>

        <label className="block text-[12px] tracking-[0.35em] text-white/70">
          IDENTIFIANT
          <input value={id} onChange={(e) => { setId(e.target.value); setError(false) }} placeholder="Entrez l’identifiant que vous avez trouvé" className={field} />
        </label>
        <label className="mt-8 block text-[12px] tracking-[0.35em] text-white/70">
          MOT DE PASSE
          <input type="password" value={pw} onChange={(e) => { setPw(e.target.value); setError(false) }} placeholder="Entrez le mot de passe que vous avez trouvé" className={field} />
        </label>

        <p className={`mt-4 h-4 text-[12px] text-coral transition ${error ? 'opacity-100' : 'opacity-0'}`}>
          Identifiants incomplets. Cherchez encore.
        </p>

        <button
          type="submit"
          className="mt-6 border border-coral px-14 py-3.5 text-[13px] tracking-[0.4em] text-white transition hover:bg-coral hover:text-abyss hover:shadow-[0_0_40px_rgba(255,107,107,0.45)]"
        >
          CONNEXION
        </button>
        <p className="mt-10 text-[12px] text-white/35">Les indices sont dissimulés dans les événements du globe.</p>
      </form>
    </div>
  )
}

export function EyeMark({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.3">
      <path d="M12 3 21.5 20h-19z" />
      <path d="M7 14.5c1.4-1.8 3-2.7 5-2.7s3.6.9 5 2.7c-1.4 1.8-3 2.7-5 2.7s-3.6-.9-5-2.7z" />
      <circle cx="12" cy="14.5" r="1.3" fill="currentColor" />
    </svg>
  )
}
