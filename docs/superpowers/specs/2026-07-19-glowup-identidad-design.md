# AMAS gallery — Glow-up de contenido e identidad

**Fecha:** 2026-07-19
**Estado:** diseño aprobado, listo para plan de implementación
**Alcance:** enriquecer el one-pager existente con contenido de identidad y perspectiva de género, más un salto visual dentro del sistema actual (referencia estética María Freire). Sin rediseño, sin multipágina.

---

## 1. Objetivo

El sitio actual implementa fielmente el "dossier (muestra)" de la marca (manifiesto, ejes, sala de obra, indicadores, invitación), pero no muestra la sustancia del proyecto que sí está desarrollada en el documento académico. Este trabajo suma esa sustancia —quiénes son, hacia dónde van y su diferencial— sin perder la fuerza narrativa del recorrido de una sola pieza.

**Fuente de todo el contenido:** `Gestión Cultural/AMAS gallery — Proyecto.pdf` (49 pág., documento del Diploma en Gestión Cultural, Fundación Itaú, jul 2026). Nada se inventa; los textos se derivan de ese documento (resumen ejecutivo, fundamentación, origen, objetivo general).

## 2. Decisiones tomadas (con el usuario)

- **Estructura:** one-pager más rico (no multipágina, no híbrido).
- **Contenido nuevo:** (a) identidad y relato — Quiénes somos + Misión/Visión/Valores; (b) Perspectiva de género interseccional como sección propia. **No** se incorpora en esta iteración: programa ampliado, públicos ni modelo detallado.
- **Citas de autores:** **sin citas visibles en el sitio.** El marco conceptual con autores (Inthamoussu, Puig, Roselló) se documenta aparte, en un doc interno del repo, para cumplir la consigna del curso (ver §6).
- **Visual:** enriquecer el sistema actual (María Freire), no rediseñar.
- **Equipo:** tratamiento colectivo, sin roles ni bios individuales (el documento no los asigna). Se mantienen los nombres de pila de las tres gestoras (privacidad ya aplicada).

## 3. Flujo del one-pager (nuevo orden y ritmo de fondos)

El ritmo de "salas" se cuida para evitar flips rápidos claro/oscuro (preocupación previa del usuario). Se introduce **una cuarta variante de sala: `--violeta` (perspectiva de género)**, usando el color que el propio sistema define como *"equidad de género, mujeres y disidencias"*.

| # | Sala | id | Fondo | Estado |
|---|------|-----|-------|--------|
| 1 | Portada | `#portada` | noche | actual |
| 2 | Manifiesto | `#manifiesto` | noche | actual |
| 3 | **Quiénes somos** | `#nosotros` | crema | **nueva** |
| 4 | **Misión · Visión · Valores** | `#proposito` | crema | **nueva** |
| 5 | Concepto "Qué es AMAS" + indicadores | `#concepto` | crema | actual (ajuste menor) |
| 6 | Ejes (exhibición · formación · comunidad) | `#ejes` | noche | actual |
| 7 | **Perspectiva de género interseccional** | `#genero` | **violeta** | **nueva** |
| 8 | Programa "Sala de obra" | `#programa` | noche | actual |
| 9 | El espacio / modelo | `#espacio` | noche | actual |
| 10 | Equipo | `#equipo` | noche | actual |
| 11 | Contacto | `#contacto` | ladrillo | actual |

Notas de ritmo:
- 3-4-5 forman una **sala de lectura crema sostenida** (calma, no carnaval): identidad → propósito → concepto.
- La sala **violeta** (7) rompe hacia la segunda mitad y le da cuarto propio al diferencial.
- El cierre noche→noche→noche→ladrillo (8-9-10-11) se mantiene como se resolvió antes (oscuro sostenido que desemboca en la invitación).
- Separadores de bandas entre cambios de tipo de sala, siguiendo el patrón existente; sus colores dialogan con la sala siguiente.

## 4. Contenido de las salas nuevas (copy final, derivado de las fuentes)

Voz: español rioplatense (voseo), la misma del sitio. Los títulos usan la clase `.titulo`; el cuerpo `.lead`/`.parrafo`.

### 4.1 Sala 3 — Quiénes somos (`#nosotros`, crema)
- **Kicker:** "El origen"
- **Título:** "Nacimos en un aula para abrir una sala."
- **Cuerpo:** "AMAS gallery nace durante el Diploma en Gestión Cultural de Fundación Itaú, de la inquietud de crear un espacio integral —exhibición, formación, mediación y circulación del arte— que supere el modelo de la galería tradicional."
- **El nombre (micro-bloque):** "AMAS es **amás** —amar, en voseo—: el compromiso con el arte, el cuidado y un espacio seguro en comunidad. *Gallery* habla de su vocación internacional en un destino como Punta del Este, sin perder raíz local."
- **Ajuste en `#concepto`:** hoy Concepto repite "AMAS es amás —amar…". Se **quita** esa línea de Concepto para no duplicar; queda como hogar único del nombre en Quiénes somos.

### 4.2 Sala 4 — Misión · Visión · Valores (`#proposito`, crema)
- **Kicker:** "Hacia dónde vamos"
- **Título:** "Misión, visión y valores"
- **Misión** (de Objetivo general, p29): "Promover la exhibición, circulación y comercialización de obra, la formación de públicos y el acceso al arte contemporáneo en Punta del Este, desde una perspectiva de género interseccional y con un modelo de gestión sostenible."
- **Visión** (de Resumen ejecutivo, p4): "Ser un espacio de referencia en la promoción, circulación y democratización del arte contemporáneo en Uruguay: una escena más diversa, equitativa e inclusiva."
- **Valores** (de Fundamentación/Resumen), 6 ítems con etiqueta + una línea:
  - **Interseccionalidad** — la perspectiva de género como eje transversal de toda la gestión.
  - **Hospitalidad** — un espacio seguro y accesible que reduce las barreras simbólicas de la galería.
  - **Cuidado** — se ama lo que se cuida; cuidamos la sala como una casa.
  - **Sostenibilidad** — un modelo diversificado que no compromete el propósito cultural.
  - **Comunidad** — de audiencias a comunidades: el arte se conversa.
  - **Diversidad de voces** — sin reducirla a representación simbólica.
- **Layout:** misión y visión como dos bloques editoriales; valores como grilla de 6 (o 3×2) con línea de color de acento por ítem (reusa el patrón `.indicador__linea` / chips de paleta).

### 4.3 Sala 7 — Perspectiva de género interseccional (`#genero`, violeta)
- **Kicker:** "Nuestra mirada" (color periwinkle/crema sobre violeta)
- **Título:** "Una perspectiva de género interseccional."
- **Lead:** "Es el eje que atraviesa toda la gestión de AMAS. No restringe la participación: revisa las prácticas para que todas las personas puedan acceder, participar y desarrollar su trabajo en igualdad, favoreciendo la presencia de mujeres, disidencias e identidades que enfrentan barreras de acceso al arte."
- **Cierre:** "La diversidad no como criterio de programación, sino como principio que orienta la gestión cotidiana."
- **Cuatro focos** (dónde se aplica), como lista con ícono/línea: **Selección** · **Programación** · **Mediación** · **Comunidad**.

## 5. Sistema visual — enriquecimiento (dentro del ADN)

Todo se agrega como capa, sin romper lo existente:

1. **Nueva sala violeta:** token `--violeta-noche` (violeta profundo, oscuro) como fondo de `#genero`. Debe cumplir **contraste AA** con crema/periwinkle (verificar ≥4.5:1 texto normal; se define e implementa con medición real). Kicker/acentos en `--periwinkle` o `--violeta` aclarado AA.
2. **Grano/textura sutil** sobre las salas noche (overlay CSS de muy baja opacidad, sin imágenes externas; respeta CSP/estático). Opcional y desactivable.
3. **Composiciones de bandas propias** por sala nueva (mismo componente `.bandas`/separadores), con paletas que dialoguen: crema-cálidas para 3-4; violeta/índigo para el ingreso a `#genero`.
4. **Reveals y jerarquía editorial** afinados para las salas nuevas, reutilizando `[data-reveal]` y el sistema tipográfico existente.
5. **Navegación:** el nav es señalética, no índice completo. Con 11 salas no entran todas. **Nav definitivo (7 ítems + CTA):** `Nosotros` (→#nosotros) · `Propósito` (→#proposito) · `Ejes` (→#ejes) · `Género` (→#genero) · `Programa` (→#programa) · `Equipo` (→#equipo) · **Contacto** (CTA). Se **quitan** del nav (sin quitar las secciones): Manifiesto, Concepto y El espacio. El scrollspy observa todas las secciones con enlace; las salas sin enlace en el nav (manifiesto, concepto, espacio) simplemente no resaltan nada (mismo comportamiento que hoy tiene la portada). El pie mantiene el índice más completo. Menú móvil ya soporta scroll.

**Restricciones a preservar (no regresiones):**
- Contraste AA en todas las combinaciones nuevas (mismo estándar que el resto).
- Mejora progresiva (sin JS se ve todo), `prefers-reduced-motion`, foco visible.
- Sitio 100% estático, sin recursos externos nuevos (fuentes ya cargadas; nada de imágenes remotas).
- Ritmo de fondos sin flips bruscos.

## 6. Marco conceptual (documento interno, NO en el sitio)

Para cumplir la consigna del CLAUDE.md (citar autores) sin volver académico el sitio, se crea un doc interno del repo (p. ej. `docs/marco-conceptual.md`, no enlazado desde el sitio, fuera del recorrido público) que documenta cómo el proyecto dialoga con:
- **Martin Inthamoussu**, *De audiencias a comunidades* (2025) — el giro de audiencia a comunidad (valor "Comunidad").
- **Toni Puig** — la marca cultural orientada a la ciudadanía / destinatarios (identidad y misión).
- **David Roselló** — el proyecto cultural como proceso (idea → esbozo → anteproyecto → proyecto a ejecutar).

Este doc es material de curso, no contenido público.

## 7. Criterios de aceptación

- [ ] Las 3 salas nuevas existen con el copy de §4, en el orden y fondos de §3.
- [ ] `#concepto` ya no duplica la explicación del nombre.
- [ ] La sala `#genero` usa fondo violeta con contraste AA verificado por medición real.
- [ ] Nav y scrollspy incluyen los anclajes nuevos sin superar ~8 ítems visibles.
- [ ] Ritmo de fondos sin flips bruscos; separadores dialogan con la sala siguiente.
- [ ] Sin regresiones: AA, reduced-motion, foco, mejora progresiva, estático sin recursos externos.
- [ ] Verificación visual con Chrome headless en desktop (1280) y layout móvil, incluida la medición del pliegue del hero (sin romper lo ya arreglado).
- [ ] `docs/marco-conceptual.md` creado (interno).
- [ ] Balance de llaves CSS y `node --check main.js` OK.

## 8. Fuera de alcance (YAGNI, esta iteración)

Programa ampliado (talleres, laboratorios, residencias…), públicos segmentados, modelo/sostenibilidad detallado, buyer personas, multipágina, rediseño visual, self-host de fuentes (recomendación separada ya dada).
