import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Onboarding } from './Onboarding'
import { Game, Journey, Library } from './screens'
import { useStore } from './store'
import { Detail } from './TechniqueCard'
import './styles.css'

const TABS = { game: 'Mi juego', library: 'Biblioteca', journey: 'Mi camino' } as const

function App() {
  const store = useStore()
  const [tab, setTab] = useState<keyof typeof TABS>('game')
  const [asking, setAsking] = useState(false)
  const [detail, setDetail] = useState<string[]>([]) // pila de técnicas abiertas, para volver
  const go = (t: keyof typeof TABS) => {
    setTab(t)
    setDetail([])
    window.scrollTo(0, 0)
  }
  const open = (id: string) => {
    setDetail((d) => [...d, id])
    window.scrollTo(0, 0)
  }
  const back = () => setDetail((d) => d.slice(0, -1))
  const current = detail[detail.length - 1]

  if (!store.state.style || asking)
    return (
      <main>
        <Onboarding
          store={store}
          onDone={() => {
            setAsking(false)
            go('game')
          }}
        />
      </main>
    )

  return (
    <>
      <main>
        {current ? (
          <Detail key={current} id={current} store={store} open={open} back={back} />
        ) : (
          <>
            {tab === 'game' && <Game store={store} goLibrary={() => go('library')} open={open} />}
            {tab === 'library' && <Library store={store} open={open} />}
            {tab === 'journey' && <Journey store={store} redo={() => setAsking(true)} />}
          </>
        )}
      </main>
      <nav>
        {(Object.keys(TABS) as (keyof typeof TABS)[]).map((t) => (
          <button key={t} aria-current={tab === t ? 'page' : undefined} onClick={() => go(t)}>
            {TABS[t]}
          </button>
        ))}
      </nav>
    </>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
