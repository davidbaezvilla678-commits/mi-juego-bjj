import { useState } from 'react'
import { blank, LEVELS, type Store } from './store'
import { fitsKit, KITS, LIBRARY, SEQUENCES, type Kit, type Technique } from './techniques'

export const allTechs = (store: Store) => [...LIBRARY, ...store.state.custom]
const kitOf = (t: Technique): Kit => t.kit ?? 'ambos'
const sub = (t: Technique) => [t.position, t.type].filter(Boolean).join(' · ')

// Salidas de una técnica que se ven con el kit elegido.
export function nextSteps(store: Store, id: string) {
  const kit = store.state.answers?.kit ?? 'ambos'
  const techs = allTechs(store)
  return SEQUENCES.filter((e) => e.from === id)
    .map((e) => ({ ...e, tech: techs.find((t) => t.id === e.to)! }))
    .filter((e) => e.tech && fitsKit(e.tech, kit))
}

export function KitBadge({ kit }: { kit: Kit }) {
  return <span className={`badge ${kit}`}>{KITS[kit].badge}</span>
}

export function TechniqueRow({ tech, store, open, showNext }: { tech: Technique; store: Store; open: (id: string) => void; showNext?: boolean }) {
  const p = store.state.progress[tech.id] ?? blank
  const next = showNext ? nextSteps(store, tech.id)[0] : undefined
  return (
    <button className="card option" onClick={() => open(tech.id)}>
      <span className="row">
        <strong>{tech.name}</strong>
        <span className={`chip l${p.level}`}>{LEVELS[p.level]}</span>
      </span>
      <span className="row">
        <span className="soft">
          {sub(tech)}
          {p.focus ? ' · En enfoque' : ''}
        </span>
        {!tech.custom && kitOf(tech) !== 'ambos' && <KitBadge kit={kitOf(tech)} />}
      </span>
      {next && (
        <span className="next">
          Si {next.reaction.charAt(0).toLowerCase() + next.reaction.slice(1)}: {next.tech.name}
        </span>
      )}
      {tech.rule && <span className="rule">{tech.rule}</span>}
    </button>
  )
}

export function Detail({ id, store, open, back }: { id: string; store: Store; open: (id: string) => void; back: () => void }) {
  const techs = allTechs(store)
  const tech = techs.find((t) => t.id === id)
  const profileKit = store.state.answers?.kit ?? 'ambos'
  const [view, setView] = useState<'gi' | 'nogi'>(profileKit === 'nogi' || tech?.kit === 'nogi' ? 'nogi' : 'gi')
  if (!tech) return <button className="link" onClick={back}>Volver</button>

  const p = store.state.progress[tech.id] ?? blank
  const safeLink = /^https?:\/\//i.test(p.video)
  const out = nextSteps(store, tech.id)
  const into = SEQUENCES.filter((e) => e.to === tech.id)
    .map((e) => techs.find((t) => t.id === e.from))
    .filter((t): t is Technique => !!t && fitsKit(t, profileKit))
  const hasBoth = tech.gi && tech.nogi
  const grip = hasBoth ? tech[view] : (tech.gi ?? tech.nogi)

  return (
    <>
      <button className="link" onClick={back}>
        Volver
      </button>
      <span className="soft">{sub(tech)}</span>
      <h1>{tech.name}</h1>
      {tech.aliases && <p className="soft">También: {tech.aliases.join(', ')}</p>}
      <p>{!tech.custom && <KitBadge kit={kitOf(tech)} />}</p>

      {hasBoth && (
        <div className="seg" role="group" aria-label="Versión">
          {(['gi', 'nogi'] as const).map((k) => (
            <button key={k} className={k} aria-pressed={view === k} onClick={() => setView(k)}>
              {KITS[k].label}
            </button>
          ))}
        </div>
      )}
      {grip && <p className="card">{grip}</p>}
      {tech.rule && <p className="rule">{tech.rule}</p>}
      {tech.tip && <p className="rule tip">{tech.tip}</p>}

      <h2>¿Cómo la sientes?</h2>
      <p className="soft">Tú decides.</p>
      <div className="levels">
        {LEVELS.slice(1).map((name, i) => (
          <button key={name} aria-pressed={p.level === i + 1} onClick={() => store.update(tech.id, { level: p.level === i + 1 ? 0 : i + 1 })}>
            {name}
          </button>
        ))}
      </div>

      {out.length > 0 && (
        <>
          <h2>Si el rival…</h2>
          <div className="card list">
            {out.map((e) => (
              <button key={e.to} className="row chain" onClick={() => open(e.to)}>
                <span>
                  {e.reaction}
                  {!e.verified && <span className="soft">Costumbre de tatami, sin fuente publicada. Confírmala con tu profesor.</span>}
                </span>
                <strong>{e.tech.name} →</strong>
              </button>
            ))}
          </div>
        </>
      )}
      {into.length > 0 && (
        <p className="soft">
          Llegas aquí desde:{' '}
          {into.map((t, i) => (
            <span key={t.id}>
              {i > 0 && ', '}
              <button className="link inline" onClick={() => open(t.id)}>
                {t.name}
              </button>
            </span>
          ))}
        </p>
      )}

      <label className="check">
        <input type="checkbox" checked={p.focus} onChange={(e) => store.update(tech.id, { focus: e.target.checked })} />
        La estoy trabajando ahora
      </label>
      <label className="field">
        Mis detalles
        <textarea rows={3} value={p.note} placeholder="Agarres, errores, lo que me funcionó" onChange={(e) => store.update(tech.id, { note: e.target.value })} />
      </label>
      <label className="field">
        Enlace a un video
        <input type="url" value={p.video} placeholder="https://" onChange={(e) => store.update(tech.id, { video: e.target.value })} />
      </label>
      {safeLink && (
        <a href={p.video} target="_blank" rel="noreferrer">
          Ver video
        </a>
      )}
      {!tech.custom && <p className="soft">Biblioteca en borrador: falta la revisión de un profesor.</p>}
    </>
  )
}
