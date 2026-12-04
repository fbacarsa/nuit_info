import { useState } from 'react'
import { IndexScreen } from './screens/IndexScreen'
import { AudioManager } from './components/AudioManager'
import { GlobeScreen } from './screens/GlobeScreen'
import { LoginScreen } from './screens/LoginScreen'
import { TruthScreen } from './screens/TruthScreen'
import { CATEGORIES, IMPORTANCES, ZONES } from './data'
import { getEconomyMoodStyle } from './economyMood'

export type Screen = 'index' | 'globe' | 'filters' | 'roulette' | 'login' | 'truth'

export type Filters = { importance: Set<string>; category: Set<string>; country: Set<string> }

export default function App() {
  const [screen, setScreen] = useState<Screen>('index')
  const [arriving, setArriving] = useState(false)
  const [coins, setCoins] = useState(1250)
  const [filters, setFilters] = useState<Filters>({
    importance: new Set(IMPORTANCES),
    category: new Set(CATEGORIES),
    country: new Set(ZONES.flatMap((z) => z.countries)),
  })

  const globeLike = screen === 'globe' || screen === 'filters' || screen === 'roulette'
  const economyMood = getEconomyMoodStyle(coins)

  return (
    <div className="fixed inset-0 h-dvh w-screen overflow-hidden bg-black transition-colors duration-700" style={economyMood}>
      {screen === 'index' && <IndexScreen onDiscover={() => setScreen('globe')} />}
      {globeLike && (
        <GlobeScreen
          overlay={screen === 'filters' ? 'filters' : screen === 'roulette' ? 'roulette' : null}
          setOverlay={(o) => setScreen(o ?? 'globe')}
          coins={coins}
          setCoins={setCoins}
          filters={filters}
          setFilters={setFilters}
          onLogin={() => setScreen('login')}
        />
      )}
      <AudioManager screen={screen} />
      {screen === 'login' && <LoginScreen onBack={() => setScreen('globe')} onLogin={() => setScreen('truth')} />}
      {screen === 'truth' && <TruthScreen onLogout={() => setScreen('index')} />}
    </div>
  )
}
