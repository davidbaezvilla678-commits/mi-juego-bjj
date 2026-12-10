# Mi juego BJJ

Responder en español, directo y práctico.

## Idea
App para que cada practicante construya su propio juego. Es para el alumno.

- Preguntas al inicio (cinta, tiempo semanal, meta, gustos, estatura y peso opcionales).
- Sugiere estilos; la persona puede elegir cualquiera. El cuerpo pesa poco.
- Biblioteca de técnicas, propias incluidas.
- El avance lo marca la persona por técnica: la conozco, la drilleo, me sale en rolls, es mía.

## Reglas de producto
Sin graduaciones, requisitos, rachas, metas de horas, porcentajes ni comparaciones. Ver si cumples o no hace daño, y las horas no miden el nivel. El tiempo disponible solo ajusta cuántas técnicas sugerir.

## Código
React, TypeScript y Vite. `npm install`, `npm run dev`, `npm run build` (genera un solo HTML en `dist/`), `npm run deploy` (lo publica en GitHub Pages: https://davidbaezvilla678-commits.github.io/mi-juego-bjj/, rama `gh-pages`).

- `src/techniques.ts`: estilos y biblioteca
- `src/recommend.ts`: sugerencias y plan inicial
- `src/store.ts`: estado; único punto que toca el almacenamiento (hoy localStorage)
- `src/Onboarding.tsx`, `src/screens.tsx`, `src/TechniqueCard.tsx`: pantallas

## Estado (10 dic 2026)
- Investigación de técnicas, secuencias y reglas IBJJF 2027: `reports/` y `research_notes/`.
- Diseño (6 pantallas) en `diseno/`, ya pasado al código:
  - 8 preguntas: cinta, gi/no-gi, otra arte marcial (+ tiempo), horas, meta, gustos, finalización (incluye piernas), cuerpo.
  - Sugerencias con "lo que ya traes" (se marca como "La conozco") y plan inicial filtrado por gi/no-gi, sin técnicas avanzadas ni restringidas.
  - Biblioteca: 95 técnicas con tipo, gi/no-gi, nivel, alias, notas de agarre gi/no-gi, avisos IBJJF 2027 y de seguridad. Filtro por kit y tipo.
  - Ficha de técnica (`Detail` en `TechniqueCard.tsx`) con "Si el rival…" (39 secuencias en `SEQUENCES`; `verified: false` = costumbre de tatami sin fuente).
  - Nuevo estilo "Piernas". Posiciones nuevas: Norte-sur, Rodilla en el abdomen, Tortuga.
- Ids sin acentos; `migrate()` en `store.ts` traslada el progreso guardado con ids viejos.
- Arreglado: tomoe nage en De pie, aviso de llave de tobillo recta, defensas de leg locks.

## Pendiente
- Que un profesor revise la biblioteca y las reglas de sugerencia (son un primer borrador).
- Probarlo con compañeros antes de agregar cuentas y base de datos (Supabase).
- Revisar con un profesor las secuencias marcadas sin fuente y los conocimientos por arte marcial (`ARTS` en `recommend.ts`).
- Decidir si se cobra y cuánto.
