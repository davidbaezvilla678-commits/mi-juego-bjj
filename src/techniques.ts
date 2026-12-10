export const STYLES = {
  guardia: { name: 'Guardia abierta', text: 'Controlas la distancia con las piernas, barres y atacas desde abajo.' },
  media: { name: 'Media guardia y barridos', text: 'Te pegas al rival desde abajo, barres y subes a la espalda.' },
  presion: { name: 'Presión desde arriba', text: 'Pasas con peso, controlas y finalizas sin prisa.' },
  scramble: { name: 'Lucha y transiciones', text: 'Derribas, te mueves y ganas las posiciones en el revuelo.' },
  espalda: { name: 'Espalda y estrangulaciones', text: 'Todo camino lleva a la espalda del rival.' },
  piernas: { name: 'Piernas', text: 'Atacas las piernas sin necesidad de pasar la guardia.' },
} as const
export type StyleId = keyof typeof STYLES

export const POSITIONS = [
  'De pie', 'Guardia cerrada', 'Guardia abierta', 'Media guardia', 'Pase de guardia', 'Control lateral', 'Norte-sur',
  'Rodilla en el abdomen', 'Montada', 'Espalda', 'Tortuga', 'Piernas', 'Defensa',
] as const
export type Position = (typeof POSITIONS)[number]

export const TYPES = ['Derribo', 'Guardia', 'Barrido', 'Pase', 'Control', 'Transición', 'Toma de espalda', 'Sumisión', 'Escape', 'Defensa'] as const
export type TechType = (typeof TYPES)[number]

export type Kit = 'gi' | 'nogi' | 'ambos'
export const KITS: Record<Kit, { label: string; badge: string }> = {
  gi: { label: 'Con gi', badge: 'Solo gi' },
  nogi: { label: 'Sin gi', badge: 'No-Gi' },
  ambos: { label: 'Las dos', badge: 'Gi y No-Gi' },
}

// F fundamental, I intermedio, A avanzado. Es dificultad, no un candado por cinta.
export type Level = 'F' | 'I' | 'A'

export interface Technique {
  id: string // estable: no cambiar al renombrar
  name: string
  position: Position
  styles: StyleId[]
  type?: TechType
  kit?: Kit
  level?: Level
  aliases?: string[]
  gi?: string // cómo se hace con gi, si cambia
  nogi?: string // cómo se hace sin gi, si cambia
  rule?: string // reglamento de competición, solo informativo
  tip?: string // aviso de seguridad
  custom?: boolean
}

// Quita acentos antes de armar el id: "Triángulo" → "triangulo".
export const slug = (name: string) =>
  name.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
// La primera versión no quitaba acentos ("tria-ngulo"); se usa para migrar lo guardado.
export const legacySlug = (name: string) => name.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-')

const t = (position: Position, name: string, type: TechType, kit: Kit, level: Level, styles: StyleId[], extra: Partial<Technique> = {}): Technique => ({
  id: slug(name),
  name,
  position,
  type,
  kit,
  level,
  styles,
  ...extra,
})

const ANKLE = 'IBJJF 2027 (desde el 1 de enero): se permite desde cinta azul; antes, desde blanca. Prohibida hasta los 17 años.'
const BROWN = 'IBJJF: se permite desde cinta café. Prohibida para menores.'
const HEEL = 'IBJJF: solo café y negra, y solo sin gi. Prohibida para menores.'
const HEEL_TIP = 'Lesiona la rodilla antes de doler. Ríndete por la posición, no por el dolor, y practícala con supervisión.'

export const LIBRARY: Technique[] = [
  // De pie
  t('De pie', 'Single leg', 'Derribo', 'ambos', 'F', ['scramble'], { aliases: ['simple pierna'], rule: 'IBJJF: con la cabeza por fuera no se permite en cinta blanca (dato por confirmar).' }),
  t('De pie', 'Double leg', 'Derribo', 'ambos', 'F', ['scramble', 'presion'], { aliases: ['doble pierna'] }),
  t('De pie', 'Ankle pick', 'Derribo', 'ambos', 'F', ['scramble'], {
    gi: 'Tira de la solapa hacia abajo para que cargue el peso en la pierna adelantada y recoge el tobillo.',
    nogi: 'Sin solapa: baja su cabeza con un tirón de nuca o un snap down y recoge el tobillo.',
  }),
  t('De pie', 'Collar drag', 'Derribo', 'gi', 'I', ['scramble', 'espalda'], { aliases: ['arrastre de cuello'] }),
  t('De pie', 'Arm drag', 'Derribo', 'ambos', 'F', ['scramble', 'espalda']),
  t('De pie', 'Osoto gari', 'Derribo', 'ambos', 'F', ['scramble', 'presion'], {
    gi: 'Agarre de solapa y manga; rompes su equilibrio hacia atrás y barres su pierna de apoyo.',
    nogi: 'Sin tela: amarre de cuello y codo o underhook para romper el equilibrio.',
  }),
  t('De pie', 'Uchi mata', 'Derribo', 'ambos', 'A', ['scramble']),
  t('De pie', 'Seoi nage', 'Derribo', 'gi', 'A', ['scramble'], { tip: 'Si falla, puedes dar la espalda. Practícala con cuidado.' }),
  { ...t('De pie', 'Tomoe nage', 'Derribo', 'ambos', 'I', ['guardia', 'scramble'], { aliases: ['sumi gaeshi', 'derribo de sacrificio'] }), id: 'barrido-tomoe-nage' },
  t('De pie', 'Ashi barai', 'Derribo', 'ambos', 'I', ['scramble'], { aliases: ['de ashi barai', 'barrida de pie'] }),
  t('De pie', 'Snap down y front headlock', 'Control', 'ambos', 'F', ['scramble']),
  t('De pie', 'Tirar a guardia', 'Guardia', 'ambos', 'F', ['guardia', 'media'], { aliases: ['puxar', 'pull guard'] }),
  t('De pie', 'Guardia saltada', 'Guardia', 'ambos', 'I', ['guardia'], {
    rule: 'IBJJF 2027: descalificación en cinta blanca y menores de 16, también al saltar a triángulo o armbar.',
  }),

  // Guardia cerrada
  t('Guardia cerrada', 'Armbar desde guardia', 'Sumisión', 'ambos', 'F', ['guardia'], {
    nogi: 'Sin manga el brazo se escapa más fácil: controla la muñeca y aprieta las rodillas.',
  }),
  t('Guardia cerrada', 'Triángulo', 'Sumisión', 'ambos', 'F', ['guardia']),
  t('Guardia cerrada', 'Barrido de tijera', 'Barrido', 'gi', 'F', ['guardia'], { aliases: ['scissor sweep'] }),
  t('Guardia cerrada', 'Barrido hip bump', 'Barrido', 'ambos', 'F', ['guardia', 'scramble'], {
    aliases: ['hip bump', 'sit-up sweep', 'barrido de cadera'],
    gi: 'Abre la guardia cuando se sienta derecho, apoya una mano atrás y sube con la cadera sobre su hombro. Puedes controlar la manga del brazo libre.',
    nogi: 'Misma mecánica. Sin manga, controla la muñeca o pasa el brazo por encima del hombro (overhook) para que no lo saque.',
  }),
  t('Guardia cerrada', 'Barrido péndulo', 'Barrido', 'ambos', 'F', ['guardia'], { aliases: ['flower sweep'] }),
  t('Guardia cerrada', 'Kimura desde guardia', 'Sumisión', 'ambos', 'F', ['guardia', 'espalda']),
  t('Guardia cerrada', 'Guillotina', 'Sumisión', 'ambos', 'F', ['guardia', 'scramble']),
  t('Guardia cerrada', 'Omoplata', 'Sumisión', 'ambos', 'I', ['guardia']),

  // Guardia abierta
  t('Guardia abierta', 'Guardia mariposa', 'Guardia', 'ambos', 'F', ['guardia', 'scramble'], { aliases: ['butterfly'] }),
  t('Guardia abierta', 'Barrido de gancho', 'Barrido', 'ambos', 'F', ['guardia'], { aliases: ['hook sweep', 'elevador'] }),
  t('Guardia abierta', 'Toma de espalda desde mariposa', 'Toma de espalda', 'ambos', 'I', ['guardia', 'espalda']),
  t('Guardia abierta', 'Guardia De la Riva', 'Guardia', 'ambos', 'I', ['guardia'], {
    aliases: ['DLR'],
    gi: 'Gancho por fuera de su pierna, agarre de manga y de solapa o pantalón.',
    nogi: 'Sin tela controlas tobillo y muñeca; cuesta más sostenerla, muévete antes.',
  }),
  t('Guardia abierta', 'Berimbolo', 'Toma de espalda', 'ambos', 'A', ['guardia', 'espalda']),
  t('Guardia abierta', 'Crab ride', 'Toma de espalda', 'ambos', 'A', ['guardia', 'espalda']),
  t('Guardia abierta', 'Guardia araña', 'Guardia', 'gi', 'I', ['guardia'], { aliases: ['spider guard'] }),
  t('Guardia abierta', 'Guardia lazo', 'Guardia', 'gi', 'I', ['guardia'], { aliases: ['lasso'] }),
  t('Guardia abierta', 'Single leg X', 'Guardia', 'ambos', 'I', ['guardia', 'scramble', 'piernas'], { aliases: ['SLX', 'ashi garami de afuera'] }),
  t('Guardia abierta', 'Guardia X', 'Guardia', 'ambos', 'I', ['guardia'], { aliases: ['X-guard'] }),

  // Media guardia
  t('Media guardia', 'Underhook y subida', 'Transición', 'ambos', 'F', ['media', 'scramble']),
  t('Media guardia', 'Barrido old school', 'Barrido', 'ambos', 'F', ['media']),
  t('Media guardia', 'Dogfight', 'Barrido', 'ambos', 'I', ['media', 'scramble']),
  t('Media guardia', 'Knee shield', 'Guardia', 'ambos', 'F', ['media', 'guardia'], { aliases: ['Z guard'] }),
  t('Media guardia', 'Toma de espalda desde media', 'Toma de espalda', 'ambos', 'I', ['media', 'espalda']),
  t('Media guardia', 'Deep half', 'Guardia', 'ambos', 'I', ['media'], { aliases: ['media guardia profunda'] }),
  t('Media guardia', 'Barrido waiter', 'Barrido', 'ambos', 'I', ['media'], { aliases: ['waiter sweep'] }),
  t('Media guardia', 'Lockdown', 'Guardia', 'nogi', 'A', ['media']),

  // Pase de guardia
  t('Pase de guardia', 'Knee cut', 'Pase', 'ambos', 'F', ['presion', 'scramble'], { aliases: ['knee slice'] }),
  t('Pase de guardia', 'Toreando', 'Pase', 'ambos', 'F', ['scramble'], {
    gi: 'Agarras el pantalón a la altura de las rodillas, empujas las piernas a un lado y rodeas.',
    nogi: 'Los agarres son de paso: controla rodillas o tobillos y no te quedes quieto.',
  }),
  t('Pase de guardia', 'Leg drag', 'Pase', 'ambos', 'I', ['scramble', 'espalda']),
  t('Pase de guardia', 'Over under', 'Pase', 'ambos', 'I', ['presion']),
  t('Pase de guardia', 'Pase doble por debajo', 'Pase', 'ambos', 'F', ['presion'], { aliases: ['double under', 'stack pass'] }),
  t('Pase de guardia', 'Body lock pass', 'Pase', 'ambos', 'I', ['presion'], { aliases: ['body lock'] }),
  t('Pase de guardia', 'Pase de media con crossface', 'Pase', 'ambos', 'F', ['presion']),
  t('Pase de guardia', 'Backstep', 'Pase', 'ambos', 'A', ['scramble']),
  t('Pase de guardia', 'Headquarters', 'Control', 'ambos', 'I', ['presion'], { aliases: ['HQ'] }),

  // Control lateral, norte-sur y rodilla
  t('Control lateral', 'Control con crossface', 'Control', 'ambos', 'F', ['presion']),
  t('Control lateral', 'Kesa gatame', 'Control', 'ambos', 'F', ['presion']),
  t('Control lateral', 'Transición a montada', 'Transición', 'ambos', 'F', ['presion']),
  t('Control lateral', 'Americana', 'Sumisión', 'ambos', 'F', ['presion'], { aliases: ['ude garami'] }),
  t('Control lateral', 'Kimura desde lateral', 'Sumisión', 'ambos', 'F', ['presion', 'espalda']),
  t('Control lateral', 'Armbar desde lateral', 'Sumisión', 'ambos', 'I', ['presion']),
  t('Control lateral', 'Triángulo de brazo', 'Sumisión', 'ambos', 'I', ['presion'], { aliases: ['arm triangle', 'kata gatame'] }),
  t('Control lateral', 'Paper cutter', 'Sumisión', 'gi', 'I', ['presion']),
  t('Norte-sur', 'Control norte-sur', 'Control', 'ambos', 'I', ['presion']),
  t('Norte-sur', 'Estrangulación norte-sur', 'Sumisión', 'ambos', 'A', ['presion']),
  t('Rodilla en el abdomen', 'Rodilla en el abdomen', 'Control', 'ambos', 'F', ['presion', 'scramble'], { aliases: ['knee on belly'] }),
  t('Rodilla en el abdomen', 'Baseball bat choke', 'Sumisión', 'gi', 'I', ['presion']),

  // Montada
  t('Montada', 'Montada baja', 'Control', 'ambos', 'F', ['presion']),
  t('Montada', 'Montada en S', 'Control', 'ambos', 'I', ['presion'], { aliases: ['S-mount'] }),
  t('Montada', 'Montada técnica', 'Transición', 'ambos', 'I', ['presion', 'espalda']),
  t('Montada', 'Armbar desde montada', 'Sumisión', 'ambos', 'F', ['presion'], { aliases: ['juji gatame'] }),
  t('Montada', 'Estrangulación cruzada', 'Sumisión', 'gi', 'F', ['presion', 'guardia'], { aliases: ['cross collar choke'] }),
  t('Montada', 'Ezekiel', 'Sumisión', 'ambos', 'I', ['presion'], {
    aliases: ['Ezequiel'],
    gi: 'Metes la mano dentro de tu propia manga y cierras con el canto de la otra mano.',
    nogi: 'Variante sin gi: tomas tu propio antebrazo en lugar de la manga.',
  }),

  // Espalda y tortuga
  t('Espalda', 'Control con ganchos', 'Control', 'ambos', 'F', ['espalda'], { aliases: ['seatbelt'] }),
  t('Espalda', 'Body triangle', 'Control', 'ambos', 'I', ['espalda'], { aliases: ['triángulo de cuerpo'] }),
  t('Espalda', 'Mata león', 'Sumisión', 'ambos', 'F', ['espalda'], { aliases: ['mata-leão', 'rear naked choke'] }),
  t('Espalda', 'Short choke', 'Sumisión', 'ambos', 'I', ['espalda']),
  t('Espalda', 'Estrangulación arco y flecha', 'Sumisión', 'gi', 'I', ['espalda'], { aliases: ['bow and arrow'] }),
  t('Espalda', 'Armbar desde la espalda', 'Sumisión', 'ambos', 'I', ['espalda']),
  t('Tortuga', 'Toma de espalda desde tortuga', 'Toma de espalda', 'ambos', 'F', ['espalda', 'scramble']),
  t('Tortuga', 'Clock choke', 'Sumisión', 'gi', 'I', ['espalda'], { aliases: ['estrangulación de reloj'] }),
  t('Tortuga', 'Crucifijo', 'Control', 'ambos', 'A', ['espalda']),
  { ...t('Tortuga', "D'Arce", 'Sumisión', 'ambos', 'I', ['scramble', 'presion']), id: 'darce' },
  t('Tortuga', 'Anaconda', 'Sumisión', 'ambos', 'I', ['scramble']),

  // Piernas
  t('Piernas', 'Entrada a ashi garami', 'Control', 'ambos', 'F', ['piernas', 'guardia', 'scramble'], { aliases: ['ashi recto'] }),
  t('Piernas', 'Llave de tobillo recta', 'Sumisión', 'ambos', 'F', ['piernas', 'guardia', 'scramble'], { aliases: ['straight ankle lock', 'chave de pé'], rule: ANKLE }),
  t('Piernas', 'Kneebar', 'Sumisión', 'ambos', 'A', ['piernas'], { rule: BROWN }),
  t('Piernas', 'Toe hold', 'Sumisión', 'ambos', 'A', ['piernas'], { rule: BROWN }),
  t('Piernas', 'Inside sankaku', 'Control', 'nogi', 'A', ['piernas'], { aliases: ['saddle', 'honey hole', '411'] }),
  t('Piernas', '50/50', 'Guardia', 'ambos', 'A', ['piernas']),
  t('Piernas', 'Heel hook externo', 'Sumisión', 'nogi', 'A', ['piernas'], { rule: HEEL, tip: HEEL_TIP }),
  t('Piernas', 'Heel hook interno', 'Sumisión', 'nogi', 'A', ['piernas'], { rule: HEEL, tip: HEEL_TIP }),

  // Defensa y escapes
  t('Defensa', 'Escape de montada', 'Escape', 'ambos', 'F', ['media', 'scramble'], { aliases: ['upa', 'puente'] }),
  t('Defensa', 'Escape codo-rodilla', 'Escape', 'ambos', 'F', ['media', 'guardia'], { aliases: ['elbow escape', 'camarón'] }),
  t('Defensa', 'Escape de control lateral', 'Escape', 'ambos', 'F', ['media', 'guardia']),
  t('Defensa', 'Escape de espalda', 'Escape', 'ambos', 'F', ['scramble', 'espalda']),
  t('Defensa', 'Granby roll', 'Escape', 'ambos', 'I', ['scramble']),
  t('Defensa', 'Postura dentro de la guardia', 'Defensa', 'ambos', 'F', ['presion']),
  t('Defensa', 'Sprawl', 'Defensa', 'ambos', 'F', ['scramble', 'presion']),
  t('Defensa', 'Levantada técnica', 'Escape', 'ambos', 'F', ['scramble'], { aliases: ['technical standup'] }),
  t('Defensa', 'Limpiar la línea de rodilla', 'Defensa', 'ambos', 'F', ['piernas', 'guardia', 'scramble'], {
    tip: 'Es la base para defender cualquier llave de pierna: saca la rodilla de entre sus piernas antes de girar.',
  }),
  t('Defensa', 'Botar el pie en ashi recto', 'Escape', 'ambos', 'F', ['piernas', 'scramble']),
]

// Secuencias: si el rival reacciona así, se abre esta técnica.
// verified: false = convención de tatami sin fuente publicada; se muestra con aviso.
export interface Edge {
  from: string
  reaction: string
  to: string
  verified: boolean
}

const e = (from: string, reaction: string, to: string, verified = true): Edge => ({ from, reaction, to, verified })

export const SEQUENCES: Edge[] = [
  e('single-leg', 'Gira la cadera y aleja la pierna', 'double-leg'),
  e('double-leg', 'Hace sprawl', 'single-leg'),
  e('tirar-a-guardia', 'Se inclina hacia adelante', 'ankle-pick'),
  e('snap-down-y-front-headlock', 'Te da el cuello', 'guillotina'),
  e('snap-down-y-front-headlock', 'Se da la vuelta', 'toma-de-espalda-desde-tortuga'),
  e('snap-down-y-front-headlock', 'Gira hacia tu brazo', 'darce'),
  e('barrido-hip-bump', 'Apoya la mano para no caer', 'kimura-desde-guardia'),
  e('kimura-desde-guardia', 'Saca el brazo y empuja hacia adelante', 'guillotina'),
  e('kimura-desde-guardia', 'Tira del brazo y se levanta', 'barrido-hip-bump'),
  e('guillotina', 'Esconde el cuello', 'triangulo'),
  e('armbar-desde-guardia', 'Saca el codo o junta las manos', 'triangulo'),
  e('triangulo', 'Mantiene la postura fuerte', 'omoplata'),
  e('barrido-de-tijera', 'Se levanta', 'barrido-pendulo', false),
  e('guardia-mariposa', 'Se inclina hacia adelante', 'barrido-de-gancho'),
  e('guardia-mariposa', 'Se sienta hacia atrás', 'toma-de-espalda-desde-mariposa'),
  e('guardia-de-la-riva', 'Cae sentado tras el barrido', 'berimbolo'),
  e('berimbolo', 'Se queda de pie', 'crab-ride'),
  e('single-leg-x', 'Salta o apoya la pierna libre', 'guardia-x'),
  e('underhook-y-subida', 'Te aplasta y quita el underhook', 'deep-half'),
  e('deep-half', 'Se apoya para tener base', 'barrido-waiter'),
  e('barrido-old-school', 'Se queda atascado a medias', 'dogfight'),
  e('toreando', 'Enmarca para recuperar la guardia', 'leg-drag'),
  e('toreando', 'Mete la rodilla', 'knee-cut'),
  e('toreando', 'Gira a tortuga', 'toma-de-espalda-desde-tortuga', false),
  e('knee-cut', 'Recupera la guardia', 'backstep'),
  e('knee-cut', 'Te gana el underhook', 'leg-drag', false),
  e('americana', 'Estira el brazo', 'armbar-desde-lateral'),
  e('kimura-desde-lateral', 'Estira el brazo o agarra su cinturón', 'armbar-desde-lateral'),
  e('montada-baja', 'Empuja con los brazos', 'armbar-desde-montada'),
  e('montada-baja', 'Se gira de lado', 'montada-tecnica'),
  e('estrangulacion-cruzada', 'Empuja tus brazos', 'armbar-desde-montada'),
  e('montada-tecnica', 'Te da la espalda', 'control-con-ganchos'),
  e('mata-leon', 'Pela el brazo de arriba', 'short-choke'),
  e('short-choke', 'Se defiende bien', 'control-con-ganchos'),
  e('toma-de-espalda-desde-tortuga', 'Rueda (Granby)', 'crucifijo'),
  e('escape-de-montada', 'Apoya una mano en el suelo', 'escape-codo-rodilla'),
  e('llave-de-tobillo-recta', 'Se defiende del tobillo', 'kneebar'),
  e('kneebar', 'Dobla la rodilla', 'toe-hold', false),
  e('heel-hook-externo', 'Gira hacia la llave', 'heel-hook-interno', false),
]

// Qué técnica se ve con el kit elegido. "ambos" en el perfil muestra todo.
export const fitsKit = (t: Technique, kit: Kit | 'todo') => kit === 'todo' || kit === 'ambos' || (t.kit ?? 'ambos') === 'ambos' || t.kit === kit
