import { useState } from 'react'
import { ARTS, focusSize, knownFromArts, recommend, starterPlan, type Answers, type ArtId, type ArtsTime } from './recommend'
import { blank, type Store } from './store'
import { KITS, STYLES, type Kit, type StyleId } from './techniques'

type Key = 'belt' | 'hours' | 'goal' | 'likes' | 'finish'
type Step = { key: Key; title: string; options: [string, string][] } | { special: 'kit' | 'arts' | 'body' }

const STEPS: Step[] = [
  { key: 'belt', title: '¿Qué cinta eres?', options: [['blanca', 'Blanca'], ['azul', 'Azul'], ['morada', 'Morada'], ['café', 'Café'], ['negra', 'Negra']] },
  { special: 'kit' },
  { special: 'arts' },
  { key: 'hours', title: '¿Cuánto tiempo tienes para entrenar a la semana?', options: [['1-3', '1 a 3 horas'], ['4-6', '4 a 6 horas'], ['7+', '7 horas o más']] },
  { key: 'goal', title: '¿Qué buscas en el jiu-jitsu?', options: [['divertirme', 'Disfrutarlo y aprender'], ['competir', 'Competir'], ['defensa', 'Defensa personal'], ['salud', 'Salud y despejarme']] },
  { key: 'likes', title: '¿Dónde te sientes más a gusto?', options: [['abajo', 'Abajo, jugando guardia'], ['arriba', 'Arriba, pasando y controlando'], ['movimiento', 'En movimiento, en el revuelo'], ['noSe', 'Todavía no sé']] },
  { key: 'finish', title: '¿Cómo te gusta terminar?', options: [['cuello', 'Estrangulando'], ['brazos', 'Con llaves de brazo'], ['piernas', 'Con llaves de pierna'], ['posicion', 'Controlando la posición'], ['noSe', 'Todavía no sé']] },
  { special: 'body' },
]

const KIT_TEXT: Record<Kit, string> = {
  gi: 'Agarres de solapa y manga, guardias como araña, lazo y De la Riva. Ritmo más pausado.',
  nogi: 'Agarres de lucha, underhooks y body lock. Más ritmo, más llaves de pierna.',
  ambos: 'Te mostramos qué cambia en cada técnica y armas un juego que funcione en los dos.',
}
const KIT_TAG: Record<Kit, string> = { gi: 'Kimono', nogi: 'Rashguard', ambos: 'Gi + No-Gi' }

const TIMES: [ArtsTime, string][] = [['0-1', 'Menos de 1 año'], ['1-3', '1 a 3 años'], ['3+', 'Más de 3']]

export function Onboarding({ store, onDone }: { store: Store; onDone: () => void }) {
  const [step, setStep] = useState(0)
  const [a, setA] = useState<Partial<Answers>>(store.state.answers ?? { arts: [] })
  const total = STEPS.length
  const s = STEPS[step]
  const next = () => setStep(step + 1)
  const arts = a.arts ?? []

  return (
    <>
      {step > 0 && (
        <button className="link" onClick={() => setStep(step - 1)}>
          Atrás
        </button>
      )}
      {step < total && <p className="soft">Pregunta {step + 1} de {total}</p>}

      {!s ? (
        <Suggestions store={store} a={a as Answers} onDone={onDone} />
      ) : 'key' in s ? (
        <>
          <h1>{s.title}</h1>
          {s.options.map(([value, label]) => (
            <button
              key={value}
              className={`card option${a[s.key] === value ? ' on' : ''}`}
              onClick={() => {
                setA({ ...a, [s.key]: value })
                next()
              }}
            >
              {label}
            </button>
          ))}
        </>
      ) : s.special === 'kit' ? (
        <>
          <h1>¿Con qué entrenas?</h1>
          <p className="soft">Cambia las técnicas que te mostramos, los agarres y las sugerencias. Puedes cambiarlo después en Mi juego.</p>
          {(Object.keys(KITS) as Kit[]).map((k) => (
            <button
              key={k}
              className={`card option${a.kit === k ? ' on' : ''}`}
              onClick={() => {
                setA({ ...a, kit: k })
                next()
              }}
            >
              <span className="row">
                <strong>{KITS[k].label}</strong>
                <span className={`badge ${k}`}>{KIT_TAG[k]}</span>
              </span>
              <span className="soft">{KIT_TEXT[k]}</span>
            </button>
          ))}
        </>
      ) : s.special === 'arts' ? (
        <>
          <h1>¿Has entrenado otra arte marcial?</h1>
          <p className="soft">Lo que ya sabes cuenta. Elige todas las que apliquen.</p>
          <div className="chips">
            {(Object.keys(ARTS) as ArtId[]).map((id) => (
              <button
                key={id}
                aria-pressed={arts.includes(id)}
                onClick={() => {
                  const rest = arts.filter((x) => x !== 'ninguna')
                  setA({ ...a, arts: id === 'ninguna' ? ['ninguna'] : rest.includes(id) ? rest.filter((x) => x !== id) : [...rest, id] })
                }}
              >
                {ARTS[id].label}
              </button>
            ))}
          </div>
          {arts.some((x) => x !== 'ninguna') && (
            <>
              <h2>¿Cuánto tiempo?</h2>
              <div className="seg">
                {TIMES.map(([id, label]) => (
                  <button key={id} aria-pressed={(a.artsTime ?? '1-3') === id} onClick={() => setA({ ...a, artsTime: id })}>
                    {label}
                  </button>
                ))}
              </div>
              <div className="card note">
                <strong>Qué hacemos con esto</strong>
                <span className="soft">Ajusta los estilos que te sugerimos y marca como “La conozco” lo que ya traes. Tú lo cambias cuando quieras.</span>
              </div>
            </>
          )}
          <button
            className="btn"
            disabled={arts.length === 0}
            onClick={() => {
              if (arts.some((x) => x !== 'ninguna') && !a.artsTime) setA({ ...a, artsTime: '1-3' })
              next()
            }}
          >
            Siguiente
          </button>
        </>
      ) : (
        <>
          <h1>Tu estatura y peso</h1>
          <p className="soft">Es opcional. Solo afina un poco las sugerencias.</p>
          {(
            [
              ['height', 'Estatura (cm)', 120, 230],
              ['weight', 'Peso (kg)', 35, 200],
            ] as const
          ).map(([key, label, min, max]) => (
            <label className="field" key={key}>
              {label}
              <input type="number" inputMode="numeric" min={min} max={max} value={a[key] ?? ''} onChange={(e) => setA({ ...a, [key]: Number(e.target.value) || undefined })} />
            </label>
          ))}
          <button className="btn" onClick={next}>
            Ver sugerencias
          </button>
        </>
      )}
    </>
  )
}

function Suggestions({ store, a, onDone }: { store: Store; a: Answers; onDone: () => void }) {
  const suggested = recommend(a)
  const known = knownFromArts(a)
  const [style, setStyle] = useState<StyleId>(suggested[0].style)
  const [keep, setKeep] = useState<string[]>(known.map((t) => t.id))
  const artNames = a.arts.filter((x) => ARTS[x].known.length).map((x) => ARTS[x].label)

  const start = () => {
    const date = new Date().toLocaleDateString('sv')
    store.setState((s) => {
      const progress = { ...s.progress }
      const history = [...s.history]
      Object.keys(progress).forEach((id) => (progress[id] = { ...progress[id], focus: false }))
      keep.forEach((id) => {
        if ((progress[id]?.level ?? 0) > 0) return
        progress[id] = { ...(progress[id] ?? blank), level: 1 }
        history.push({ date, id, level: 1 })
      })
      // Lo que ya conoces no ocupa el enfoque inicial.
      starterPlan(style, a, keep).forEach((t) => (progress[t.id] = { ...(progress[t.id] ?? blank), focus: true }))
      return { ...s, answers: a, style, progress, history }
    })
    onDone()
  }

  const card = (id: StyleId, reasons: string[], top: boolean) => (
    <button key={id} className={`card option${style === id ? ' on' : ''}`} aria-pressed={style === id} onClick={() => setStyle(id)}>
      <span className="row">
        <strong>{STYLES[id].name}</strong>
        {top && <span className="badge">Más cerca de ti</span>}
      </span>
      <span>{STYLES[id].text}</span>
      {reasons.length > 0 && <span className="soft">{reasons.join('. ')}.</span>}
    </button>
  )

  return (
    <>
      <h1>Juegos que podrían irte bien</h1>
      <p className="soft">
        Son ideas para empezar, no reglas. Elige el que te llame; puedes cambiarlo cuando quieras. Pondré {focusSize(a.hours)} técnicas en tu enfoque.
      </p>
      {suggested.map((x, i) => card(x.style, x.reasons, i === 0))}
      <h2>O elige otro</h2>
      {(Object.keys(STYLES) as StyleId[]).filter((id) => !suggested.some((x) => x.style === id)).map((id) => card(id, [], false))}

      {known.length > 0 && (
        <>
          <h2>Lo que ya traes{artNames.length === 1 ? ` de ${artNames[0]}` : ''}</h2>
          <p className="soft">Las marcamos como “La conozco”. Si alguna no, quítala con un toque.</p>
          <div className="card">
            {known.map((t) => (
              <label className="check known" key={t.id}>
                <input type="checkbox" checked={keep.includes(t.id)} onChange={(e) => setKeep(e.target.checked ? [...keep, t.id] : keep.filter((x) => x !== t.id))} />
                <span>
                  <strong>{t.name}</strong>
                  <span className="soft">
                    {t.position} · {t.type}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </>
      )}
      <button className="btn" onClick={start}>
        Empezar con {STYLES[style].name}
      </button>
    </>
  )
}
