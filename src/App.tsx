import { useEffect, useState } from 'react'
import { IndexScreen } from './screens/IndexScreen'
import { GlobeScreen } from './screens/GlobeScreen'
import { LoginScreen } from './screens/LoginScreen'
import { TruthScreen } from './screens/TruthScreen'
import { CATEGORIES, IMPORTANCES, ZONES } from './data'

export type Screen = 'index' | 'globe' | 'filters' | 'roulette' | 'login' | 'truth'

export type Filters = { importance: Set<string>; category: Set<string>; country: Set<string> }

const W = 1440
const H = 900

function useFitScale() {
  const [scale, setScale] = useState(1)
  useEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / W, window.innerHeight / H))
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])
  return scale
}

export default function App() {
  const scale = useFitScale()
  const [screen, setScreen] = useState<Screen>('index')
  const [arriving, setArriving] = useState(false)
  const [coins, setCoins] = useState(1250)
  const [filters, setFilters] = useState<Filters>({
    importance: new Set(IMPORTANCES),
    category: new Set(CATEGORIES),
    country: new Set(ZONES.flatMap((z) => z.countries)),
  })

  const globeLike = screen === 'globe' || screen === 'filters' || screen === 'roulette'

  return (
    <div className="fixed inset-0 flex items-center justify-center overflow-hidden bg-black">
      <div
        className="relative shrink-0 overflow-hidden"
        style={{ width: W, height: H, transform: `scale(${scale})`, transformOrigin: 'center' }}
      >
        {(screen === 'index' || globeLike) && (
          <GlobeScreen
            intro={screen === 'index'}
            arriving={arriving}
            onArrivalEnd={() => setArriving(false)}
            overlay={screen === 'filters' ? 'filters' : screen === 'roulette' ? 'roulette' : null}
            setOverlay={(o) => setScreen(o ?? 'globe')}
            coins={coins}
            setCoins={setCoins}
            filters={filters}
            setFilters={setFilters}
            onLogin={() => setScreen('login')}
          />
        )}
        {screen === 'index' && (
          <IndexScreen
            onDiscover={() => {
              setArriving(true)
              setScreen('globe')
            }}
          />
        )}
        {screen === 'login' && <LoginScreen onBack={() => setScreen('globe')} onLogin={() => setScreen('truth')} />}
        {screen === 'truth' && <TruthScreen onLogout={() => setScreen('index')} />}
      </div>
    </div>
  )
}
