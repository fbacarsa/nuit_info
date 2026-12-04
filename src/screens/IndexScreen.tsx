export function IndexScreen({ onDiscover }: { onDiscover: () => void }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-abyss font-grotesk text-white">
      {/* ambient gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_100%,#0D1B2A_0%,transparent_70%)]" />
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{ background: 'radial-gradient(ellipse 40% 30% at 75% 80%, var(--mood-glow) 0%, transparent 70%)' }}
      />
      <Stars />

      {/* Globe emerging from bottom */}
      <div className="fade-reveal absolute left-1/2 top-[500px] h-[1320px] w-[1320px] -translate-x-1/2">
        <div
          className="absolute inset-[6%] rounded-full transition-shadow duration-700"
          style={{ boxShadow: '0 -30px 120px 20px rgb(30 80 160 / 55%), 0 -10px 260px 60px var(--mood-glow)' }}
        />
        <img src="/earth.png" alt="" className="relative h-full w-full select-none" draggable={false} />
        {/* night shading so the planet melts into black */}
        <div className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle_at_50%_0%,transparent_30%,rgba(5,7,13,0.55)_55%,#05070D_75%)]" />
        <div
          className="absolute inset-[6%] rounded-full mix-blend-screen transition-opacity duration-700"
          style={{ background: 'radial-gradient(circle at 80% 10%, var(--mood-glow), transparent 40%)' }}
        />
      </div>

      {/* Top bar */}
      <header className="fade-up absolute left-12 right-12 top-10 flex items-center justify-between text-[12px] tracking-[0.3em] text-white/50">
        <span className="flex items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-coral shadow-[0_0_10px_#FF6B6B]" />
          ARCHIVE — 2006 / 2046
        </span>
        <span>MUSÉE NATIONAL · BASILISK</span>
      </header>

      {/* Title block */}
      <div className="absolute left-1/2 top-[190px] flex w-[1000px] -translate-x-1/2 flex-col items-center text-center">
        <p className="fade-up mb-8 text-[12px] tracking-[0.5em] text-coral" style={{ animationDelay: '0.6s' }}>
          EXPÉRIENCE INTERACTIVE
        </p>
        <h1
          className="fade-up text-[56px] font-semibold uppercase leading-[1.05] tracking-[-0.01em]"
          style={{ animationDelay: '0.8s' }}
        >
          Bienvenu au musée National immersif
          <br />
          du <span className="text-coral [text-shadow:0_0_40px_rgba(255,107,107,0.5)]">21e siècle</span>
        </h1>
        <p className="fade-up mt-6 max-w-[520px] text-[16px] leading-relaxed text-white/55" style={{ animationDelay: '1.1s' }}>
          Cette expérience interactive vous est proposée par GSB
        </p>
        <button
          onClick={onDiscover}
          className="fade-up group mt-12 border border-white/70 px-12 py-4 text-[13px] font-medium tracking-[0.4em] transition duration-300 hover:border-coral hover:text-coral hover:shadow-[0_0_30px_rgba(255,107,107,0.35),inset_0_0_20px_rgba(255,107,107,0.12)]"
          style={{ animationDelay: '1.4s' }}
        >
          DÉCOUVRIR
          <span className="ml-3 inline-block transition group-hover:translate-x-1">→</span>
        </button>
      </div>
    </div>
  )
}

export function Stars() {
  const stars = Array.from({ length: 90 }, (_, i) => {
    const r = (n: number) => ((Math.sin(i * 9301 + n * 49297) + 1) / 2) % 1
    return { x: r(1) * 100, y: r(2) * 100, s: r(3) * 1.6 + 0.4, o: r(4) * 0.5 + 0.1 }
  })
  return (
    <div className="pointer-events-none absolute inset-0">
      {stars.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-white"
          style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, opacity: s.o }}
        />
      ))}
    </div>
  )
}