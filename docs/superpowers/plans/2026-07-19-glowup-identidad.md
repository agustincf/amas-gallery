# Glow-up de contenido e identidad — Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Sumar al one-pager de AMAS tres salas nuevas (Quiénes somos, Misión·Visión·Valores, Perspectiva de género con fondo violeta) con contenido derivado del documento del proyecto, enriqueciendo el sistema visual actual, sin regresiones.

**Architecture:** Sitio estático HTML/CSS/JS. Se agregan secciones siguiendo los patrones existentes (`.seccion`, `.container`, `.kicker`, `.titulo`, `.lead`, `[data-reveal]`, separadores de bandas). Se introduce una cuarta variante de sala `.seccion--violeta`. El scrollspy en `main.js` ya lee dinámicamente `.nav__menu a[href^="#"]`, así que los anclajes nuevos funcionan sin tocar JS.

**Tech Stack:** HTML5, CSS custom properties, JS vanilla. Verificación: Chrome headless (`--headless=new`), Python (PyMuPDF ya instalado; scripts de medición de contraste/pliegue), `node --check`.

**Spec de referencia:** `docs/superpowers/specs/2026-07-19-glowup-identidad-design.md`

## Global Constraints

- Español rioplatense (voseo). Nada de contenido inventado: todo deriva de `Gestión Cultural/AMAS gallery — Proyecto.pdf`.
- Contraste WCAG AA en toda combinación nueva: ≥4.5:1 texto normal, ≥3:1 texto grande. Verificar por medición, no a ojo.
- Sitio 100% estático, sin recursos externos nuevos (sin imágenes remotas, sin fuentes nuevas; CSP-safe).
- Preservar: mejora progresiva (sin JS se ve todo), `prefers-reduced-motion`, foco visible, y el arreglo del pliegue del hero.
- Ritmo de fondos sin flips bruscos; separadores dialogan con la sala siguiente.
- Sin citas visibles en el sitio. El marco conceptual (Inthamoussu, Puig, Roselló) va en `docs/marco-conceptual.md` (interno).
- Nav de 7 ítems + CTA (ver Task 5). Equipo colectivo, sin roles.
- Commits frecuentes, uno por task.

**Recetas de verificación (reutilizables):**
- Balance de llaves CSS: `python3 -c "s=open('styles.css',encoding='utf-8').read();print(s.count('{'),s.count('}'))"` → deben coincidir.
- JS: `node --check main.js`.
- Contraste: script Python con fórmula WCAG (relative luminance) — ver Task 1.
- Render apilado (fuerza reveal + neutraliza hero): copia temp con `<style>[data-reveal],.banda{opacity:1!important;transform:none!important}.hero{min-height:auto!important}</style>` antes de `</head>`; screenshot con `--headless=new`; borrar la copia.
- Aislar una sección: agregar `#otras{display:none!important}` a la copia temp.
- Scratchpad para temporales: `/private/tmp/claude-501/-Users-agustincanosa-Documents-Gesti-n-Cultural/c82ecd14-2fc9-4d93-b702-dda2abf55644/scratchpad`.

---

### Task 1: Sistema de "sala violeta" (tokens + variante de sección)

**Files:**
- Modify: `styles.css` (bloque `:root` de tokens; nueva sección de reglas `.seccion--violeta` junto a `.seccion--ladrillo` ~línea 194)

**Interfaces:**
- Produces: token `--violeta-noche` (fondo), clase `.seccion--violeta` con colores de texto/kicker/acentos AA sobre violeta. La usa Task 4.

- [ ] **Step 1: Elegir y verificar el fondo violeta (medición de contraste)**

Correr el script (ajustar el hex hasta pasar AA con crema y periwinkle):

```python
python3 - <<'PY'
def lin(c):
    c/=255
    return c/12.92 if c<=0.03928 else ((c+0.055)/1.055)**2.4
def L(h):
    h=h.lstrip('#'); return 0.2126*lin(int(h[0:2],16))+0.7152*lin(int(h[2:4],16))+0.0722*lin(int(h[4:6],16))
def ratio(a,b):
    la,lb=L(a),L(b); hi,lo=max(la,lb),min(la,lb); return (hi+0.05)/(lo+0.05)
bg='#241C34'  # violeta-noche candidato
for fg,name in [('#F2F1EB','crema'),('#B4C5E3','periwinkle'),('#DCAA2E','ambar'),('#C9B8E0','violeta-claro')]:
    print(f'{ratio(fg,bg):.2f}:1  {name} sobre violeta-noche {bg}')
PY
```

Expected: crema ≥ 4.5, periwinkle ≥ 4.5. Si no pasa, oscurecer `bg` (ej. `#20182F`, `#1E162C`) y repetir. Fijar el valor final como `--violeta-noche`.

- [ ] **Step 2: Agregar el token `--violeta-noche` en `:root`**

En `styles.css`, junto a los tonos de estado (después de `--ambar-claro: #E7BB4D;`):

```css
  --violeta-noche:  #241C34;   /* fondo sala perspectiva de género (usar el valor validado en Step 1) */
```

- [ ] **Step 3: Agregar la variante `.seccion--violeta`**

En `styles.css`, inmediatamente después del bloque `.seccion--ladrillo ...` (~línea 202):

```css
/* La sala violeta: la perspectiva de género (equidad · mujeres y disidencias). */
.seccion--violeta { background: var(--violeta-noche); }
.seccion--violeta .kicker  { color: var(--periwinkle); }
.seccion--violeta .titulo  { color: var(--crema); }
.seccion--violeta .lead,
.seccion--violeta .parrafo { color: var(--crema-soft); }
.seccion--violeta .lead em,
.seccion--violeta .titulo em,
.seccion--violeta .parrafo strong { color: var(--ambar); font-style: normal; }
/* anillo de foco crema por prolijidad sobre violeta */
.seccion--violeta a:focus-visible,
.seccion--violeta .btn:focus-visible { outline-color: var(--crema); }
```

- [ ] **Step 4: Verificar balance de llaves**

Run: `python3 -c "s=open('styles.css',encoding='utf-8').read();print(s.count('{'),s.count('}'))"`
Expected: los dos números coinciden.

- [ ] **Step 5: Commit**

```bash
git add styles.css
git commit -m "feat(css): sala violeta para la perspectiva de género (token + variante)"
```

---

### Task 2: Sala "Quiénes somos" (#nosotros)

**Files:**
- Modify: `index.html` (insertar sección + separador antes de `#concepto` ~línea 197; quitar la línea del nombre en `#concepto`)
- Modify: `styles.css` (regla de contraste para `.parrafo em` sobre crema)

**Interfaces:**
- Consumes: patrones `.seccion--crema`, `.kicker--violeta`, `.titulo`, `.lead`, `.parrafo`, `.separador`.
- Produces: sección `id="nosotros"` (para nav/scrollspy en Task 5).

- [ ] **Step 1: Arreglar contraste de `.parrafo em` sobre crema**

`.parrafo em` sobre crema quedaría ámbar (falla AA). En `styles.css`, extender el override crema. Reemplazar:

```css
.seccion--crema .lead em,
.seccion--crema .titulo em,
.seccion--crema .parrafo strong { color: var(--ladrillo); }
```

por:

```css
.seccion--crema .lead em,
.seccion--crema .titulo em,
.seccion--crema .parrafo em,
.seccion--crema .parrafo strong { color: var(--ladrillo); }
```

- [ ] **Step 2: Insertar la sala #nosotros + separador (dialoga cálido → crema)**

En `index.html`, ANTES del separador que precede a `#concepto` (localizar `<!-- ============ 3. CONCEPTO`). Insertar:

```html
    <div class="separador" role="presentation">
      <div class="bandas bandas--fina" aria-hidden="true" data-reveal="bandas">
        <i class="banda" style="--w:1.2;--c:var(--ambar)"></i>
        <i class="banda" style="--w:0.8;--c:var(--terracota)"></i>
        <i class="banda" style="--w:1.5;--c:var(--ambar)"></i>
        <i class="banda" style="--w:1;--c:var(--violeta)"></i>
        <i class="banda" style="--w:0.7;--c:var(--terracota)"></i>
        <i class="banda" style="--w:1.4;--c:var(--ambar)"></i>
        <i class="banda" style="--w:1;--c:var(--terracota)"></i>
      </div>
    </div>

    <!-- ============ 3. QUIÉNES SOMOS — sala crema (el origen) ============ -->
    <section class="seccion seccion--crema nosotros" id="nosotros" aria-labelledby="nosotros-title">
      <div class="container">
        <p class="kicker kicker--violeta" data-reveal>El origen</p>
        <h2 class="titulo" id="nosotros-title" data-reveal>
          Nacimos en un aula<br class="solo-desktop" /> para abrir una sala.
        </h2>
        <p class="lead" data-reveal>
          AMAS gallery nace durante el Diploma en Gestión Cultural de Fundación Itaú,
          de la inquietud de crear un espacio integral —exhibición, formación, mediación
          y circulación del arte— que supere el modelo de la galería tradicional.
        </p>
        <p class="parrafo" data-reveal>
          AMAS es <strong>amás</strong> —amar, en voseo—: el compromiso con el arte, el
          cuidado y un espacio seguro en comunidad. <em>Gallery</em> habla de su vocación
          internacional en un destino como Punta del Este, sin perder raíz local.
        </p>
      </div>
    </section>
```

- [ ] **Step 3: Quitar la explicación del nombre duplicada en #concepto**

En `index.html`, en `#concepto`, eliminar el párrafo (para no duplicar con #nosotros):

```html
          <p class="parrafo" data-reveal>
            AMAS es <strong>amás</strong> —amar, en voseo— y también refugio: se ama lo que se
            cuida.
          </p>
```

(El resto de #concepto —kicker, título, lead, indicadores— queda igual.)

- [ ] **Step 4: Verificar render aislado de #nosotros**

Generar copia temp apilada aislando la sección, screenshot con `--headless=new --window-size=1000,700`, leer la imagen. Verificar: título, cuerpo, "amás" en ladrillo legible, sin la línea duplicada en concepto.

- [ ] **Step 5: Verificar balance de llaves**

Run: `python3 -c "s=open('styles.css',encoding='utf-8').read();print(s.count('{'),s.count('}'))"`
Expected: coinciden.

- [ ] **Step 6: Commit**

```bash
git add index.html styles.css
git commit -m "feat: sala Quiénes somos (#nosotros) + arreglo contraste .parrafo em en crema"
```

---

### Task 3: Sala "Misión · Visión · Valores" (#proposito)

**Files:**
- Modify: `index.html` (separador + sección después de `#nosotros`)
- Modify: `styles.css` (layout de la sala: bloques misión/visión + grilla de valores)

**Interfaces:**
- Consumes: `.seccion--crema`, tipografía, `.indicador__linea` (patrón de línea de color).
- Produces: `id="proposito"`; clases `.proposito`, `.mvv`, `.valores`, `.valor`.

- [ ] **Step 1: Insertar la sala #proposito + separador**

En `index.html`, después de `</section>` de `#nosotros`:

```html
    <div class="separador" role="presentation">
      <div class="bandas bandas--fina" aria-hidden="true" data-reveal="bandas">
        <i class="banda" style="--w:1.3;--c:var(--terracota)"></i>
        <i class="banda" style="--w:0.9;--c:var(--ambar)"></i>
        <i class="banda" style="--w:1.5;--c:var(--terracota)"></i>
        <i class="banda" style="--w:1;--c:var(--oliva)"></i>
        <i class="banda" style="--w:0.8;--c:var(--ambar)"></i>
        <i class="banda" style="--w:1.4;--c:var(--terracota)"></i>
        <i class="banda" style="--w:1;--c:var(--ambar)"></i>
      </div>
    </div>

    <!-- ============ 4. PROPÓSITO — misión · visión · valores (sala crema) ============ -->
    <section class="seccion seccion--crema proposito" id="proposito" aria-labelledby="proposito-title">
      <div class="container">
        <p class="kicker kicker--terracota" data-reveal>Hacia dónde vamos</p>
        <h2 class="titulo" id="proposito-title" data-reveal>Misión, visión y valores</h2>

        <div class="mvv">
          <div class="mvv__bloque" data-reveal>
            <h3 class="mvv__rotulo">Misión</h3>
            <p class="mvv__texto">
              Promover la exhibición, circulación y comercialización de obra, la formación
              de públicos y el acceso al arte contemporáneo en Punta del Este, desde una
              perspectiva de género interseccional y con un modelo de gestión sostenible.
            </p>
          </div>
          <div class="mvv__bloque" data-reveal>
            <h3 class="mvv__rotulo">Visión</h3>
            <p class="mvv__texto">
              Ser un espacio de referencia en la promoción, circulación y democratización
              del arte contemporáneo en Uruguay: una escena más diversa, equitativa e inclusiva.
            </p>
          </div>
        </div>

        <ul class="valores" aria-label="Valores del proyecto">
          <li class="valor" data-reveal>
            <span class="valor__linea" style="--c:var(--violeta)"></span>
            <h3 class="valor__titulo">Interseccionalidad</h3>
            <p class="valor__texto">La perspectiva de género como eje transversal de toda la gestión.</p>
          </li>
          <li class="valor" data-reveal>
            <span class="valor__linea" style="--c:var(--terracota)"></span>
            <h3 class="valor__titulo">Hospitalidad</h3>
            <p class="valor__texto">Un espacio seguro y accesible que reduce las barreras simbólicas de la galería.</p>
          </li>
          <li class="valor" data-reveal>
            <span class="valor__linea" style="--c:var(--ladrillo)"></span>
            <h3 class="valor__titulo">Cuidado</h3>
            <p class="valor__texto">Se ama lo que se cuida: cuidamos la sala como una casa.</p>
          </li>
          <li class="valor" data-reveal>
            <span class="valor__linea" style="--c:var(--oliva)"></span>
            <h3 class="valor__titulo">Sostenibilidad</h3>
            <p class="valor__texto">Un modelo diversificado que no compromete el propósito cultural.</p>
          </li>
          <li class="valor" data-reveal>
            <span class="valor__linea" style="--c:var(--ambar)"></span>
            <h3 class="valor__titulo">Comunidad</h3>
            <p class="valor__texto">De audiencias a comunidades: el arte se conversa.</p>
          </li>
          <li class="valor" data-reveal>
            <span class="valor__linea" style="--c:var(--indigo)"></span>
            <h3 class="valor__titulo">Diversidad de voces</h3>
            <p class="valor__texto">Sin reducirla a una lógica de representación simbólica.</p>
          </li>
        </ul>
      </div>
    </section>
```

- [ ] **Step 2: Agregar CSS de la sala #proposito**

En `styles.css`, después del bloque de EQUIPO o CONCEPTO (zona de secciones). Agregar:

```css
/* ===================== PROPÓSITO (misión · visión · valores) ===================== */
.mvv {
  display: grid;
  gap: clamp(1.6rem, 4vw, 2.6rem);
  grid-template-columns: 1fr;
  margin-top: clamp(2rem, 4vw, 3rem);
}
.mvv__rotulo {
  font-family: var(--sans);
  font-weight: 700;
  font-size: 0.72rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--ladrillo);
  margin-bottom: 0.6rem;
}
.mvv__texto { color: var(--humo); font-size: 1.05rem; line-height: 1.55; max-width: 52ch; }

.valores {
  display: grid;
  gap: clamp(1.4rem, 3vw, 2rem);
  grid-template-columns: 1fr;
  margin-top: clamp(2.4rem, 5vw, 3.4rem);
}
.valor { padding-top: 1rem; }
.valor__linea {
  display: block;
  width: 52px; height: 6px;
  background: var(--c);
  border-radius: 3px;
  margin-bottom: 0.9rem;
}
.valor__titulo {
  font-family: var(--sans);
  font-weight: 700;
  font-size: 1.12rem;
  color: var(--noche);
  margin-bottom: 0.35rem;
}
.valor__texto { color: var(--humo); font-size: 0.96rem; line-height: 1.45; }
```

- [ ] **Step 3: Agregar responsive de #proposito**

En `styles.css`, dentro del bloque `@media (min-width: 680px)` agregar:

```css
  .mvv { grid-template-columns: repeat(2, 1fr); }
  .valores { grid-template-columns: repeat(3, 1fr); }
```

- [ ] **Step 4: Verificar render aislado (desktop y móvil)**

Copia temp aislando `#proposito`; screenshots `--window-size=1000,900` y `--window-size=500,1200`. Verificar: misión/visión a 2 columnas en desktop, valores a 3 columnas; texto humo legible; líneas de color visibles.

- [ ] **Step 5: Verificar balance de llaves + commit**

```bash
python3 -c "s=open('styles.css',encoding='utf-8').read();print(s.count('{'),s.count('}'))"
git add index.html styles.css
git commit -m "feat: sala Misión · Visión · Valores (#proposito)"
```

---

### Task 4: Sala "Perspectiva de género" (#genero, violeta)

**Files:**
- Modify: `index.html` (separador + sección después de `#ejes`)
- Modify: `styles.css` (layout de focos)

**Interfaces:**
- Consumes: `.seccion--violeta` (Task 1), tipografía.
- Produces: `id="genero"`; clases `.genero`, `.focos`, `.foco`.

- [ ] **Step 1: Insertar #genero + separadores (índigo/violeta hacia la sala violeta)**

En `index.html`, DESPUÉS del `</section>` de `#ejes` y ANTES del separador que precede a `#programa`. Insertar separador frío (dialoga con violeta) + sección + (el separador existente hacia #programa se conserva):

```html
    <div class="separador" role="presentation">
      <div class="bandas bandas--fina" aria-hidden="true" data-reveal="bandas">
        <i class="banda" style="--w:1.2;--c:var(--indigo)"></i>
        <i class="banda" style="--w:0.8;--c:var(--violeta)"></i>
        <i class="banda" style="--w:1.5;--c:var(--indigo)"></i>
        <i class="banda" style="--w:1;--c:var(--periwinkle)"></i>
        <i class="banda" style="--w:0.7;--c:var(--violeta)"></i>
        <i class="banda" style="--w:1.4;--c:var(--indigo)"></i>
        <i class="banda" style="--w:0.9;--c:var(--violeta)"></i>
      </div>
    </div>

    <!-- ============ 7. PERSPECTIVA DE GÉNERO — sala violeta (el diferencial) ============ -->
    <section class="seccion seccion--violeta genero" id="genero" aria-labelledby="genero-title">
      <div class="container">
        <p class="kicker" data-reveal>Nuestra mirada</p>
        <h2 class="titulo" id="genero-title" data-reveal>Una perspectiva de género interseccional.</h2>
        <p class="lead" data-reveal>
          Es el eje que atraviesa toda la gestión de AMAS. No restringe la participación:
          revisa las prácticas para que <em>todas las personas</em> puedan acceder, participar
          y desarrollar su trabajo en igualdad, favoreciendo la presencia de mujeres,
          disidencias e identidades que enfrentan barreras de acceso al arte.
        </p>
        <p class="parrafo" data-reveal>
          La diversidad no como criterio de programación, sino como <strong>principio que
          orienta la gestión cotidiana</strong>.
        </p>

        <ul class="focos" aria-label="Dónde se aplica la perspectiva de género">
          <li class="foco" data-reveal><span class="foco__num">01</span><h3 class="foco__titulo">Selección</h3></li>
          <li class="foco" data-reveal><span class="foco__num">02</span><h3 class="foco__titulo">Programación</h3></li>
          <li class="foco" data-reveal><span class="foco__num">03</span><h3 class="foco__titulo">Mediación</h3></li>
          <li class="foco" data-reveal><span class="foco__num">04</span><h3 class="foco__titulo">Comunidad</h3></li>
        </ul>
      </div>
    </section>
```

- [ ] **Step 2: CSS de los focos**

En `styles.css`:

```css
/* ===================== PERSPECTIVA DE GÉNERO ===================== */
.genero .lead { max-width: 62ch; }
.focos {
  display: grid;
  gap: 1.2rem;
  grid-template-columns: repeat(2, 1fr);
  margin-top: clamp(2.4rem, 5vw, 3.4rem);
}
.foco {
  border-top: 2px solid rgba(242, 241, 235, 0.22);
  padding-top: 0.9rem;
}
.foco__num {
  font-family: var(--sans);
  font-weight: 700;
  font-size: 0.72rem;
  letter-spacing: 0.16em;
  color: var(--periwinkle);
}
.foco__titulo {
  font-family: var(--sans);
  font-weight: 700;
  font-size: 1.1rem;
  color: var(--crema);
  margin-top: 0.3rem;
}
```

- [ ] **Step 3: Responsive de focos (4 en línea en desktop)**

Dentro de `@media (min-width: 680px)`:

```css
  .focos { grid-template-columns: repeat(4, 1fr); }
```

- [ ] **Step 4: Verificar contraste real de la sala violeta**

Copia temp aislando `#genero`; screenshot `--window-size=1000,800`; leer imagen. Correr además el script de contraste (Task 1 Step 1) confirmando crema/periwinkle/ámbar sobre `--violeta-noche` ≥ umbral. Verificar visualmente legibilidad.

- [ ] **Step 5: Balance de llaves + commit**

```bash
python3 -c "s=open('styles.css',encoding='utf-8').read();print(s.count('{'),s.count('}'))"
git add index.html styles.css
git commit -m "feat: sala Perspectiva de género interseccional (#genero, violeta)"
```

---

### Task 5: Navegación (nav + pie) y scrollspy

**Files:**
- Modify: `index.html` (`.nav__menu` ~línea 102; `.pie__nav` ~línea 547)

**Interfaces:**
- Consumes: secciones `#nosotros`, `#proposito`, `#genero` (Tasks 2-4). El scrollspy en `main.js` ya observa `.nav__menu a[href^="#"]` — no requiere cambios.

- [ ] **Step 1: Reemplazar los enlaces del `.nav__menu` (7 ítems + CTA)**

En `index.html`, reemplazar el contenido de `<nav class="nav__menu" ...>`:

```html
        <a href="#nosotros">Nosotros</a>
        <a href="#proposito">Propósito</a>
        <a href="#ejes">Ejes</a>
        <a href="#genero">Género</a>
        <a href="#programa">Programa</a>
        <a href="#equipo">Equipo</a>
        <a class="nav__cta" href="#contacto">Contacto</a>
```

- [ ] **Step 2: Actualizar el `.pie__nav` (índice más completo)**

En `index.html`, reemplazar los enlaces de `<nav class="pie__nav" ...>`:

```html
        <a href="#nosotros">Nosotros</a>
        <a href="#proposito">Propósito</a>
        <a href="#concepto">Concepto</a>
        <a href="#ejes">Ejes</a>
        <a href="#genero">Género</a>
        <a href="#programa">Programa</a>
        <a href="#espacio">El espacio</a>
        <a href="#equipo">Equipo</a>
        <a href="#contacto">Contacto</a>
```

- [ ] **Step 3: Verificar JS intacto**

Run: `node --check main.js`
Expected: sin error. (El scrollspy toma los anclajes dinámicamente; no se toca.)

- [ ] **Step 4: Verificar nav desktop y menú móvil**

Screenshot hero desktop `--window-size=1440,900` (nav de 7 ítems entra sin romper). Screenshot layout móvil `--window-size=500,900` (hamburguesa OK). Verificar que "Género" y "Propósito" aparecen.

- [ ] **Step 5: Commit**

```bash
git add index.html
git commit -m "feat: nav de 7 ítems con las salas nuevas + pie ampliado"
```

---

### Task 6: Enriquecimiento visual (grano sutil sobre la noche)

**Files:**
- Modify: `styles.css` (overlay de grano CSS puro sobre `body`/salas noche; respeta reduced-motion y CSP)

**Interfaces:**
- Consumes: nada. Capa puramente visual, desactivable.

- [ ] **Step 1: Agregar grano/textura sutil sobre el fondo noche**

En `styles.css`, agregar (usa un data-URI SVG de ruido inline, sin recurso externo; muy baja opacidad):

```css
/* Grano sutil sobre la penumbra: da profundidad sin imágenes externas. */
body::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  opacity: 0.035;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)'/%3E%3C/svg%3E");
}
/* el contenido queda por encima del grano (NO tocar .nav: ya es z-index:100) */
main, .pie { position: relative; z-index: 1; }
```

- [ ] **Step 2: Verificar que el grano no daña legibilidad ni salas claras**

Screenshot full apilado desktop `--window-size=1280,6800`. Verificar: textura apenas perceptible sobre noche, salas crema sin degradar, texto nítido. Si se ve sucio en crema, agregar `.seccion--crema { position: relative; z-index: 1; }` o limitar el grano a fondos noche (envolver con `:root` sin afectar crema).

- [ ] **Step 3: Confirmar reduced-motion y foco intactos**

El grano es estático (sin animación), no afecta reduced-motion. Verificar que `z-index` no rompe el nav fijo ni el overlay del menú (screenshot menú móvil).

- [ ] **Step 4: Balance de llaves + commit**

```bash
python3 -c "s=open('styles.css',encoding='utf-8').read();print(s.count('{'),s.count('}'))"
git add styles.css
git commit -m "feat(css): grano sutil sobre la penumbra (profundidad, sin assets externos)"
```

---

### Task 7: Marco conceptual interno + verificación integral

**Files:**
- Create: `docs/marco-conceptual.md`
- (verificación sobre `index.html`, `styles.css`, `main.js`)

- [ ] **Step 1: Crear `docs/marco-conceptual.md`**

```markdown
# AMAS gallery — Marco conceptual (documento interno)

> No forma parte del sitio público. Material de curso: cómo el proyecto dialoga
> con la bibliografía del Diploma en Gestión Cultural.

- **Martin Inthamoussu, _De audiencias a comunidades_ (2025).** Fundamenta el valor
  "Comunidad": el giro de una gestión centrada en atraer/retener audiencias hacia la
  construcción activa de comunidad. Se refleja en la sala Perspectiva de género y en
  el eje Comunidad ("el arte se conversa").
- **Toni Puig — la marca cultural orientada a la ciudadanía.** Sustenta la identidad y
  la misión: el nombre y la propuesta de valor orientados a sus destinatarios, no a la
  institución. (Señalado en la devolución del tutor.)
- **David Roselló — el proyecto cultural como proceso** (idea → esbozo → anteproyecto →
  proyecto a ejecutar). Encuadra el estado del sitio y los placeholders "por confirmar"
  como etapa, no como carencia.

Fuente del contenido del sitio: `Gestión Cultural/AMAS gallery — Proyecto.pdf`.
```

- [ ] **Step 2: Verificación integral — render full desktop + móvil**

Copia temp apilada. Screenshots `--window-size=1280,7200` (desktop) y `--window-size=500,11000` (móvil). Leer ambas. Verificar: las 11 salas en orden, ritmo de fondos sin flips bruscos, sala violeta con su identidad, sin duplicación del nombre.

- [ ] **Step 3: Verificar que el pliegue del hero sigue OK**

Screenshots `--window-size=1366,768` y `--window-size=1280,720` con el diagnóstico de `getBoundingClientRect().bottom` de `.hero__acciones` vs `innerHeight`. Expected: CTA entra sobre el pliegue (sin regresión).

- [ ] **Step 4: Contraste AA de todas las combinaciones nuevas**

Script de contraste sobre: crema/humo en las salas crema nuevas, crema/periwinkle/ámbar sobre violeta-noche, valores/focos. Expected: todo ≥ umbral.

- [ ] **Step 5: Chequeos finales**

```bash
node --check main.js
python3 -c "s=open('styles.css',encoding='utf-8').read();print(s.count('{'),s.count('}'))"
```
Expected: JS OK; llaves coinciden.

- [ ] **Step 6: Commit**

```bash
git add docs/marco-conceptual.md
git commit -m "docs: marco conceptual interno (Inthamoussu · Puig · Roselló)"
```

---

## Verificación de cobertura del spec

- §3 flujo/orden y ritmo → Tasks 2,3,4 (secciones) + separadores; verificación integral Task 7.
- §4.1 Quiénes somos + quitar duplicado del nombre → Task 2.
- §4.2 Misión·Visión·Valores → Task 3.
- §4.3 Perspectiva de género → Task 4 (+ Task 1 sistema violeta).
- §5.1 sala violeta AA → Task 1 + Task 4 Step 4.
- §5.2 grano/textura → Task 6.
- §5.5 nav/scrollspy → Task 5.
- §6 marco conceptual interno → Task 7 Step 1.
- §7 criterios de aceptación → verificaciones distribuidas + Task 7.
- Restricciones globales (AA, reduced-motion, foco, estático, pliegue) → Global Constraints + Task 7 Steps 3-4.

## Notas de ejecución

- Los números de línea son orientativos; localizar por ancla de texto (comentarios `<!-- ===` y selectores).
- Si un render headless recorta a 500px de ancho en móvil, es artefacto conocido (medir overflow por JS, no por la imagen).
- Este glow-up NO debe tocar lo ya arreglado (pliegue del hero, foco de inputs, live-region, favicon, etc.).
