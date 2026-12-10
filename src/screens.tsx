import { useState } from 'react'
import { focusSize } from './recommend'
import { blank, EMPTY, LEVELS, type Store } from './store'
import { allTechs as all, TechniqueRow } from './TechniqueCard'
import { fitsKit, KITS, POSITIONS, STYLES, TYPES, type Kit, type Position, type TechType, type Technique } from './techniques'

const info = (store: Store, t: Technique) => store.state.progress[t.id] ?? blank

const HERO: Record<Kit, string> = {
  gi: 'Con gi: agarres de solapa y manga, guardias con la tela y estrangulaciones con el kimono.',
  nogi: 'Sin gi: lucha, underhooks, body lock y piernas, sin agarres de tela.',
  ambos: 'Técnicas que funcionan con y sin gi, para que tu juego sea uno solo.',
}

function KitSwitch<K extends string>({ value, onChange, labels }: { value: K; onChange: (k: K) => void; labels: Record<K, string> }) {
  return (
    <div className="seg" role="group" aria-label="Gi o No-Gi">
      {(Object.keys(labels) as K[]).map((k) => (
        <button key={k} className={k} aria-pressed={value === k} onClick={() => onChange(k)}>
          {labels[k]}
        </button>
      ))}
    </div>
  )
}

export function Game({ store, goLibrary, open }: { store: Store; goLibrary: () => void; open: (id: string) => void }) {
  const { style, answers } = store.state
  const kit = answers?.kit ?? 'ambos'
  const techs = all(store)
  const focus = techs.filter((t) => info(store, t).focus)
  const mine = techs.filter((t) => info(store, t).level >= 3)
  const [copied, setCopied] = useState('')
  const summary = `Mi juego: ${style ? STYLES[style].name : ''}\n${mine.map((t) => `- ${t.name} (${t.position})`).join('\n')}`

  return (
    <>
      <h1>Mi juego</h1>
      {answers && (
        <KitSwitch
          value={kit}
          labels={{ gi: 'Gi', nogi: 'No-Gi', ambos: 'Ambos' }}
          onChange={(k) => store.setState((s) => ({ ...s, answers: s.answers && { ...s.answers, kit: k } }))}
        />
      )}
      {style && (
        <div className="card hero">
          <span className="soft">Mi estilo · {KITS[kit].label}</span>
          <h2>{STYLES[style].name}</h2>
          <p>{STYLES[style].text}</p>
          <p className="soft">{HERO[kit]}</p>
        </div>
      )}
      <h2>En qué estoy trabajando</h2>
      {answers && focus.length > focusSize(answers.hours) && (
        <p className="soft">Tienes {focus.length} en enfoque. Con tu tiempo, {focusSize(answers.hours)} suelen ser más fáciles de practicar.</p>
      )}
      {focus.map((t) => (
        <TechniqueRow key={t.id} tech={t} store={store} open={open} showNext />
      ))}
      <button className="btn ghost" onClick={goLibrary}>
        Agregar desde la biblioteca
      </button>
      <h2>Lo que ya me sale</h2>
      {mine.length === 0 && <p className="soft">Cuando marques una técnica como “Me sale en rolls”, aparece aquí.</p>}
      {POSITIONS.filter((p) => mine.some((t) => t.position === p)).map((p) => (
        <div className="card" key={p}>
          <span className="soft">{p}</span>
          <p>{mine.filter((t) => t.position === p).map((t) => t.name).join(' · ')}</p>
        </div>
      ))}
      {mine.length > 0 && (
        <>
          <button
            className="btn ghost"
            onClick={() =>
              navigator.clipboard.writeText(summary).then(
                () => setCopied('Resumen copiado.'),
                () => setCopied('No se pudo copiar. Toma una captura de pantalla.'),
              )
            }
          >
            Copiar mi juego para compartirlo
          </button>
          <p role="status">{copied}</p>
        </>
      )}
    </>
  )
}

export function Library({ store, open }: { store: Store; open: (id: string) => void }) {
  const profileKit = store.state.answers?.kit ?? 'ambos'
  const [kit, setKit] = useState<'todo' | 'gi' | 'nogi'>(profileKit === 'ambos' ? 'todo' : profileKit)
  const [type, setType] = useState<TechType | ''>('')
  const [position, setPosition] = useState<Position | ''>('')
  const [query, setQuery] = useState('')
  const [name, setName] = useState('')
  const clean = (s: string) => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
  const q = clean(query)
  const list = all(store).filter(
    (t) =>
      fitsKit(t, kit) &&
      (!type || t.type === type) &&
      (!position || t.position === position) &&
      [t.name, ...(t.aliases ?? [])].some((n) => clean(n).includes(q)),
  )

  const create = () => {
    const tech: Technique = { id: `mia-${Date.now()}`, name: name.trim(), position: position || 'De pie', type: type || undefined, styles: [], custom: true }
    store.setState((s) => ({ ...s, custom: [...s.custom, tech] }))
    setName('')
    setQuery(tech.name)
  }

  return (
    <>
      <h1>Biblioteca</h1>
      <input type="search" aria-label="Buscar técnica" placeholder="Buscar técnica o alias" value={query} onChange={(e) => setQuery(e.target.value)} />
      <KitSwitch value={kit} onChange={setKit} labels={{ todo: 'Todo', gi: 'Gi', nogi: 'No-Gi' }} />
      <div className="chips scroll">
        {TYPES.map((ty) => (
          <button key={ty} aria-pressed={type === ty} onClick={() => setType(type === ty ? '' : ty)}>
            {ty}
          </button>
        ))}
      </div>
      <select aria-label="Posición" value={position} onChange={(e) => setPosition(e.target.value as Position | '')}>
        <option value="">Todas las posiciones</option>
        {POSITIONS.map((p) => (
          <option key={p}>{p}</option>
        ))}
      </select>
      <p className="soft">{list.length} técnicas</p>
      {list.map((t) => (
        <TechniqueRow key={t.id} tech={t} store={store} open={open} />
      ))}
      {list.length === 0 && <p className="soft">No hay técnicas con ese filtro. Puedes agregar la tuya abajo.</p>}
      <h2>Agregar una mía</h2>
      <p className="soft">Se guarda con la posición y el tipo elegidos arriba (o en “De pie”).</p>
      <input aria-label="Nombre de la técnica" maxLength={60} placeholder="Nombre de la técnica" value={name} onChange={(e) => setName(e.target.value)} />
      <button className="btn" disabled={!name.trim()} onClick={create}>
        Agregar
      </button>
    </>
  )
}

export function Journey({ store, redo }: { store: Store; redo: () => void }) {
  const techs = all(store)
  const recent = [...store.state.history].reverse().filter((h) => h.level > 0).slice(0, 15)
  const [confirm, setConfirm] = useState(false)

  return (
    <>
      <h1>Mi camino</h1>
      <p className="soft">Lo que ha cambiado en tu juego. Sin metas ni comparaciones.</p>
      {recent.length === 0 && <p className="soft">Marca cómo sientes una técnica y empezará a aparecer aquí.</p>}
      <ol className="timeline">
        {recent.map((h) => (
          <li key={h.date + h.id}>
            <span className="soft">{new Date(h.date + 'T00:00').toLocaleDateString('es-MX', { day: 'numeric', month: 'long' })}</span>
            <strong>{techs.find((t) => t.id === h.id)?.name}</strong>
            <span>{LEVELS[h.level]}</span>
          </li>
        ))}
      </ol>
      <h2>Mis respuestas</h2>
      <button className="btn ghost" onClick={redo}>
        Repetir las preguntas
      </button>
      {confirm ? (
        <div className="card">
          <p>Se borran tus técnicas marcadas, notas y respuestas.</p>
          <button className="btn" onClick={() => store.setState(EMPTY)}>
            Sí, borrar todo
          </button>
          <button className="btn ghost" onClick={() => setConfirm(false)}>
            Cancelar
          </button>
        </div>
      ) : (
        <button className="link" onClick={() => setConfirm(true)}>
          Borrar mis datos
        </button>
      )}
    </>
  )
}
