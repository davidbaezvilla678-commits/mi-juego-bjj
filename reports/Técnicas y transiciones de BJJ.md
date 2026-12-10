# Cada defensa del rival abre la siguiente técnica

El jiu-jitsu brasileño se enseña hoy como un grafo, no como una lista. Unas pocas posiciones "hub" (guardia cerrada, De la Riva, la familia SLX/X/K, media guardia, HQ, control lateral, montada, espalda, tortuga/front headlock y ashi garami) concentran casi todas las técnicas. Las técnicas se encadenan porque **la defensa correcta contra el ataque A deja expuesto el ataque B**: el rival apoya la mano y se abre la kimura, empuja en la montada y se abre el armbar, pelea el mata-león y aparece el short choke. Las fuentes de instructores organizan este material como árboles "reacción del rival → respuesta", y eso encaja directamente con el modelo de "secuencias entre técnicas" que busca "Mi juego BJJ". Para la biblioteca, el cambio normativo más urgente es el reglamento **IBJJF 2027, en vigor desde el 1 de enero de 2027**: la llave de tobillo recta pasa a ser ilegal para cintas blancas y juveniles de 16–17 años, y saltar a guardia cerrada pasa a ser descalificación para blancas y menores de 16 ([IBJJF Rule Changes 2027](https://ibjjf.com/rule-changes-2027)). La biblioteca actual (`src/techniques.ts`, 40 técnicas) ya cubre bien las posiciones, pero le faltan alias, tipo, gi/no-gi, legalidad y, sobre todo, las aristas entre técnicas. Una advertencia sobre las fuentes: casi todas son blogs y vídeos de instructores (BJJ Fanatics, Grapplearts, Evolve, Digitsu, Atos, BJJ Atlas), no textos revisados por pares. Las únicas fuentes primarias normativas son las de la IBJJF. En este informe, las afirmaciones que son convención de practicantes sin fuente verificada llevan la marca **[convención]**.

## Siete hubs concentran el catálogo de técnicas

El catálogo de las notas suma unas 250 entradas. Las tablas siguientes resumen las técnicas útiles para ampliar la biblioteca, ordenadas con las posiciones que ya usa la app (`De pie`, `Guardia cerrada`, `Guardia abierta`, `Media guardia`, `Pase de guardia`, `Control lateral`, `Montada`, `Espalda`, `Piernas`, `Defensa`). Se proponen además tres posiciones nuevas: north-south, rodilla en el abdomen y tortuga/front headlock. Nivel: F = fundamental, I = intermedio, A = avanzado. Gi: G = solo gi, N = no-gi o preferente no-gi, A = ambos.

### De pie: derribos de lucha, judo y la tirada a guardia

Los currículos coinciden en un núcleo básico de pie: **doble y simple pierna, ankle pick, osoto gari, arm drag y tirar a guardia** ([Grapplearts top 10](https://www.grapplearts.com/top-10-throws-and-takedowns-for-bjj); [GB Fundamentals](https://graciebarra.com/gb-news/gb-fundamentals-the-double-leg-takedown)). Los derribos de sacrificio (tomoe nage, sumi gaeshi) tienen poco riesgo, porque si fallan quedas en guardia. Uchi mata y seoi nage de rodillas exponen la espalda y se consideran avanzados ([Grapplearts top 10](https://www.grapplearts.com/top-10-throws-and-takedowns-for-bjj)). Hay que corregir un detalle de la biblioteca actual: el tomoe nage está en `Guardia abierta`, pero es un derribo de sacrificio desde de pie.

| Técnica (nombre usual · alias) | Tipo | Gi | Nivel | Fuente |
|---|---|---|---|---|
| Double leg · doble pierna | derribo | A | F | [Evolve](https://evolve-mma.com/blog/everything-you-need-to-know-about-the-double-leg-takedown/) |
| Single leg · simple pierna (cabeza por fuera ilegal en blanca IBJJF) | derribo | A | F | [Grapplearts](https://www.grapplearts.com/top-10-throws-and-takedowns-for-bjj) |
| Low single · single bajo | derribo | A | I | [Grapplearts](https://www.grapplearts.com/top-10-throws-and-takedowns-for-bjj) |
| Ankle pick | derribo | A (mejor con solapa) | F–I | [Grapplearts](https://www.grapplearts.com/top-10-throws-and-takedowns-for-bjj) |
| Collar drag · arrastre de cuello | derribo / espalda | G | I | [Grapplearts](https://www.grapplearts.com/top-10-throws-and-takedowns-for-bjj) |
| Arm drag + zancadilla interior | derribo / espalda | A | F–I | [Grapplearts arm drag](https://www.grapplearts.com/the-bjj-arm-drag/) |
| Osoto gari | derribo | A | F | [Grapplearts 3 steps](https://www.grapplearts.com/the-3-steps-to-a-takedown/) |
| Tomoe nage · sumi gaeshi | sacrificio | A | I–A | [Grapplearts](https://www.grapplearts.com/top-10-throws-and-takedowns-for-bjj) |
| De ashi barai · barrida de pie | derribo | A | I–A | [Grapplearts](https://www.grapplearts.com/top-10-throws-and-takedowns-for-bjj) |
| Uchi mata · seoi nage de rodillas | derribo | A / G | A | [Grapplearts](https://www.grapplearts.com/top-10-throws-and-takedowns-for-bjj) |
| Tirar a guardia · "puxar" | entrada a guardia | A | F | [BJJ Fanatics](https://bjjfanatics.com/blogs/techniques/takedowns) |
| Guardia saltada | entrada a guardia | A | I | [IBJJF 2027](https://ibjjf.com/rule-changes-2027) |
| Snap down → front headlock | control | A | F–I | [House of Grapplers](https://www.houseofgrapplers.com/explore/news/dd33f350-1aaf-49f4-b6b2-41f8e27f28c5) |
| Imanari roll / entradas a pierna de pie | entrada a llave | N | A | [Grapplearts](https://www.grapplearts.com/5-leglock-entries-from-standup) |

### Guardia cerrada y mariposa: la base que todos comparten

La guardia cerrada tiene el núcleo fundamental más estable: **hip bump, tijera, péndulo (flower), kimura, guillotina, armbar, triángulo, omoplata y cruzada** ([Graciemag](https://sensobjj.com/blogs/graciemag-1/the-hip-bump-sweep-building-combinations); [jiujitsu.com](https://jiujitsu.com/blogs/techniques/closed-guard-armbar-to-omoplata)). Para la tijera, el péndulo y la cruzada, las notas solo confirman que existen ([Wikipedia](https://en.wikipedia.org/wiki/List_of_Brazilian_jiu-jitsu_techniques)); sus reacciones son **[convención]**. La rubber guard con Mission Control (zombie, New York, chill dog → triángulo, omoplata, gogoplata) es el sistema avanzado del 10th Planet ([Digitsu](https://digitsu.com/t/mission-control)). La mariposa con arm drag funciona igual en gi y en no-gi, y de ella salen el barrido de gancho, el barrido elevador y la toma de espalda ([Paragon](https://paragonjiujitsu.vhx.tv/paragon-masters-library/videos/arm-drag-to-the-back-in-butterfly-guard); [Atos](https://live.atosbjjondemand.com/back-takes-no-gi/videos/arm-drag-to-back-take-from-butterfly-guard-sweep-option)).

### Guardias abiertas: de la manga a la pierna

Las guardias abiertas se enseñan como intermedias o avanzadas. Funcionan como hubs de barridos, tomas de espalda y llaves de pierna. La **De la Riva** sostiene el barrido de hoz, el trípode, el balloon sweep (gi), el berimbolo y el crab ride ([BJJ Fanatics DLR](https://bjjfanatics.com/blogs/news/understanding-the-de-la-riva-guard); [JitsuIQ](https://jitsuiq.com/sweeps/de-la-riva-sweep.html); [Grapplearts berimbolo](https://www.grapplearts.com/Blog/2013/11/the-3-steps-of-berimbolo/)). La **RDLR** da acceso al Kiss of the Dragon y al SLX ([BJJ Fanatics KOTD](https://bjjfanatics.com/blogs/news/kiss-of-the-dragon-to-x-guard)). Las guardias **araña, lazo, cuello-manga y worm** dependen de la tela ([Evolve lasso](https://evolve-mma.com/blog/complete-guide-to-the-bjj-lasso-guard/); [Lowkick worm](https://www.lowkickmma.com/worm-guard/)). La familia de ganchos de pierna (**SLX, X y K guard**) es la que más cuenta en no-gi y conecta con las llaves de pierna: desde SLX salen el barrido en ángulo, el technical standup y la llave de tobillo ([JitsuIQ SLX](https://jitsuiq.com/positions/guard/single-leg-x-guard.html); [Digitsu](https://digitsu.com/t/single-leg-x-sweep)), y desde K guard salen pierna, barrido o matrix según la reacción ([BJJEE](https://www.bjjee.com/articles/learn-the-k-guard-lachlan-giless-favorite-guard-for-leglocks/)). BJJ Atlas, la única fuente para la K guard y el cuello-manga, es un sitio de autor desconocido y debe tratarse como fuente secundaria.

### Media guardia: underhook contra crossface

Toda la media guardia gira alrededor de una disputa. **Si el de abajo gana el underhook**, tiene old school, dogfight y toma de espalda. **Si lo aplastan**, pasa a deep half (waiter, Homer Simpson, Plan B) o a lockdown y electric chair. **Si el de arriba gana crossface + underhook**, pasa ([BJJ Atlas old school](https://bjj-atlas.pages.dev/sweeps/old-school-sweep); [Evolve deep half](https://evolve-university.com/blog/4-sweeps-from-deep-half-guard-you-need-to-know/); [BJJ Fanatics electric chair](https://bjjfanatics.com/blogs/news/electric-chair-bjj); [BJJ Theory](https://bjjtheory.substack.com/p/high-level-overview-of-half-guard)). La Z guard o knee shield es la variante de marcos: rainbow sweep, cambio a gancho de mariposa y barrido con solapa en gi ([Evolve Z guard](https://evolve-mma.com/blog/complete-guide-to-the-bjj-z-guard/)). Hay varios choques de nombres que la app debe guardar como alias y no como etiquetas únicas: "Plan B" designa tanto un barrido contra whizzer como la toma de espalda desde deep half ([Kids Professor](https://kidsprofessor.squarespace.com/half-guard-plan-b-sweep)); "Z guard" y "knee shield" se usan como sinónimos o como posiciones distintas según la fuente ([lowkickmma](https://lowkickmma.com/z-guard)); y "coyote" se confunde con "dogfight" ([jiujitsu.com](https://jiujitsu.com/blogs/jiujitsu/the-coyote-half-guard-by-lucas-leite)). El John Wayne sweep y la mecánica detallada del kimura trap son **[convención]**.

### Pases: velocidad contra presión, con HQ como centro

Los pases se enseñan como sistemas conectados. **Toreando ↔ knee cut ↔ leg drag** forman el ciclo clásico de velocidad: si el rival enmarca, leg drag; si mete la rodilla, knee cut ([BJJ Fanatics Giles](https://bjjfanatics.com/blogs/news/connecting-the-toreando-to-the-leg-drag-with-lachlan-giles); [Atos Galvão](https://live.atosbjjondemand.com/passing/videos/toreando-pass-concepts-knee-cut-leg-drag)). **HQ (headquarters)** es el hub de presión del que salen knee cut, toreando, over-under, smash, stack, leg drag y backstep ([BJJ Fanatics HQ](https://bjjfanatics.com/blogs/news/bjj-headquarters-position); [Evolve HQ](https://evolve-mma.com/blog/understanding-headquarters-passing-in-bjj/)). En no-gi, el sistema de Danaher tiene cuatro fases: abrir la guardia cerrada; body lock contra el rival sentado; toreando contra el rival tumbado; y caer en media guardia para pasar con control de cabeza ([Senso/Graciemag](https://sensobjj.com/blogs/graciemag-1/john-danaher-details-his-systematic-approach-to-no-gi-guard-passing)). Completan el catálogo el leg weave → long step, el X-pass, el float pass y el kick pass ([Digitsu leg weave](https://digitsu.com/t/leg-weave); [Evolve long step](https://evolve-mma.com/blog/how-to-perfect-the-long-step-pass-in-bjj/); [Digitsu X-pass](https://digitsu.com/t/x-pass)). Desde media guardia por arriba, Danaher invierte el orden habitual del pase: primero el tren superior (crossface + underhook lejano), después liberar la rodilla, apoyarla en el suelo (tres cuartos de montada o de lateral) y por último liberar el tobillo. Con un solo underhook, nunca se pasa hacia el lado del underhook ([BJJ Theory](https://bjjtheory.substack.com/p/high-level-overview-of-half-guard)). Desde arriba también hay sumisiones: kimura, D'Arce, triángulo de brazo y, en gi, el loop choke ([Grapplearts D'Arce](https://www.grapplearts.com/step-by-step-darce-choke-vs-the-half-guard/); [Grappling School](https://grapplingschool.com/11-submissions-from-half-guard/)).

### Posiciones superiores: lateral, north-south, rodilla, montada y espalda

La jerarquía puntuable de la IBJJF ordena las posiciones superiores: **espalda y montada 4 puntos, pase 3, rodilla en el abdomen 2**, todas mantenidas 3 segundos ([Gymdesk ES](https://gymdesk.com/es/blog/jiu-jitsu-point-system)). El control lateral (con sus variantes cien kilos, kesa y north-south) es el hub al que se llega tras el pase ([Digitsu 100 kilos](https://digitsu.com/t/100-kilos); [Wikipedia north-south](https://en.wikipedia.org/wiki/North%E2%80%93south_position)).

| Posición | Sumisiones y transiciones con fuente | Fuente |
|---|---|---|
| Control lateral / cien kilos | Americana → kimura → armbar recto; step-over armbar; paper cutter (gi); triángulo de brazo | [Senso](https://sensobjj.com/blogs/graciemag-1/side-control-3-fundamental-submissions); [Evolve](https://evolve-mma.com/blog/top-7-bjj-attacks-from-the-side-control-position/) |
| North-south (norte-sur) | Estrangulación norte-sur; kimura; vuelta a lateral → paper cutter | [Evolve](https://evolve-mma.com/blog/top-7-bjj-attacks-from-the-side-control-position/) |
| Rodilla en el abdomen | Control "casi tan bueno como la montada, menos estable"; triángulo de brazo, subir a montada; baseball bat (gi) | [Evolve](https://evolve-mma.com/blog/top-7-bjj-attacks-from-the-side-control-position/); [Gymdesk ES](https://gymdesk.com/es/blog/jiu-jitsu-submissions) |
| Montada (baja, alta, en S, técnica) | Cruzada (gi), americana, armbar desde S-mount, Ezequiel, triángulo de brazo, toma de espalda | [Wikipedia Mount](https://en.wikipedia.org/wiki/Mount_(grappling)); [Evolve S-mount](https://evolve-mma.com/blog/how-to-perform-the-s-mount-in-bjj/) |
| Espalda (ganchos, triángulo de cuerpo, seatbelt) | Mata-león → short choke; arco y flecha (gi); armbar y triángulo desde la espalda; straitjacket; crucifijo | [Evolve short choke](https://evolve-mma.com/blog/what-is-the-short-choke-in-bjj/); [BJJ Fanatics straitjacket](https://bjjfanatics.com/blogs/news/back-control-the-strait-jacket-system) |
| Tortuga / front headlock | Seatbelt → ganchos; clock choke (gi); crucifijo; guillotina, D'Arce, anaconda, corbata peruana | [Digitsu](https://digitsu.com/t/turtle-to-back-take); [Grapplearts clock](https://www.grapplearts.com/clock-choke/); [BJJ Atlas](https://bjj-atlas.pages.dev/turtle/turtle-attacks) |

Kesa gatame y kesa invertida, el armbar giratorio desde la rodilla y las subidas de lateral a montada están en el catálogo como **[convención]**: no se encontró fuente concreta para ellas.

### Leg locks: posición de control más mecanismo de rotura

Danaher resume las llaves de pierna en dos piezas: **el ashi garami es el mecanismo de control y el heel hook el mecanismo de rotura** ([BJJ Fanatics Danaher](https://bjjfanatics.com/blogs/news/master-the-outside-heel-hook-with-john-danaher)). Las posiciones son ashi recto (irimi), SLX, outside ashi, cross ashi, inside sankaku/saddle (alias honey hole o 411), 50/50, backside 50/50, ashi de mariposa y K guard ([Sweet Science of Fighting](https://sweetscienceoffighting.com/guides/leg-lock-positions); [BJJ Fanatics sankaku](https://bjjfanatics.com/blogs/news/what-is-inside-sankaku-leg-attack-entanglement)). Las finalizaciones son llave de tobillo recta, Estima lock, toe hold, kneebar, heel hook interno y externo, calf slicer y Aoki lock. Las defensas se apoyan en un principio universal, **limpiar la línea de rodilla**, y en tres técnicas concretas: "botar" el pie en ashi recto, girar la planta hacia el rival y conectar los pies en outside ashi, y el heel slip contra el heel hook interno ([Evolve escape guide](https://evolve-mma.com/blog/the-bjj-leg-lock-escape-guide/)). El dato de seguridad más importante procede de un estudio de 2026 en *Sports Health* (Piekarski et al.): **26,5 lesiones de rodilla por cada 1.000 combates con heel hook permitido, frente a 2,2 sin él**, y el heel hook tiene la tasa de lesión más alta entre las llaves articulares (36,4 por 1.000) ([BJJDoc](https://bjjdoc.com/?p=25126)). Solo se leyó un resumen del artículo, no el original. Como el dolor llega tarde, la recomendación es rendirse por la posición, no por el dolor. El consejo de "girar con la llave" es **[convención discutida]**: no tiene fuente.

### Escapes y defensas: marcos, puente y camarón

Los escapes fundamentales se apoyan en marcos, puente (upa) y camarón. **Montada:** upa (la lección 1 de Gracie Combatives) y, si el rival apoya una mano, codo-rodilla → media guardia o mariposa → barrido ([Gracie University](https://www.gracieuniversity.com/Pages/Public/Course?se=299); [BJJEE](https://www.bjjee.com/articles/bjj-basics-elbow-escape-from-mount-to-butterfly-sweep/)). **Control lateral:** bloquear el crossface, puente, camarón, meter la rodilla y llevar la pierna hacia el hombro del rival, no por la línea del cinturón; también underhook y salir a rodillas ([Grapplearts](https://www.grapplearts.com/how-to-escape-side-control/)). **Espalda:** dos contra uno en la mano que estrangula, hombros al suelo, limpiar el gancho y girar a media guardia. El error típico es girar antes de controlar la mano ([Digitsu](https://digitsu.com/t/back-control-escape)). **Tortuga:** Granby roll o sit-out cuando la cadera del de arriba flota ([Evolve](https://evolve-mma.com/blog/5-best-turtle-escapes-in-bjj/)). Son avanzados el ghost escape ([Elite Sports](https://www.elitesports.com/blogs/news/bjj-ghost-escape-best-way-to-escape-side-control)), el giro desde north-south ([BJJEE](https://www.bjjee.com/articles/the-spinning-escape-is-a-fantastic-escape-from-north-south/)) y los escapes de montada técnica ([Evolve](https://evolve-mma.com/blog/5-easy-ways-to-escape-the-technical-mount/)). Son **[convención]** sin fuente verificada el escape de rodilla en el abdomen, el hitchhiker contra el armbar, la postura contra el triángulo, la defensa de guillotina, la defensa de kimura y el jailbreak.

## Las secuencias siguen tres reacciones arquetípicas

Las fuentes estructuran las combinaciones como árboles de decisión, y casi todas las reacciones caben en tres familias: **el rival apoya o se sienta** (se abre la kimura o el barrido), **el rival presiona hacia delante** (guillotina, elevador, llave de pierna) y **el rival tira o se aleja** (espalda, technical standup, X). La tabla recoge secuencias con fuente que se pueden cargar como aristas.

| Desde | Reacción del rival | Siguiente técnica | Fuente |
|---|---|---|---|
| Hip bump | apoya la mano en el suelo | Kimura | [Graciemag](https://sensobjj.com/blogs/graciemag-1/the-hip-bump-sweep-building-combinations) |
| Kimura (guardia) | saca el brazo / empuja adelante | Guillotina → (esconde el cuello) triángulo | [Graciemag](https://sensobjj.com/blogs/graciemag-1/the-hip-bump-sweep-building-combinations) |
| Kimura (guardia) | tira del brazo y se levanta | Hip bump | [Atos](https://live.atosbjjondemand.com/packages/intro-jiu-jitsu/videos/intro-day-10-techniques-1-3) |
| Armbar (guardia) | saca el codo / junta las manos | Triángulo | [jiujitsu.com](https://jiujitsu.com/blogs/techniques/closed-guard-armbar-to-omoplata) |
| Triángulo | postura fuerte / triángulo flojo | Omoplata → (rueda) barrido | [jiujitsu.com](https://jiujitsu.com/blogs/techniques/closed-guard-armbar-to-omoplata) |
| Mariposa + arm drag | se inclina hacia delante | Barrido de gancho / elevador | [Paragon](https://paragonjiujitsu.vhx.tv/paragon-masters-library/videos/arm-drag-to-hook-sweep-from-butterfly-guard) |
| Mariposa + arm drag | se sienta atrás | Toma de espalda | [Paragon](https://paragonjiujitsu.vhx.tv/paragon-masters-library/videos/arm-drag-to-the-back-in-butterfly-guard) |
| De la Riva | cae sentado tras la hoz | Berimbolo | [JitsuIQ](https://jitsuiq.com/sweeps/de-la-riva-sweep.html) |
| Berimbolo | se queda de pie | Crab ride → espalda | [BJJ Fanatics](https://bjjfanatics.com/blogs/news/easy-back-take-from-de-la-riva) |
| RDLR → Kiss of the Dragon | cubre la espalda | X-guard → barrido | [BJJ Fanatics](https://bjjfanatics.com/blogs/news/kiss-of-the-dragon-to-x-guard) |
| SLX | apoya o salta la pierna libre | Technical standup / X completa | [Digitsu](https://digitsu.com/t/single-leg-x-sweep) |
| K guard | pesa / tira atrás / cruza la pierna | Heel hook (N) / barrido de X / matrix | [BJJ Atlas](https://bjj-atlas.pages.dev/guard-system/k-guard) |
| Old school | hace whizzer | Duck under → espalda | [BJJ Atlas](https://bjj-atlas.pages.dev/sweeps/old-school-sweep) |
| Old school | se atasca a medias | Dogfight | [BJJ Atlas](https://bjj-atlas.pages.dev/sweeps/old-school-sweep) |
| Media guardia (underhook) | te aplasta | Deep half → waiter | [BJJ Atlas](https://bjj-atlas.pages.dev/sweeps/waiter-sweep) |
| Homer Simpson | se apoya (base) | Waiter → Plan B (espalda) | [Evolve](https://evolve-university.com/blog/4-sweeps-from-deep-half-guard-you-need-to-know/) |
| Footgrab sweep | esconde la pierna | Rollunder → (planta, whizzer) Air Guitar | [Grapplearts](https://www.grapplearts.com/my-favorite-one-two-three-sweep-combo-from-the-half-guard/) |
| Toreando | enmarca para recuperar | Leg drag | [BJJ Fanatics Giles](https://bjjfanatics.com/blogs/news/connecting-the-toreando-to-the-leg-drag-with-lachlan-giles) |
| Toreando | mete la rodilla | Knee cut | [Atos](https://live.atosbjjondemand.com/passing/videos/toreando-pass-concepts-knee-cut-leg-drag) |
| Knee cut | recupera la guardia | Backstep → cuarto de guardia → pase | [Atos Hinger](https://live.atosbjjondemand.com/10-min/videos/basic-knee-cut-pass-back-step-to-top-quarter-guard-pass) |
| Americana (lateral) | estira el brazo | Armbar recto | [Senso](https://sensobjj.com/blogs/graciemag-1/side-control-3-fundamental-submissions) |
| Kimura (lateral) | estira el brazo / agarra el cinturón | Armbar | [Atos](https://live.atosbjjondemand.com/packages/side-control-combo/videos/basic-kimura-lock-to-armbar-1) |
| Montada | empuja con los brazos | Armbar (juji) | [Wikipedia Mount](https://en.wikipedia.org/wiki/Mount_(grappling)) |
| Cruzada (montada) | empuja los brazos | Armbar | [Paragon](https://paragonjiujitsu.vhx.tv/paragon-masters-library/videos/cross-choke-to-armlock-combination-from-mount) |
| Americana (montada) | gira y cruza los brazos | Armbar | [Evolve](https://evolve-mma.com/blog/bjj-101-the-americana/) |
| Montada | se gira | Montada técnica / S → espalda | [Atos](https://live.atosbjjondemand.com/cross-collar-choke/videos/back-attack-from-mount-submission-by-collar-choke) |
| Mata-león | quita el brazo de arriba / pela el brazo | Short choke → (falla) seatbelt | [Evolve](https://evolve-mma.com/blog/what-is-the-short-choke-in-bjj/) |
| Front headlock | da el cuello / rodea / gira | Guillotina / espalda / D'Arce-anaconda | [House of Grapplers](https://www.houseofgrapplers.com/explore/news/dd33f350-1aaf-49f4-b6b2-41f8e27f28c5) |
| Tortuga (arriba) | hace Granby | Clock choke (gi) / crucifijo | [Sherdog](https://forums.sherdog.com/threads/escaping-back-take-from-turtle-transition-granby-style.3257193/) |
| Upa (montada, abajo) | apoya una mano | Codo-rodilla → mariposa → barrido | [Elite Sports](https://www.elitesports.com/blogs/news/how-to-escape-the-mount-in-bjj) |
| Reposición desde lateral | hace sprawl | Volver a hacer camarón / underhook a rodillas | [Grapplearts](https://www.grapplearts.com/how-to-escape-side-control/) |
| Single leg | gira la cadera y se aleja | Double leg (y viceversa con sprawl) | [Grapplearts](https://www.grapplearts.com/top-10-throws-and-takedowns-for-bjj) |
| Falso pull guard | se inclina adelante | Ankle pick | [Grapplearts](https://www.grapplearts.com/top-10-throws-and-takedowns-for-bjj) |
| Amago de tobillo | — | Apoyar la mano, cadera dentro → kneebar | [BJJ Fanatics](https://bjjfanatics.com/blogs/news/does-your-leg-lock-game-have-all-6-of-these-techniques) |
| Ashi con lazo de tobillo | — | Inside sankaku → heel hook | [BJJEE Danaher](https://www.bjjee.com/?p=52589) |

Varias secuencias muy conocidas carecen de fuente y deben marcarse **[convención]**: tijera → (se levanta) péndulo o hip bump; toreando → (gira a tortuga) seatbelt; knee cut → (underhook desde abajo) backstep o leg drag; heel hook externo → (gira hacia la llave) saddle → heel hook interno; kneebar ↔ toe hold según el rival doble o estire la rodilla; rodilla en el abdomen → (empuja la rodilla) armbar giratorio. Los pasos de la secuencia del Kiss of the Dragon y del balloon sweep salen de descripciones de vídeo, no de transcripciones.

## Los estilos de juego no tienen una taxonomía oficial

**No existe una clasificación estándar de estilos.** La comunidad usa arquetipos: luchador, guardero, pasador de presión ("tanque"), leg locker, scrambler y técnico ([Elite Sports](https://www.elitesports.com/blogs/news/types-of-bjj-players)). Para los pases, distingue presión, velocidad/agilidad y pase con amenaza de sumisión ([BJJ Fanatics](https://bjjfanatics.com/blogs/news/understanding-the-different-passing-styles)). Evolve asocia el pase ágil (leg drag, backstep) con atletas ligeros como los hermanos Mendes, el de presión con atletas pesados o que empezaron tarde como Bernardo Faria, la guardia abierta con cuerpos altos y delgados como Keenan Cornelius, y la guardia "clinch" con Shinya Aoki ([Evolve](https://evolve-mma.com/blog/guard-passers-vs-guard-players-a-guide-to-picking-your-bjj-style/)). La misma fuente aconseja no encerrarse en un solo carril ([Evolve speed vs pressure](https://evolve-mma.com/blog/speed-passing-vs-pressure-passing-in-bjj/)). La idea de construir un juego sobre **transiciones con planes B**, cebando una reacción para atacar el contraataque, está documentada ([BJJ Fanatics systems](https://bjjfanatics.com/blogs/news/bjj-systems)). También lo está la jerarquía de Danaher (espalda, montada, rodilla, lateral) ([BJJ Fanatics](https://bjjfanatics.com/blogs/news/basics-of-john-danaher-s-back-system)), igual que su tesis de que las llaves de pierna permiten atacar sin pasar la guardia ([BJJEE](https://www.bjjee.com/articles/john-danahers-leg-lock-philosophy-changing-fundamentals-brazilian-jiu-jitsu/)).

Los cinco estilos actuales de la app (guardia, media, presión, scramble, espalda) encajan con estos arquetipos. Las notas sugieren dos que faltan. Uno es la **guardia cerrada clásica**, que hoy queda dentro de "guardia abierta" pero tiene un núcleo propio. El otro es el **leg locker**, cuya base de entrada sería la defensa de piernas, SLX y la llave de tobillo recta. Son **[convención]** la división "moderno frente a old school", la distinción "juego suelto frente a apretado", la relación entre tipo de cuerpo y estilo (no hay estudio académico, solo tendencias) y varias atribuciones de atletas (Roger Gracie, Lucas Leite, Kade Ruotolo, hermanos Miyao). Como la app evita las comparaciones, conviene presentar los estilos como "maneras de jugar" que el alumno elige, sin asociarlos a cuerpos ni a ídolos.

## El gi añade guardias enteras; el no-gi añade lucha y piernas

El gi no cambia solo los agarres: crea **familias completas de técnicas**. La araña, el lazo, la worm, el cuello-manga y las estrangulaciones de solapa (cruzada, arco y flecha, baseball bat, loop, clock, paper cutter, Ezequiel con manga) existen por la tela ([BJJ Fanatics gi vs no-gi](https://bjjfanatics.com/blogs/news/gi-vs-no-gi-jiu-jitsu); [Gymdesk ES](https://gymdesk.com/es/blog/jiu-jitsu-submissions)). El no-gi traslada el juego a los amarres de lucha: underhooks, dos contra uno, body lock y control de muñeca. También gana peso lo que no necesita tela: guillotina, D'Arce, anaconda y llaves de pierna. Los armbars cuestan más de finalizar sin agarres ([Grapplearts gi a no-gi](https://www.grapplearts.com/5-tips-for-switching-from-gi-to-no-gi/)). El ritmo también cambia: el gi tiene más pausas y el no-gi es más transicional, de modo que el pasador que deja de presionar pierde la posición enseguida ([Gymdesk](https://gymdesk.com/blog/no-gi-vs-gi-bjj)). Danaher lo resume así: en el toreando sin gi los agarres "son transitorios" ([Senso](https://sensobjj.com/blogs/graciemag-1/john-danaher-details-his-systematic-approach-to-no-gi-guard-passing)). Hay matices de clasificación. Grapplearts dice que la idea de la araña como "solo gi" es "algo cierta, pero en general equivocada" ([Grapplearts](https://www.grapplearts.com/tag/spider-guard/)), y el lazo tiene variantes sin gi con overhook. Lo más honesto es etiquetarlas como "G preferente" y no como exclusivas. En la biblioteca, el Ezequiel debería figurar como gi con variante no-gi **[convención]**, y la app puede ofrecer **equivalentes**: la cruzada se corresponde con el triángulo de brazo, el clock choke con el crucifijo y el arco y flecha con el mata-león o el short choke.

En vocabulario, los gimnasios hispanohablantes **no traducen** los nombres de las guardias abiertas ni de los pases (DLR, berimbolo, knee cut, toreando, deep half, SLX). Sí traducen las categorías (guardia, media guardia, montada, raspado o barrida, pase, toma de espalda, tortuga, norte-sur) y mezclan portugués (omoplata, mata-leão, faixa) con japonés (kesa gatame, osoto gari) ([Discover Discomfort](https://discoverdiscomfort.com/bjj-mma-words-in-spanish/)). Los usos por país ("barrida" o "raspado", "llave de pie" o "chave de pé") y traducciones como "raspado del mesero" no están verificados. No existe un glosario oficial de una federación hispana.

## La IBJJF 2027 endurece la llave de tobillo y la guardia saltada

**El reglamento vigente es el Rules Book v6.1 (junio de 2024). Los cambios oficiales de 2027 se aplican desde el 1 de enero de 2027** ([IBJJF Rule Changes 2027](https://ibjjf.com/rule-changes-2027)). La tabla de movimientos ilegales celda por celda procede de un tercero, JitsAI, porque el PDF oficial es una imagen ([JitsAI](https://www.jitsai.com/ibjjf-rule-changes-2027/); [PDF IBJJF 2024](https://www.ibjjf.com/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBcE1WIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--e13c15f6e568323ecea8ef21a102b726067a4540/20240101_GolpesProibidos_EN.pdf)). Contra la página oficial solo se verificaron los cambios de 2027.

| Técnica | Legal desde (adulto, IBJJF 2027) | Niños / juveniles |
|---|---|---|
| Guillotina, omoplata, Ezequiel, triángulo de brazo, triángulo tirando de la cabeza | Blanca | Ilegales de 4 a 15 años |
| Estrangulaciones, armbar, kimura, americana, triángulo | Blanca | Las estrangulaciones que comprimen las cervicales son ilegales hasta los 15 |
| **Llave de tobillo recta** | **Azul (nuevo 2027; antes, blanca)** | Ilegal hasta 17 años |
| Girar hacia el pie no atacado en la llave de tobillo | **Azul (nuevo 2027; antes, marrón)** | Ilegal |
| Llave de muñeca; apretar riñones con la guardia cerrada | Azul | Ilegal hasta 17 |
| Single leg con la cabeza por fuera | Azul (JitsAI anota que no se penaliza; no verificado) | Ilegal hasta 17 |
| Kneebar, toe hold, calf slicer, biceps slicer | Marrón | Ilegales |
| Heel hook, torsión de rodilla, knee reaping, toe hold hacia fuera | **Solo marrón y negro en no-gi**; nunca en gi | Ilegales |
| Slam, spinal lock / twister, kani basami, doblar dedos, suplex de cabeza | Ilegales para todos | Ilegales |
| **Saltar a guardia cerrada** | Descalificación para **blanca** y hasta 15 años (2027); incluye triángulos y armbars voladores según JitsAI | Descalificación |

El resto de novedades de 2027 apunta al anti-stalling y a la seguridad: cuenta de 20 segundos en la doble tirada a guardia y en los agarres de solapa con la pierna enrollada; descalificación por intentar lesionar; 2 puntos para quien tenía una sumisión puesta si se interrumpe el combate; y una nueva división Master 8. Los valores de puntos no cambian ([IBJJF 2027](https://ibjjf.com/rule-changes-2027); [Gymdesk ES](https://gymdesk.com/es/blog/ibjjf-rule-changes-2027)). Algunas notas y webs repiten reglas anteriores a 2027 que hay que corregir en la app: "guardia saltada ilegal solo en blanca, legal desde azul" y "llave de tobillo recta legal en todas las cintas adultas" ya no son exactas. Una app de terceros incluso marca kneebar y toe hold como legales desde morada, en contra del resto de fuentes ([bjj-belt-progress](https://bjj-belt-progress.web.app/ibjjf-rules)). El cambio de la llave de tobillo es polémico: hay una petición pública para revertirlo ([Change.org](https://www.change.org/p/allow-white-belts-to-perform-ankle-locks-in-ibjjf-competitions)). El estatus IBJJF de la electric chair, el banana split y el crotch ripper en adultos no se encontró. La tabla solo prohíbe las llaves "abriendo las piernas" de 4 a 12 años.

Los demás reglamentos son más permisivos en piernas. **ADCC** permite toda llave de pierna, el can opener y el twister; prohíbe los neck cranks con ambos hombros atrapados y el full nelson, y penaliza tirar a guardia ([FloGrappling 2024](https://flograppling.com/articles/12784957-adcc-rules-heres-what-to-know-about-how-adcc-worlds-works)). **NAGA** permite el heel hook en no-gi desde Intermediate y en gi sigue básicamente a la IBJJF ([NAGA](https://www.nagafighter.com/what-to-know-about-bjj-competition-rules/)). **AJP** es más estricta: prohíbe el heel hook en todas las cintas y sus llaves de pie solo se abren en azul ([BJJEE](https://www.bjjee.com/articles/ajps-guide-to-avoiding-illegal-submissions-on-each-belt-level/)). **EBI** es solo sumisión, con overtime desde la espalda o spider web y heel hooks legales en adultos ([Digitsu EBI](https://digitsu.com/rulesets/ebi?page=4)). Ojo con el reglamento JJIF Ne-Waza en español: es de otra federación y no equivale a la IBJJF ([JJIF ES](https://jjif.sport/wp-content/uploads/2021/05/Rules_JiuJitsu-2020-Spanish-V.2.2.pdf)).

## Los currículos enseñan "sobrevivir, escapar, guardia, pasar, finalizar"

Los currículos públicos siguen el orden de *Jiu-Jitsu University* de Saulo Ribeiro: **supervivencia (blanca), escapes (azul), guardia (morada), pase (marrón) y sumisiones (negra)**, con el lema "primero sobrevive, después escapa" ([bjjmore](https://bjjmore.com/jiu-jitsu-university-by-saulo-ribeiro/)). Gracie Combatives prepara la azul con 36 técnicas fundamentales en 23 clases orientadas a la defensa personal ([Gracie University](https://www.gracieuniversity.com/Pages/Public/Information?ip=96)). Su Master Cycle añade en azul los contraataques a esas técnicas ([Master Cycle](https://www.gracieuniversity.com/Pages/Public/Information?ip=105)). Gracie Barra separa GB1 (fundamentos, 16 semanas no lineales), GB2 (desde tres grados en blanca) y GB3 (no-gi y gi avanzado) ([GB2](https://graciebarra.com/our-programs/gb2-program)). El 10th Planet organiza su no-gi en torno a la rubber guard, el lockdown y la spider web, sin syllabus público por cinta ([Evolve 10th Planet](https://evolve-mma.com/blog/10th-planet-jiu-jitsu-101-the-4-moves-you-need-to-know/)). La propuesta por nivel que sigue es una **síntesis, no una regla oficial**. Nivel inicial: postura y base, escapes de montada y lateral, guardia cerrada con tijera, hip bump y péndulo, armbar, kimura, americana, triángulo, cruzada y mata-león. Nivel intermedio: media guardia, mariposa, DLR, araña, SLX, encadenamientos, llave de tobillo y muñeca (desde azul en IBJJF). Nivel avanzado: sistemas propios, berimbolo e inversiones, pases de presión, kneebar y toe hold, y heel hooks solo en no-gi y con supervisión. No se encontraron currículos públicos de Alliance, Checkmat ni Roger Gracie Academy. Como la app no usa graduaciones, conviene traducir esto a "fundamental / intermedio / avanzado" y a avisos de legalidad, sin bloquear contenido por cinta.

**Fuentes fiables, por jerarquía.** Para normas, la única fuente primaria es ibjjf.com: la página de cambios 2027, el Rules Book y el PDF de movimientos ilegales ([IBJJF](https://ibjjf.com/rule-changes-2027)). Para currículos sirven Gracie University, Gracie Barra y el libro de Ribeiro. Para biografías, BJJ Heroes. Para técnica, los blogs de instructores identificados (Grapplearts, Evolve, BJJ Fanatics, Digitsu, Atos, Paragon) son útiles, aunque comerciales. BJJ Atlas y las apps de terceros deben tratarse como secundarias. En español, Gymdesk ES es el recurso secundario más útil.

## Modelo de datos sugerido para la app

La estructura actual (`id`, `name`, `position`, `styles`) se puede ampliar sin romper nada. Esta propuesta es del autor. Solo se apoya en el formato que usan JitsuIQ y BJJ Atlas, que organizan su contenido como "entradas, ataques y reacciones del rival".

```ts
export const POSITIONS = ['De pie', 'Guardia cerrada', 'Guardia abierta', 'Media guardia',
  'Pase de guardia', 'Control lateral', 'Norte-sur', 'Rodilla en el abdomen', 'Montada',
  'Espalda', 'Tortuga', 'Piernas', 'Defensa'] as const

export type TechType = 'derribo' | 'entrada' | 'barrido' | 'pase' | 'transicion'
  | 'toma-espalda' | 'control' | 'sumision' | 'escape' | 'defensa'
export type Kit = 'gi' | 'nogi' | 'ambos'
export type Level = 'fundamental' | 'intermedio' | 'avanzado'
export type MinBelt = 'blanca' | 'azul' | 'marron' | 'marron-nogi' | 'nunca'

export interface Technique {
  id: string                 // slug estable; no cambiar al renombrar
  name: string               // nombre usual en el tatami (a menudo en inglés)
  aliases?: string[]         // ES/PT/JP: 'mataleón', 'chave de pé', 'kesa gatame'
  position: Position
  role?: 'arriba' | 'abajo'  // útil en media guardia, tortuga y piernas
  type: TechType
  kit: Kit
  kitNote?: string           // 'variante no-gi con overhook', 'G preferente'
  level: Level
  styles: StyleId[]
  ibjjf?: { minBelt: MinBelt; minAge?: number; since?: '2027' }
  otherRules?: Partial<Record<'adcc' | 'naga' | 'ajp' | 'ebi', 'legal' | 'ilegal' | 'nivel'>>
  safety?: 'normal' | 'supervision'  // heel hook, slicers, saltar a guardia
  sourceUrl?: string
  verified: boolean          // false = [convención], mostrar aviso discreto
}

export type Reaction = 'apoya-mano' | 'postura-arriba' | 'presiona-adelante' | 'tira-atras'
  | 'se-levanta' | 'cruza-pierna' | 'stack' | 'esconde-cuello' | 'empuja-brazos'
  | 'se-gira' | 'whizzer' | 'aplasta' | 'enmarca' | 'mete-rodilla' | 'pela-agarre' | 'otra'

export interface SequenceEdge {
  from: string               // Technique.id
  reaction: Reaction
  reactionText?: string      // 'saca el codo', redactado para el alumno
  to: string                 // Technique.id
  kit?: Kit                  // si la arista solo vale con o sin gi
  sourceUrl?: string
  verified: boolean
}
```

Hay cinco decisiones de diseño que salen de las notas. Primera: **guardar las aristas aparte de las técnicas**, porque una misma técnica tiene varias salidas según la reacción (K guard tiene tres; el front headlock, tres; el toreando, dos) y las cadenas forman ciclos (toreando ↔ knee cut ↔ leg drag, kimura ↔ hip bump) que una lista lineal no puede representar. Segunda: usar **alias** para absorber los choques de nombres (Plan B, Z guard o knee shield, coyote o dogfight, americana o "llave de brazo") y la mezcla de idiomas. Tercera: separar `ibjjf.minBelt` de `level`, porque la legalidad depende del reglamento y la dificultad no; así, la llave de tobillo es fundamental y, aun así, ilegal en blanca desde 2027. En una app sin graduaciones, `minBelt` debería mostrarse como información de competición ("en IBJJF se permite desde azul") y no como un candado. Cuarta: aprovechar el campo `verified` para cumplir la regla de transparencia de este informe, con un aviso discreto en las técnicas y aristas marcadas **[convención]**. Quinta: corregir tres puntos de la biblioteca actual. El tomoe nage debe pasar a `De pie`. La "Llave de tobillo recta" necesita `ibjjf.minBelt: 'azul', since: '2027'`. Y en `Defensa` faltan defensas de llaves de pierna (limpiar la línea de rodilla, botar el pie), las más importantes por seguridad.

## Conclusión

Lo más útil para la app no es añadir más técnicas, sino **añadir las reacciones**. Con unas 35 aristas con fuente y una docena de reacciones tipo, el alumno ya puede ver su juego como un mapa ("si me hace X, voy a Y") en lugar de una colección suelta. Ese mapa además coincide con la forma en que enseñan los instructores de referencia. El mayor riesgo para la credibilidad de la biblioteca es la legalidad desactualizada: buena parte del contenido en internet sigue usando las reglas de 2024 o anteriores. Al fijar 2027 como referencia y marcar la fecha de cada regla, la app queda por delante de muchas fuentes.

También importa qué no se sabe. Gran parte de la "reacción del rival" que se repite en los tatamis (tijera → péndulo, toreando → tortuga → espalda, kneebar ↔ toe hold) no tiene fuente publicada verificable. Es sabiduría de instructor. La app puede incluirla con honestidad si la marca como convención y deja que cada alumno, o su profesor, la confirme en su propio entrenamiento.
