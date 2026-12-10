import { useEffect, useState } from 'react'
import type { Answers } from './recommend'
import { legacySlug, LIBRARY, type StyleId, type Technique } from './techniques'

export const LEVELS = ['Sin marcar', 'La conozco', 'La drilleo', 'Me sale en rolls', 'Es mía'] as const

export interface Progress {
  level: number
  focus: boolean
  note: string
  video: string
}

export interface State {
  answers?: Answers
  style?: StyleId
  progress: Record<string, Progress>
  custom: Technique[]
  history: { date: string; id: string; level: number }[]
}

export const EMPTY: State = { progress: {}, custom: [], history: [] }
export const blank: Progress = { level: 0, focus: false, note: '', video: '' }

// Único punto que toca el almacenamiento: aquí se conecta la base de datos después.
const KEY = 'mi-juego-bjj-v1'

// Ids viejos con acentos ("tria-ngulo") → ids nuevos ("triangulo").
const RENAMED = new Map(LIBRARY.filter((t) => legacySlug(t.name) !== t.id).map((t) => [legacySlug(t.name), t.id]))
const fixId = (id: string) => RENAMED.get(id) ?? id

export function migrate(s: State): State {
  const progress: State['progress'] = {}
  Object.entries(s.progress).forEach(([id, p]) => (progress[fixId(id)] = p))
  return {
    ...s,
    answers: s.answers && { ...s.answers, kit: s.answers.kit ?? 'ambos', arts: s.answers.arts ?? [] },
    progress,
    history: s.history.map((h) => ({ ...h, id: fixId(h.id) })),
  }
}

function load(): State {
  try {
    const saved = localStorage.getItem(KEY)
    return saved ? migrate({ ...EMPTY, ...JSON.parse(saved) }) : EMPTY
  } catch {
    return EMPTY
  }
}

export function useStore() {
  const [state, setState] = useState<State>(load)
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      /* sin almacenamiento: la sesión sigue en memoria */
    }
  }, [state])

  const update = (id: string, change: Partial<Progress>) =>
    setState((s) => {
      const before = s.progress[id] ?? blank
      const next = { ...before, ...change }
      let history = s.history
      if (next.level !== before.level) {
        const date = new Date().toLocaleDateString('sv')
        history = history.filter((h) => !(h.id === id && h.date === date))
        history = [...history, { date, id, level: next.level }]
      }
      return { ...s, history, progress: { ...s.progress, [id]: next } }
    })

  return { state, setState, update }
}
export type Store = ReturnType<typeof useStore>
