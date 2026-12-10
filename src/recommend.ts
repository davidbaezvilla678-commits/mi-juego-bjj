import { fitsKit, LIBRARY, STYLES, type Kit, type StyleId, type Technique } from './techniques'

export type ArtId = 'judo' | 'lucha' | 'sambo' | 'grappling' | 'mma' | 'striking' | 'karate' | 'ninguna'
export type ArtsTime = '0-1' | '1-3' | '3+'

export interface Answers {
  belt: string
  kit: Kit
  arts: ArtId[]
  artsTime?: ArtsTime
  hours: '1-3' | '4-6' | '7+'
  goal: 'divertirme' | 'competir' | 'defensa' | 'salud'
  likes: 'abajo' | 'arriba' | 'movimiento' | 'noSe'
  finish: 'cuello' | 'brazos' | 'piernas' | 'posicion' | 'noSe'
  height?: number
  weight?: number
}

// Lo que ya traes de otra arte marcial. `known` se marca como "La conozco"; los primeros son los más básicos.
export const ARTS: Record<ArtId, { label: string; styles: StyleId[]; reason?: string; known: string[] }> = {
  judo: {
    label: 'Judo',
    styles: ['scramble', 'presion'],
    reason: 'Tu judo ya te da derribos y control de arriba',
    known: ['osoto-gari', 'kesa-gatame', 'armbar-desde-montada', 'uchi-mata', 'seoi-nage', 'barrido-tomoe-nage', 'ashi-barai'],
  },
  lucha: {
    label: 'Lucha / wrestling',
    styles: ['scramble', 'presion'],
    reason: 'La lucha te da derribos, sprawl y base',
    known: ['double-leg', 'single-leg', 'sprawl', 'snap-down-y-front-headlock', 'ankle-pick'],
  },
  sambo: {
    label: 'Sambo',
    styles: ['scramble', 'piernas'],
    reason: 'El sambo te da derribos y llaves de pierna',
    known: ['osoto-gari', 'double-leg', 'llave-de-tobillo-recta', 'armbar-desde-montada', 'kneebar'],
  },
  grappling: {
    label: 'Grappling / submission',
    styles: ['espalda', 'piernas'],
    reason: 'Ya vienes del grappling',
    known: ['guillotina', 'mata-leon', 'escape-de-montada', 'escape-de-control-lateral', 'control-con-ganchos'],
  },
  mma: {
    label: 'MMA',
    styles: ['presion', 'scramble'],
    reason: 'En MMA se gana arriba y con buena base',
    known: ['double-leg', 'sprawl', 'levantada-tecnica', 'guillotina', 'mata-leon'],
  },
  striking: { label: 'Box, Muay Thai o kickboxing', styles: [], known: [] },
  karate: { label: 'Karate o taekwondo', styles: [], known: [] },
  ninguna: { label: 'Ninguna', styles: [], known: [] },
}

export interface Suggestion {
  style: StyleId
  reasons: string[]
}

// Lo que disfrutas pesa 3; la finalización y lo que ya traes, 2; la meta y el cuerpo, 1. El cuerpo sugiere, no decide.
export function recommend(a: Answers): Suggestion[] {
  const ids = Object.keys(STYLES) as StyleId[]
  const score = Object.fromEntries(ids.map((id) => [id, 0])) as Record<StyleId, number>
  const why = Object.fromEntries(ids.map((id) => [id, [] as string[]])) as Record<StyleId, string[]>
  const add = (list: StyleId[], points: number, reason: string) =>
    list.forEach((id) => {
      score[id] += points
      why[id].push(reason)
    })

  if (a.likes === 'abajo') add(['guardia', 'media'], 3, 'Te gusta jugar desde abajo')
  if (a.likes === 'arriba') add(['presion'], 3, 'Te gusta estar arriba')
  if (a.likes === 'movimiento') add(['scramble'], 3, 'Disfrutas el movimiento')
  if (a.finish === 'cuello') add(['espalda'], 2, 'Buscas estrangulaciones')
  if (a.finish === 'brazos') add(['guardia', 'presion'], 2, 'Buscas llaves de brazo')
  if (a.finish === 'piernas') add(['piernas'], 2, 'Te llaman las llaves de pierna')
  if (a.finish === 'posicion') add(['presion', 'espalda'], 2, 'Prefieres controlar la posición')
  if (a.goal === 'defensa') add(['presion', 'scramble'], 1, 'Sirve para defensa personal')
  if (a.goal === 'salud') add(['presion', 'media'], 1, 'Permite entrenar a un ritmo tranquilo')
  if (a.kit === 'nogi') add(['scramble', 'piernas'], 1, 'Sin gi el juego es más de lucha y piernas')
  if (a.kit === 'gi') add(['guardia'], 1, 'Con gi tienes más agarres para la guardia')

  const artPoints = a.artsTime === '0-1' ? 1 : 2
  ;(a.arts ?? []).forEach((art) => {
    const { styles, reason } = ARTS[art]
    if (reason) add(styles, artPoints, reason)
  })

  if (a.height && a.weight) {
    const index = a.weight / (a.height / 100) ** 2
    if (a.height >= 180) add(['guardia', 'espalda'], 1, 'Las piernas largas suelen ayudar aquí')
    if (index >= 26) add(['presion', 'media'], 1, 'Tu peso puede jugar a tu favor')
    if (a.height < 175 && index < 26) add(['media', 'scramble'], 1, 'Un cuerpo compacto suele moverse bien aquí')
  }

  return ids
    .sort((x, y) => score[y] - score[x])
    .slice(0, 3)
    .map((style) => ({ style, reasons: why[style] }))
}

// Las horas solo definen en cuántas técnicas conviene enfocarse a la vez.
export const focusSize = (hours: Answers['hours']) => ({ '1-3': 2, '4-6': 3, '7+': 4 })[hours]

const byId = new Map(LIBRARY.map((t) => [t.id, t]))

// Lo que ya traes, filtrado por gi/no-gi. Con menos de un año, solo lo más básico.
export function knownFromArts(a: Answers): Technique[] {
  const ids = new Set<string>()
  ;(a.arts ?? []).forEach((art) => ARTS[art].known.slice(0, a.artsTime === '0-1' ? 3 : undefined).forEach((id) => ids.add(id)))
  return [...ids].map((id) => byId.get(id)).filter((t): t is Technique => !!t && fitsKit(t, a.kit))
}

const BASICS = ['escape-de-montada', 'escape-de-control-lateral']

export function starterPlan(style: StyleId, a: Answers, skip: string[] = []): Technique[] {
  // Con "las dos", solo lo que funciona con y sin gi, para que el juego sea uno solo.
  const kitOk = (t: Technique) => (a.kit === 'ambos' ? (t.kit ?? 'ambos') === 'ambos' : fitsKit(t, a.kit))
  // Para empezar: nada avanzado ni con restricción de reglamento.
  const own = LIBRARY.filter((t) => t.styles.includes(style) && kitOk(t) && t.level !== 'A' && !t.rule && !BASICS.includes(t.id) && !skip.includes(t.id))
  own.sort((x, y) => (x.level === y.level ? 0 : x.level === 'F' ? -1 : 1))
  // una técnica por posición, para que el plan se conecte
  const spread = own.filter((t, i) => own.findIndex((o) => o.position === t.position) === i)
  return spread.slice(0, focusSize(a.hours))
}
