# Plan de diseño — Landing de Seguridad Electrónica

> **Fase:** 1 — Análisis visual y planificación.
> **Fuente:** `1-Home.jpg`, `2-Solution & Advantage.jpg`, `3-Pricing.jpg`, `Design notes and documentation.jpg` y recortes `_ref/home_0..6.jpg`, `_ref/sol_0..5.jpg`.
> **Alcance:** este documento es solo planificación. **No se modificó ningún HTML, CSS ni JS.**
> **Regla:** toda medida es una estimación derivada de la referencia; tolerancia aceptada ±4 px. Los datos confirmados de paleta, tipografía, iconografía y tokens no se contradicen.

---

## 0. Método de medición

| Referencia | Ancho real | Factor a viewport 1440 | Uso |
|---|---|---|---|
| `1-Home.jpg` | 2560 px | **× 0.5625** | Home completa (11532 px de alto) |
| `2-Solution & Advantage.jpg` | 5120 px | **× 0.28125** | Solution completa (13540 px) |
| `3-Pricing.jpg` | 5120 px | **× 0.28125** | Pricing completa (9020 px) |

Los recortes `_ref/home_*.jpg` miden 2560 × 1900 y los `_ref/sol_*.jpg` 5120 × 2600, por lo que conservan la misma escala que su original.

Comprobaciones hechas con muestreo de píxeles (columnas x=20/1280/2540 y filas de control):

- **Contenedor:** bordes en x=170 y x=2395 sobre 2560 → **2225 px = 86.9 %** del ancho. A 1440 px: **1251 px**, con **95 px** de margen lateral. Se adopta **1250 px** de contenedor y `gutter` fluido de 96 px a 1440.
- **Fondo hero Home:** termina en y=1730 → **973 px** a 1440.
- **Franja Advantage:** y=7030–8120 → **613 px**.
- **Footer:** y=9860–11532 → **940 px**.
- **Tarjeta hero Solution:** x=340–4790 e y=100–2400 → **1252 × 647 px** a 1440.
- **CTA:** tarjeta que se superpone al footer entre 135 y 150 px (Home y Solution/Pricing).

---

## 1. Sistema visual de referencia

### 1.1 Paleta (confirmada, no modificar)

| Token | Hex | Uso observado |
|---|---|---|
| `--color-primary` | `#488428` | Botones, títulos de sección, footer, iconos |
| `--color-primary-dark` | `#3A6B20` | Hover de botones y enlaces |
| `--color-primary-deep` | `#122A06` | Tarjeta translúcida del hero Home |
| `--color-primary-veil` | `#1D3118` | Franja oscura “Our Advantage” |
| `--color-sage` | `#C8D5C1` | Píldora activa del nav, acentos suaves |
| `--color-mist` | `#EAEEE8` | Tarjetas claras, hero Solution, bandas |
| `--color-mint` | `#5CC89E` | Acento de iconos (parte alta de cámara, pantalla) |
| `--color-white` | `#FFFFFF` | Fondo general |
| `--color-ink` | `#262626` | Texto principal |
| `--color-ink-soft` | `#4A4A4A` | Texto secundario |
| `--color-muted` | `#7A7A7A` | Testimonio inactivo, roles |
| `--color-border` | `#DCE3D8` | Bordes de tarjetas |
| `--color-star` | `#FFC107` | Estrellas |

Mezclas específicas a añadir como tokens:

- `--color-hero-veil: rgba(18, 42, 6, 0.88)` — tarjeta del hero.
- `--color-advantage-veil: rgba(29, 49, 24, 0.72)` — foto de fondo de Advantage.
- `--color-footer: #478329` — muestreo del footer (prácticamente igual a `#488428`).
- `--color-cta-grad: linear-gradient(120deg, #E9EDE7 0%, #DDE3DA 55%, #EDF0EC 100%)`.

### 1.2 Tipografía (confirmada)

- **Familia:** Roboto (Google Fonts), pesos **400 / 500 / 700**. Fallback `"Helvetica Neue", Arial, sans-serif`.
- **Escala de la maqueta:** **48 / 32 / 20 / 16 / 14 px**.
- **Uso:**
  - `48/700` → H1 del hero (mayúsculas, `letter-spacing: 0.01em`, `line-height: 1.28`).
  - `32/700` → H2 de sección (verde `#488428` o blanco sobre oscuro).
  - `20/700` → H3 de tarjeta, títulos de footer, tabs.
  - `16/400` → cuerpo, listas, nav, botones (`500` en botones).
  - `14/700` → eyebrows; `14/400` → roles, notas y texto pequeño.
- **Eyebrow:** 14 px, peso 700, color `#262626`, centrado o alineado a la izquierda según bloque.
- **Precio:** 48 px/700 (`Free`, `SGD7.75`, `Custom Price`).
- **Móvil:** 32 / 24 / 18 / 16 / 14 / 12 (ver §6.6).

### 1.3 Radios, sombras, iconografía

| Elemento | Valor |
|---|---|
| Radio tarjeta grande (hero, CTA, paneles) | **20 px** |
| Radio tarjeta media (features, plan, testimonio) | **16 px** |
| Radio imagen | **16 px** (12 px en móvil) |
| Radio botón / píldora nav | **8 px** |
| Radio pill | `999px` |
| Sombra tarjeta flotante | `0 18px 48px rgba(0,0,0,.10)` |
| Sombra hero card | `0 24px 64px rgba(0,0,0,.22)` |
| Iconos | **Tabler Icons, SVG inline**, trazo 2 px, 24/32/40/64 px. Verdes `#488428`, acento `#5CC89E`. |

Iconos necesarios: `sparkles`/`robot` (IA), `cctv`/`camera`, `shield-check`, `layout-dashboard`, `device-mobile`, `device-tablet`, `device-desktop`, `arrow-right`, `arrow-left`, `arrow-down`, `chevron-down`, `world`, `star-filled`, `player-play-filled`, `circle-check-filled`, `map-pin`, `brand-facebook`, `brand-pinterest`, `brand-instagram`, `brand-x`, `menu-2`, `x`.

---

## 2. Inventario de la página **Home** (arriba → abajo)

Resumen de bloques y rangos verticales estimados a 1440 px:

| # | Módulo | Rango Y aprox. | Alto |
|---|---|---|---|
| 1 | Navbar (sobre el hero) | 0–96 | 96 |
| 2 | Hero | 0–973 | 973 |
| 3 | Feature strip (3 tarjetas) | 843–1136 | 293 |
| 4 | Introducción + vídeo | 1136–2090 | 954 |
| 5 | Smart Workplace Monitoring | 2090–3128 | 1038 |
| 6 | Manage multiple displays | 3128–3954 | 826 |
| 7 | Our Advantage | 3954–4568 | 614 |
| 8 | Testimonios | 4568–5546 | 978 |
| 9 | CTA banner | 5423–5681 | 258 |
| 10 | Footer | 5546–6487 | 941 |

### 2.1 Navbar

- **Jerarquía:** logo / navegación principal / selector de idioma.
- **Texto exacto:**
  - Logo: `WORLDER TEAM` (marca gráfica: globo + carpa; a la izquierda).
  - Enlaces: `Home` · `Solution & Advantage` · `Pricing`.
  - Idioma: `ENG` + icono de globo + chevron.
- **Estado activo:** `Home` dentro de una píldora `#C8D5C1`, texto `#262626`, radio 8 px.
- **Layout:** transparente sobre la foto del hero, contenido alineado al contenedor de 1250 px. Logo ~97 × 40 px. Nav centrada. Selector a la derecha.

### 2.2 Hero

- **Fondo:** fotografía cenital de cámara domo sobre fondo oscuro, a sangre completa, con overlay oscuro (`rgba(0,0,0,.45)`).
- **Tarjeta:** `#122A06` al 88–92 %, radio 20 px, 1250 × 535 px, posicionada a 202 px del top (debajo del nav) y alineada al contenedor.
- **Jerarquía y texto exacto:**
  - **H1** (3 líneas, mayúsculas, blanco):
    `MONITOR YOUR PROPERTY,`
    `TRAIN STAFF,`
    `AND MANAGE DISPLAYS`
  - **Body 1:** `**Wolonote Improver** - all from one easy-to-use cloud platform. With cutting-edge AI and flexible plans, Wolonote Improver adapts to your business needs.`
  - **Body 2:** `Upgrade your workplace today. Try Wolonote Improver and see the difference.`
  - **CTA:** `Get it for free` (botón verde, blanco, 48 px de alto).
- **Layout:** columna de texto de ~760 px, padding 56 px; la cámara de la foto queda libre a la derecha.

### 2.3 Feature strip (3 tarjetas)

- **Contenedor:** tarjeta `#EAEEE8`, radio 20 px, 1250 × 293 px, solapada 130 px sobre el hero y 163 px sobre el blanco.
- **Jerarquía:** icono → H3 → body, centrado, 3 columnas.
- **Texto exacto:**
  1. Icono IA · **H3:** `New AI feature` · **Body:** `Purchase specific AI computer vision feature as subscription`
  2. Icono cámara/monitor · **H3:** `Monitoring and control` · **Body:** `Watching over your property and staff via IP cameras`
  3. Icono hexágono · **H3:** `customize to your needs` · **Body:** `Customized feature based on what your company needs`
- **Nota:** el original escribe `customize` en minúscula; se conserva tal cual en la referencia inglesa.

### 2.4 Introducción + vídeo

- **Jerarquía:** eyebrow → H2 → check + body → vídeo.
- **Texto exacto:**
  - **Eyebrow:** `Introduction our solution`
  - **H2:** `Empower Your Core Team, Explore Unlimited Possibilities` (2 líneas, verde, centrado)
  - **Check:** `We're constantly adding new AI features to keep you ahead of the curve.` (icono check verde)
  - **Body:** `Monitor your property, train staff, and manage displays - all from one easy-to-use cloud platform. With cutting-edge AI and flexible plans, Wolonote Improver adapts to your business needs.`
- **Vídeo:** marco negro redondeado (radio 12 px), ~930 × 453 px, centrado, con botón play circular blanco de 64 px. Poster: cámara bullet y operador.
- **Alineación:** todo el bloque centrado; H2 `max-width: 900px`; body `max-width: 1000px`.

### 2.5 Smart Workplace Monitoring

- **Layout:** 2 columnas — imagen vertical izquierda (468 × 694 px, radio 16 px) + texto derecha.
- **Jerarquía y texto exacto:**
  - **Eyebrow:** `Discover Wolonote Improver`
  - **H2:** `Smart Workplace Monitoring Made Easy` (2 líneas)
  - **Lead:** `Wolonote Improver is your all-in-one cloud solution for:`
  - **Caja destacada** (`#EAEEE8`, radio 12 px): check + **H3** `AI features to keep you ahead of the curve.` + body `Stay ahead of the competition with our continuously evolving AI-powered computer vision features`
  - **H3:** `Revolutionizes workplace monitoring and training`
  - **Body:** `Watch over your property and staff using advanced IP cameras, train employees seamlessly with smart glasses technology`
  - **H3:** `Adapts to your unique needs`
  - **Body:** `Choose a plan that fits your needs, or ask us about custom options.`
  - **Cierre:** `Simplify your workplace management with Wolonote Improver today!`
  - **CTA:** `More Feature`
- **Medidas:** columna texto ~680 px, gap 56 px; H2 a 2 líneas.

### 2.6 Manage multiple displays

- **Fondo:** tarjeta `#EAEEE8` a ancho de contenedor, radio 20 px, 1250 × 826 px.
- **Layout:** izquierda texto + plan card; derecha mockup de laptop y tablet (imagen `dashboard-devices.png`, ~640 px de ancho).
- **Texto exacto:**
  - **Eyebrow:** `Discover Wolonote Improver`
  - **H2:** `Manage multiple displays among multiple devices` (3 líneas)
  - **Plan card** (borde verde 1 px, radio 16 px):
    - **Eyebrow:** `Easy to get!`
    - **Precio:** `Free` + `up to 7 members`
    - **Bullets:** `This is a free plan for your team of up to 7 Improver members to explore features of Improver` · `Unlimited sessions`
    - **CTA:** `More details bout this plan` *(sic: “bout” en la referencia)*
- **Medidas:** texto 440 px, mockup 640 px, gap 64 px; padding de tarjeta 72 px.

### 2.7 Our Advantage

- **Fondo:** foto industrial a sangre completa con overlay verde oscuro `#1D3118` al 72 %; alto 614 px.
- **Jerarquía y texto exacto:**
  - **Eyebrow:** `Our Advantage` (blanco, 14 px)
  - **H2:** `Visibility and control your all staffs remotely` (blanco, 32 px, 2 líneas)
  - **Tabs:** `Office` · `Factory` — dos píldoras blancas, 72 px de alto, radio 8 px, texto 20 px/700; la activa con borde/sombra.
  - **Flujo de 4 pasos** (iconos mint/blancos + tarjetas con borde blanco translúcido y flechas entre pasos):
    1. `Capturing process by cctv`
    2. `Identify issue by monitoring`
    3. `Teleconference by office`
    4. `Educate staff`
- **Layout:** tabs a 2 columnas con gap 32 px; pasos en 4 columnas con gap 16 px y flechas superpuestas.

### 2.8 Testimonios

- **Fondo:** banda `#EAEEE8` a sangre completa (978 px de alto), contenido al contenedor.
- **Jerarquía y texto exacto:**
  - **Eyebrow:** `Testimonial`
  - **H2:** `Voice of customer` (verde)
  - **Tarjeta activa** (borde verde, radio 16 px): quote de 5 líneas + avatar circular 64 px + 5 estrellas + nombre + rol.
    - **Quote:** `But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system and expound the actual teachings of the great explorer of the truth, the master- builder of human happiness.`
    - **Nombre:** `John Doe` · **Rol:** `Accountant`
  - **Tarjeta inactiva** (borde gris tenue, texto atenuado): mismo quote, `John Smith` · `Journalist, HWO News`.
  - **Controles:** botones cuadrados verdes 56 × 56 px, radio 8 px, chevron izquierda/derecha.
- **Layout:** dos tarjetas visibles (una activa, una parcial/inactiva) + columna de flechas a la derecha; gap 32 px. Padding vertical 96 px.

### 2.9 CTA banner

- **Fondo:** tarjeta con degradado claro `#E9EDE7 → #DDE3DA`, radio 20 px, 1250 × 258 px; imagen de cámara desaturada a la izquierda; se superpone 135 px al footer.
- **Texto exacto:**
  - **Body:** `Simplify your workplace management with Wolonote Improver today!`
  - **CTA:** `Contact our sales now` (botón verde 48 px).
- **Layout:** texto y botón a la derecha, alineados al centro vertical.

### 2.10 Footer

- **Fondo:** `#478329` a sangre completa, texto blanco, 941 px de alto.
- **Fila superior (4 columnas):**
  - Logo `WORLDER TEAM` (blanco).
  - **H3:** `Follow us` + iconos circulares: Facebook, Pinterest, Instagram, Twitter.
  - **H3:** `Find us` + `Wolonote Team Pte. Ltd.Email` (sic, sin espacio) + `contact@worldergroup.com`.
  - **H3:** `Google Map` + `380 Jalan Besar #16-01 #16-01 Singapore 209000` + captura de mapa (630 × 480 px, radio 8 px).
- **Fila de enlaces (3 columnas):**
  - **H3:** `Homepage` → `Our product` · `Solution & advantage` · `pricing`
  - **H3:** `Solution & advantage` → `New AI feature` · `Product by custom` · `Monitoring and training`
  - **H3:** `Pricing` → `Free` · `Standard Plan` · `Enterprise Plan`
- **Barra inferior:** `Copyright © 2020 All rights reserved` (centrado, 14 px, sobre línea divisoria tenue).

---

## 3. Inventario de la página **Solution & Advantage**

Rangos verticales estimados a 1440 px:

| # | Módulo | Rango Y aprox. | Alto |
|---|---|---|---|
| 1 | Navbar (dentro del panel) | 28–124 | 96 |
| 2 | Hero en panel mist | 28–675 | 647 |
| 3 | Our Solution + flujo de 6 tarjetas | 675–1800 | 1125 |
| 4 | Get the free apps here | 1800–2600 | 800 |
| 5 | CTA banner | 2731–3020 | 289 |
| 6 | Footer | 2869–3808 | 939 |

### 3.1 Navbar

- Misma estructura que Home, pero **sobre fondo `#EAEEE8`** y con `Solution & Advantage` en la píldora activa.
- **Texto exacto:** `Home` · `Solution & Advantage` · `Pricing` · `ENG`.

### 3.2 Hero (panel claro)

- **Fondo:** panel `#EAEEE8` de 1252 × 647 px, radio 20 px, con 28 px de margen superior; el nav vive dentro del panel.
- **Layout:** 2 columnas — texto izquierda (~640 px), cámara de producto a la derecha (~420 px, con bloque rectangular más claro detrás).
- **Texto exacto:**
  - **H1:** `MONITOR YOUR PROPERTY,` / `TRAIN STAFF,` / `AND MANAGE DISPLAYS`
  - **Body 1:** `**Wolonote Improver** - all from one easy-to-use cloud platform. With cutting-edge AI and flexible plans, Wolonote Improver adapts to your business needs.`
  - **Body 2:** `Upgrade your workplace today. Try Wolonote Improver and see the difference.`
  - **CTA:** `Get Product Now`

### 3.3 Our Solution — flujo de 6 tarjetas

- **Jerarquía:** eyebrow → H2 → párrafo → 2 filas de 3 tarjetas con iconos y flechas.
- **Texto exacto:**
  - **Eyebrow:** `Our Solution`
  - **H2:** `Elevate your surveillance to intelligence with AI-powered computer vision.` (2 líneas, verde, centrado)
  - **Body:** `Revolutionize your industrial processes with AI-powered computer vision. Our cutting-edge technology transforms traditional CCTV monitoring into a powerhouse of actionable insights, bridging the gap between office analytics and factory floor operations.`
- **Tarjetas (icono arriba, borde verde 1 px, radio 12 px, ~320 × 165 px):**
  1. **H3:** `The Eyes of Innovation` · **Body:** `Upgrade your vision from passive watching to active insights`
  2. **H3:** `Data Translator` · **Body:** `Turn visual data into actionable intelligence`
  3. **H3:** `Factory Floor Revolution` · **Body:** `Streamline operations and boost efficiency`
  4. **H3:** `The Future is Now` · **Body:** `Step into the future of intelligent manufacturing`
  5. **H3:** `Quality Guardian` · **Body:** `Catch issues before they become problems`
  6. **H3:** `Safety First` · **Body:** `Proactive protection for your most valuable asset - your team`
- **Flujo:** flechas verdes hacia la derecha en la fila 1, flecha de retorno a la derecha y flechas hacia la izquierda en la fila 2 (recorrido en “S”).
- **Medidas:** 3 columnas, gap 64 px horizontal y 56 px vertical; iconos 64 px; flechas 40 px.

### 3.4 Get the free apps here

- **Jerarquía:** eyebrow → H2 → 3 columnas (imagen + lista).
- **Texto exacto:**
  - **Eyebrow:** `Our Solution`
  - **H2:** `Get the free apps here` (verde, centrado)
  - **Columna 1:** `Mobile Apps` → `Apps for iOs` · `Apps for Android`
  - **Columna 2:** `Tablet Apps` → `Desktop app for MacOS` · `Desktop app for Windows` *(sic: la referencia repite “Desktop app” en tablet)*
  - **Columna 3:** `Desktop Apps` → `Desktop app for MacOS` · `Desktop app for Windows`
- **Layout:** 3 columnas iguales, gap 48 px; cada columna con imagen (móvil 210 × 420 px, tablet 400 × 300 px, laptop 420 × 280 px), línea divisoria verde de 1 px, H3 y lista de enlaces separados 24 px. Sin botones: los ítems son enlaces de descarga.

### 3.5 CTA banner + Footer

- Idénticos a Home (§2.9 y §2.10), con el mismo texto y medidas.

---

## 4. Inventario de la página **Pricing**

Rangos verticales estimados a 1440 px:

| # | Módulo | Rango Y aprox. | Alto |
|---|---|---|---|
| 1 | Navbar | 0–96 | 96 |
| 2 | Encabezado | 150–260 | 110 |
| 3 | Grid de 3 planes | 315–1212 | 897 |
| 4 | CTA banner | 1424–1679 | 255 |
| 5 | Footer | 1598–2537 | 939 |

### 4.1 Navbar

- Fondo blanco; `Pricing` en píldora activa `#C8D5C1`.
- **Texto exacto:** `Home` · `Solution & Advantage` · `Pricing` · `ENG`.

### 4.2 Encabezado

- **Jerarquía:** eyebrow → H1 (esta página no usa hero con imagen).
- **Texto exacto:**
  - **Eyebrow:** `Pricing`
  - **H1:** `Choose the right plan for your company` (verde, centrado, 32 px)

### 4.3 Grid de planes

Tres tarjetas de ~400 px de ancho, gap 24 px, radio 12 px, borde `#DCE3D8` 1 px. La tarjeta central tiene fondo `#EAEEE8` y borde más tenue.

**Tarjeta 1 — Free**
- **Eyebrow:** `3A  Improver`
- **H3:** `Free plan`
- **Precio:** `Free` + `up to 7 members`
- **CTA:** `Choose Plan` (outline verde, fondo blanco)
- **Bullets:**
  - `Unlimited sessions.`
  - `Session link for non-Improver members are not included`
  - `This is a free plan for your team of up to 7 Improver members to explore features of Improver`
  - `Sessions are unlimited for Improver members`
  - `you will not be able to invite non-Improver members to a session.`
  - `If you need non-Improver members to join your sessions, consider the Standard plan`

**Tarjeta 2 — Standard**
- **Eyebrow:** `3B  Improver`
- **H3:** `Standard plan`
- **Precio:** `SGD7.75` + `/member/ month`
- **CTA:** `Choose Plan` (relleno verde)
- **Bullets:**
  - `Unlimited sessions and members`
  - `10 credits included to create session links for non-Improver members to join a session`
  - `Each session link requires 1 credit`
  - `The Standard plan allows you to invite non-Improver members to join up to 10 Improver sessions per month`
  - `To invite non-Improver members, a session link must be created using 1 credit for each link`
  - `Once a session link has been created, an unlimited number of non-Improver members can join the session through the link`
  - `If you need more than 10 sessions a month with non-Improver members, you can purchase additional credit packages`

**Tarjeta 3 — Enterprise**
- **Eyebrow:** `3C  Improver`
- **H3:** `Enterprise plan`
- **Precio:** `Custom Price` (verde)
- **CTA:** `Contact Sales` (relleno verde)
- **Bullets:**
  - `Please contact our sales team for a package customised to your needs.`
  - `Custom`

> Las tres tarjetas deben tener la **misma altura visual** (grid `align-items: stretch`); la de Enterprise queda con espacio vacío inferior, tal como en la referencia.

### 4.4 CTA + Footer

- Idénticos a Home (§2.9 y §2.10).

---

## 5. Estructura modular de archivos

```text
electro-seguridad/
├─ index.html                     # Home
├─ solution.html                  # Solution & Advantage
├─ pricing.html                   # Pricing
├─ css/
│  ├─ tokens.css                  # ya existe — extender, no reemplazar
│  ├─ base.css                    # reset, tipografía, utilidades, botones, contenedor
│  └─ modules/
│     ├─ navbar.css
│     ├─ hero.css                 # hero Home
│     ├─ feature-strip.css
│     ├─ intro-video.css
│     ├─ workplace.css
│     ├─ displays.css
│     ├─ advantage.css
│     ├─ testimonials.css
│     ├─ cta-banner.css           # compartido 3 páginas
│     ├─ footer.css               # compartido 3 páginas
│     ├─ solution-hero.css
│     ├─ solution-flow.css
│     ├─ apps.css
│     └─ pricing.css
├─ js/
│  ├─ main.js                     # importa e inicializa todos los módulos
│  └─ modules/
│     ├─ navbar.js
│     ├─ reveal.js
│     ├─ video-modal.js
│     ├─ advantage-tabs.js
│     ├─ testimonials.js
│     └─ pricing.js
└─ assets/
   └─ images/                     # ya poblado (ver §7)
```

### 5.1 CSS por módulo

| Archivo | Selector raíz | Páginas | Responsabilidad |
|---|---|---|---|
| `base.css` | `:root`, `body`, `.container`, `.btn` | 3 | Reset, `box-sizing`, tipografía base, `.container{max-width:1250px}`, `.btn`, `.eyebrow`, `.section`, utilidades `.sr-only`, `.stack` |
| `navbar.css` | `.site-header` | 3 | Layout del nav, logo, links, píldora activa, selector de idioma, menú móvil |
| `hero.css` | `.hero` | Home | Fondo, overlay, tarjeta `#122A06`, H1, cuerpo, CTA, alturas |
| `feature-strip.css` | `.feature-strip` | Home | Tarjeta solapada, grid 3 columnas, iconos |
| `intro-video.css` | `.intro` | Home | Encabezado centrado, check, poster 16:9, botón play |
| `workplace.css` | `.workplace` | Home | Grid 2 columnas, imagen vertical, caja destacada, CTA |
| `displays.css` | `.displays` | Home | Panel mist, grid texto/mockup, plan card, bullets |
| `advantage.css` | `.advantage` | Home | Banda oscura con foto, tabs, flujo de 4 pasos |
| `testimonials.css` | `.testimonials` | Home | Banda mist, tarjetas, slider, estrellas, avatares |
| `cta-banner.css` | `.cta-banner` | 3 | Tarjeta degradada, imagen, superposición con footer |
| `footer.css` | `.site-footer` | 3 | 4 columnas, mapa, 3 columnas de links, copyright |
| `solution-hero.css` | `.solution-hero` | Solution | Panel mist, grid texto/producto, nav sobre claro |
| `solution-flow.css` | `.solution-flow` | Solution | Intro centrada, grid 3×2, tarjetas con borde, flechas |
| `apps.css` | `.apps` | Solution | Grid 3 columnas, imágenes, divisores, listas de enlaces |
| `pricing.css` | `.pricing` | Pricing | Encabezado, grid de 3 planes, tarjeta destacada, bullets, botones |

### 5.2 JS por módulo

| Archivo | Inicializa | Comportamiento |
|---|---|---|
| `main.js` | Todo | `DOMContentLoaded`; importa módulos; ejecuta solo si el selector existe |
| `navbar.js` | `.site-header` | Menú hamburguesa < 992 px, cierre con Escape, bloqueo de scroll, sombra al hacer scroll, dropdown de idioma |
| `reveal.js` | `[data-reveal]` | `IntersectionObserver` para fade-up; respeta `prefers-reduced-motion` |
| `video-modal.js` | `.intro__play` | Abre modal con iframe/video, cierra con backdrop/Escape, devuelve el foco |
| `advantage-tabs.js` | `.advantage__tabs` | Cambia imagen/fondo y pasos entre `Office` y `Factory`; `aria-selected` |
| `testimonials.js` | `.testimonials__slider` | Prev/next, teclado, swipe, actualiza tarjeta activa; loop finito |
| `pricing.js` | `.pricing` | Año dinámico del copyright, `mailto:` con plan preseleccionado en los CTA |

### 5.3 Orden de secciones en HTML (con comentarios obligatorios)

```html
<!-- MODULE: NAVBAR -->
<!-- MODULE: HERO -->
<!-- MODULE: FEATURE-STRIP -->
<!-- MODULE: INTRO-VIDEO -->
<!-- MODULE: WORKPLACE -->
<!-- MODULE: DISPLAYS -->
<!-- MODULE: ADVANTAGE -->
<!-- MODULE: TESTIMONIALS -->
<!-- MODULE: CTA-BANNER -->
<!-- MODULE: FOOTER -->
```

`solution.html`: `NAVBAR → SOLUTION-HERO → SOLUTION-FLOW → APPS → CTA-BANNER → FOOTER`.
`pricing.html`: `NAVBAR → PRICING-HEADER → PRICING-CARDS → CTA-BANNER → FOOTER`.

> Navbar, CTA y footer se **duplican** en los 3 HTML (sin build step) para mantener SEO y evitar dependencia de JS para el contenido crítico.

---

## 6. Medidas y espaciados (viewport 1440 px)

### 6.1 Global

| Medida | Desktop 1440 | Tablet 1024 | Móvil 390 |
|---|---|---|---|
| Contenedor | **1250 px** | 100 % − 64 px | 100 % − 40 px |
| Margen lateral | **95–96 px** | 32 px | 20 px |
| Altura de nav | **96 px** | 80 px | 72 px |
| Padding vertical de sección | **96 px** | 72 px | 56 px |
| Gap entre secciones | 96–112 px | 64 px | 48 px |
| Radio tarjeta grande | 20 px | 20 px | 16 px |
| Radio tarjeta media | 16 px | 16 px | 12 px |
| Radio botón | 8 px | 8 px | 8 px |
| Alto de botón | 48 px | 48 px | 48 px |
| Ancho mínimo tocable | 44 px | 44 px | 44 px |

Tokens recomendados a añadir en `tokens.css`:

```css
--container: 1250px;          /* corregir el 1440 actual */
--gutter: clamp(20px, 6.6vw, 96px);
--header-h: 96px;
--section-y: clamp(56px, 6.7vw, 96px);
--radius-card: 20px;
--radius-inner: 16px;
--radius-btn: 8px;
--shadow-card: 0 18px 48px rgba(0,0,0,.10);
```

### 6.2 Home

| Bloque | Medidas desktop |
|---|---|
| Hero | alto **973 px**; tarjeta 1250 × 535 px; top 202 px; padding 56 px; H1 48/1.28; body 16/1.6, `max-width:760px`; CTA 48 px |
| Feature strip | 1250 × 293 px; 3 columnas gap 32 px; padding 48 px 56 px; iconos 40 px; H3 20 px |
| Intro | padding-top 100 px; H2 `max-width:900px`; body `max-width:1000px`; vídeo 930 × 453 px (radio 12 px); gap 40 px |
| Workplace | grid `468px 1fr`; gap 56 px; imagen 468 × 694 px; caja destacada padding 24 px 32 px; H3 20 px; CTA 48 px |
| Displays | tarjeta 1250 × 826 px; padding 72 px; grid `440px 1fr`; gap 64 px; plan card padding 40 px; precio 48 px; bullets 16/1.7 |
| Advantage | alto 614 px; padding 64 px 0; H2 `max-width:820px`; tabs 2 × 72 px alto, gap 32 px; pasos 4 columnas gap 16 px; tarjetas 220 × 90 px |
| Testimonios | alto 978 px; padding 96 px; 2 tarjetas ~590 px + 40 px flechas; gap 32 px; tarjeta padding 40 px; avatar 64 px; estrellas 20 px; botones 56 px |
| CTA | 1250 × 258 px; padding 48 px 64 px; imagen 440 px; radio 20 px; solape 135 px |
| Footer | alto 941 px; padding 96 px 0 40 px; fila superior 4 columnas gap 40 px; mapa 360 × 270 px; links 3 columnas gap 40 px |

### 6.3 Solution

| Bloque | Medidas desktop |
|---|---|
| Hero panel | 1252 × 647 px; margen superior 28 px; padding 72 px; grid `1fr 420px`; gap 48 px; H1 48 px; CTA 48 px |
| Flujo | padding 96 px 0; H2 `max-width:820px`; body `max-width:1080px`; tarjetas 3 × ~340 px, alto 165 px; gap 64/56 px; iconos 64 px; flechas 40 px |
| Apps | padding 96 px 0; H2 centrado; 3 columnas gap 48 px; imágenes 210/400/420 px de ancho; divisor 1 px; listas 16/2.2 |
| CTA / Footer | Igual que Home |

### 6.4 Pricing

| Bloque | Medidas desktop |
|---|---|
| Encabezado | padding-top 56 px; eyebrow 14 px; H1 32 px; margen inferior 56 px |
| Grid | 3 columnas `repeat(3, 1fr)`; gap 24 px; tarjetas alto mínimo 897 px; padding 32 px; radio 12 px |
| Precio | 48 px/700; sufijo 16 px/400; botón full-width 48 px; bullets 16/1.65 con separación 16 px |
| CTA / Footer | Igual que Home |

### 6.5 Breakpoints

| Nombre | Rango | Cambios clave |
|---|---|---|
| Desktop | ≥ 1200 px | Layout de referencia |
| Laptop | 992–1199 px | Contenedor fluido; hero card 100 %; H1 44 px |
| Tablet | 768–991 px | Nav hamburguesa; grids de 3 → 2 columnas; hero 2 col → 1 col; advantage tabs apiladas; pricing 3 → 1 col |
| Móvil | < 768 px | Todo 1 columna; hero 32 px; padding 20 px; imágenes full-width; slider 1 tarjeta |

### 6.6 Escala tipográfica responsive

| Rol | Desktop | Tablet | Móvil |
|---|---|---|---|
| H1 hero | 48 px / 1.28 | 40 px | **32 px / 1.2** |
| H2 sección | 32 px / 1.3 | 28 px | **24 px / 1.3** |
| H3 tarjeta | 20 px / 1.35 | 20 px | **18 px / 1.4** |
| Body / lead | 16 px / 1.6 | 16 px | **16 px / 1.6** |
| Small / rol | 14 px | 14 px | **14 px** |
| Eyebrow | 14 px / 700 | 14 px | **12 px / 700** |
| Nav | 16 px / 500 | 16 px | 16 px |
| Botón | 16 px / 500 | 16 px | 15 px |
| Precio | 48 px / 700 | 44 px | **40 px** |

Reglas: `text-wrap: balance` en H1/H2; `text-wrap: pretty` en párrafos; nunca bajar de 14 px en cuerpo; `line-height` 1.6 para body.

---

## 7. Mapa de assets visuales

Todos los archivos ya existen en `assets/images/` (extraídos de la referencia). No se requieren URLs externas ni placeholders.

| Asset | Dimensiones | Bloque | Página(s) | Notas de uso |
|---|---|---|---|---|
| `hero-security.jpg` | 1280 × 640 | Hero fondo | Home | `object-fit: cover`, overlay oscuro; `fetchpriority="high"` |
| `video-monitoring.jpg` | 1650 × 855 | Intro / póster de vídeo | Home | Poster del vídeo; el botón play se dibuja en HTML/CSS |
| `camera-installed.jpg` | 835 × 1250 | Workplace (columna izquierda) | Home | Retrato 4:5 aprox., radio 16 px |
| `dashboard-devices.png` | 1160 × 920 | Displays (laptop + tablet) | Home | Fondo transparente; `object-fit: contain` |
| `advantage-factory.jpg` | 1650 × 855 | Advantage fondo | Home | Overlay verde `#1D3118` al 72 % |
| `avatar-client-1.jpg` | 150 × 150 | Testimonio activo | Home | Círculo 64 px |
| `avatar-client-2.jpg` | 150 × 150 | Testimonio inactivo | Home | Círculo 64 px, ligera opacidad |
| `cta-camera.jpg` | 880 × 520 | CTA banner | Home, Solution, Pricing | Recorte desaturado a la izquierda |
| `office-map.png` | 630 × 480 | Footer “Google Map” | 3 páginas | 360 × 270 px, radio 8 px |
| `product-camera.png` | 1150 × 1750 | Hero producto | Solution | Fondo transparente, cámara inclinada |
| `app-mobile.png` | 530 × 1120 | Apps móviles | Solution | 210 × 420 px aprox. |
| `app-tablet.png` | 1080 × 980 | Apps tablet | Solution | 400 × 300 px aprox. |
| `app-desktop.png` | 1230 × 950 | Apps escritorio | Solution | 420 × 280 px aprox. |
| `service-alarms.jpg` | 1280 × 960 | Reserva / futuras secciones | — | Disponible para módulo de servicios |
| `service-access-control.png` | 1280 × 1280 | Reserva / futuras secciones | — | Disponible para control de acceso |
| `service-monitoring.jpg` | 1650 × 855 | Reserva / futuras secciones | — | Disponible para monitoreo |

**Assets a crear (no existen como archivo):**

| Asset | Formato | Uso |
|---|---|---|
| Logo “ElectroSeguridad” | SVG inline | Navbar y footer (mismo footprint 97 × 40 px) |
| Set de iconos Tabler | SVG inline | Toda la UI (ver §1.3) |
| Botón play | SVG/CSS | Intro vídeo |
| Iconos sociales | SVG inline | Footer |
| Favicon | SVG/PNG 32 px | `<head>` |

**Reglas de imágenes:** `width`/`height` explícitos para evitar CLS; `loading="lazy"` salvo hero; `decoding="async"`; versiones WebP/AVIF con `<picture>` cuando se optimice; `alt` descriptivo en español.

---

## 8. Contenido adaptado al tema en ESPAÑOL

### 8.0 Criterios

- **Marca propuesta:** `ElectroSeguridad` (empresa) y **`Vigía Pro`** (plataforma, reemplaza a “Wolonote Improver”).
- Se conserva **el mismo número de líneas, bloques y elementos**; las cadenas españolas son 0–12 % más largas, dentro del margen que soportan los `max-width` definidos.
- Se conservan los `sic` de la referencia solo en la versión inglesa. En español se corrige la ortografía.
- Precios: se propone **USD** y locale es-MX/es-AR; el símbolo y separador se ajustan con un solo cambio de contenido.
- El copy de planes SaaS (sesiones/créditos) se **reinterpreta** como planes de CCTV (cámaras/usuarios/almacenamiento) manteniendo el número y longitud de bullets.

### 8.1 Home — copia completa en español

**Navbar**
- `Inicio` · `Solución y ventajas` · `Precios` · `ES`

**Hero**
- **H1:**
  `VIGILA TU PROPIEDAD,`
  `CAPACITA A TU EQUIPO`
  `Y CONTROLA TUS ACCESOS`
- **Body 1:** `**Vigía Pro**: todo desde una plataforma en la nube fácil de usar. Con IA de vanguardia y planes flexibles, Vigía Pro se adapta a las necesidades de tu negocio.`
- **Body 2:** `Mejora tu lugar de trabajo hoy mismo. Prueba Vigía Pro y nota la diferencia.`
- **CTA:** `Pruébalo gratis`
- *Paridad:* EN 55 / ES 62 caracteres en el H1 (3 líneas); EN 150 / ES 156 en el cuerpo. Sin riesgo de desborde.

**Feature strip**
1. `Nueva función de IA` — `Compra funciones específicas de visión artificial por suscripción`
2. `Monitoreo y control` — `Vigila tu propiedad y a tu personal mediante cámaras IP`
3. `Personaliza tus necesidades` — `Funciones a medida según lo que tu empresa necesita`

**Introducción + vídeo**
- **Eyebrow:** `Introducción a nuestra solución`
- **H2:** `Impulsa a tu equipo central y explora posibilidades ilimitadas`
- **Check:** `Añadimos constantemente nuevas funciones de IA para mantenerte a la vanguardia.`
- **Body:** `Vigila tu propiedad, capacita a tu personal y gestiona pantallas, todo desde una plataforma en la nube fácil de usar. Con IA de vanguardia y planes flexibles, Vigía Pro se adapta a las necesidades de tu negocio.`
- **Vídeo:** `aria-label="Reproducir vídeo de presentación"`

**Smart Workplace Monitoring**
- **Eyebrow:** `Descubre Vigía Pro`
- **H2:** `Monitoreo inteligente de tu propiedad, fácil de usar`
- **Lead:** `Vigía Pro es tu solución integral en la nube para:`
- **Caja IA:** `Funciones de IA para mantenerte a la vanguardia.` + `Mantente por delante de la competencia con nuestras funciones de visión artificial en constante evolución`
- **H3:** `Revoluciona el monitoreo y la capacitación laboral`
- **Body:** `Vigila tu propiedad y a tu personal con cámaras IP avanzadas y capacita a tus empleados con tecnología de gafas inteligentes`
- **H3:** `Se adapta a tus necesidades`
- **Body:** `Elige el plan que se ajuste a ti o consúltanos por opciones personalizadas.`
- **Cierre:** `¡Simplifica la gestión de tu espacio de trabajo con Vigía Pro hoy mismo!`
- **CTA:** `Ver más funciones`

**Manage multiple displays**
- **Eyebrow:** `Descubre Vigía Pro`
- **H2:** `Gestiona varias cámaras desde varios dispositivos`
- **Plan card:** `Fácil de empezar` · `Gratis` + `hasta 7 usuarios`
- **Bullets:** `Este es un plan gratuito para tu equipo de hasta 7 usuarios de Vigía Pro para explorar sus funciones` · `Grabaciones ilimitadas`
- **CTA:** `Más detalles de este plan`

**Our Advantage**
- **Eyebrow:** `Nuestra ventaja`
- **H2:** `Visibilidad y control de toda tu propiedad en remoto`
- **Tabs:** `Oficina` · `Planta`
- **Pasos:** `Captura de procesos por CCTV` · `Identifica el problema monitoreando` · `Teleconferencia desde la oficina` · `Capacita al personal`

**Testimonios**
- **Eyebrow:** `Testimonios`
- **H2:** `La voz del cliente`
- **Quote:** `Antes teníamos incidentes que nadie detectaba a tiempo. Con las cámaras y el control de acceso de Vigía Pro ahora sabemos qué pasa en cada área, recibimos alertas al instante y podemos revisar grabaciones desde el celular sin depender de nadie.`
- **Nombre / rol:** `María González` · `Administradora`
- **Segundo:** `Carlos Ramírez` · `Jefe de Operaciones`
- **Estrellas:** 5

**CTA banner**
- `¡Simplifica la gestión de tu espacio de trabajo con Vigía Pro hoy mismo!`
- `Contacta con ventas ahora`

**Footer**
- `Síguenos`
- `Encuéntranos` · `ElectroSeguridad S.A.S. · Email: contacto@electroseguridad.com`
- `Mapa de Google` · `Av. Insurgentes Sur 1234, CDMX, México`
- Columnas:
  - `Inicio`: `Nuestro producto` · `Solución y ventajas` · `Precios`
  - `Solución y ventajas`: `Nueva función de IA` · `Producto a medida` · `Monitoreo y capacitación`
  - `Precios`: `Gratis` · `Plan Estándar` · `Plan Empresarial`
- `Copyright © 2026 Todos los derechos reservados`

### 8.2 Solution & Advantage — copia completa en español

**Hero**
- **H1:** `VIGILA TU PROPIEDAD,` / `CAPACITA A TU EQUIPO` / `Y CONTROLA TUS ACCESOS`
- **Body 1:** `**Vigía Pro**: todo desde una plataforma en la nube fácil de usar. Con IA de vanguardia y planes flexibles, Vigía Pro se adapta a las necesidades de tu negocio.`
- **Body 2:** `Mejora tu lugar de trabajo hoy mismo. Prueba Vigía Pro y nota la diferencia.`
- **CTA:** `Obtén el producto ahora`

**Nuestra solución — flujo**
- **Eyebrow:** `Nuestra solución`
- **H2:** `Eleva tu vigilancia a la inteligencia con visión artificial.`
- **Body:** `Revoluciona tus procesos con visión artificial. Nuestra tecnología convierte la videovigilancia tradicional en información accionable y cierra la brecha entre el análisis de oficina y la operación en planta.`
- **Tarjetas:**
  1. `Los ojos de la innovación` — `Convierte la observación pasiva en información útil`
  2. `Traductor de datos` — `Transforma datos visuales en inteligencia accionable`
  3. `Revolución en planta` — `Optimiza operaciones y aumenta la eficiencia`
  4. `El futuro es ahora` — `Entra en la era de la seguridad inteligente`
  5. `Guardián de calidad` — `Detecta fallas antes de que sean problemas`
  6. `La seguridad primero` — `Protección proactiva para tu activo más valioso: tu equipo`

**Apps**
- **Eyebrow:** `Nuestra solución`
- **H2:** `Descarga las apps gratis`
- **Columna 1:** `Apps móviles` → `Apps para iOS` · `Apps para Android`
- **Columna 2:** `Apps para tablet` → `App para MacOS` · `App para Windows`
- **Columna 3:** `Apps de escritorio` → `App de escritorio para MacOS` · `App de escritorio para Windows`

**CTA / Footer:** idénticos a Home.

### 8.3 Pricing — copia completa en español

- **Eyebrow:** `Precios`
- **H1:** `Elige el plan adecuado para tu empresa`

**Plan Gratis**
- `3A  Vigía Pro` · `Plan Gratis`
- `Gratis` + `hasta 2 cámaras`
- **CTA:** `Elegir plan`
- Bullets:
  - `Monitoreo en vivo desde la app.`
  - `Grabación local en tarjeta SD, sin nube incluida`
  - `Este es un plan gratuito para hogares y locales pequeños que quieren empezar a proteger su propiedad`
  - `Las alertas de movimiento son ilimitadas para tus cámaras`
  - `No podrás agregar usuarios adicionales ni activar grabación en la nube.`
  - `Si necesitas monitoreo profesional 24/7, considera el Plan Estándar`

**Plan Estándar**
- `3B  Vigía Pro` · `Plan Estándar`
- `USD 29,75` + `/cámara/ mes`
- **CTA:** `Elegir plan`
- Bullets:
  - `Cámaras y usuarios ilimitados`
  - `Incluye 30 días de grabación en la nube para hasta 8 cámaras`
  - `Cada cámara adicional requiere 1 licencia`
  - `El Plan Estándar te permite agregar hasta 10 usuarios con permisos de visualización`
  - `Para invitar usuarios, debes crear un acceso usando 1 licencia por cada uno`
  - `Una vez creado el acceso, el usuario puede ver el circuito desde cualquier dispositivo autorizado`
  - `Si necesitas más de 10 usuarios o 30 días de grabación, puedes comprar paquetes adicionales`

**Plan Empresarial**
- `3C  Vigía Pro` · `Plan Empresarial`
- `Precio personalizado`
- **CTA:** `Contactar ventas`
- Bullets:
  - `Contacta a nuestro equipo de ventas para un paquete a medida según tus necesidades.`
  - `A medida`

### 8.4 Ajustes de contenido por longitud

| Elemento | EN (car.) | ES (car.) | Delta | Acción |
|---|---|---|---|---|
| H1 hero | 55 | 62 | +13 % | 3 líneas, `max-width:760px` |
| Body hero | 150 | 156 | +4 % | Sin cambios |
| H2 intro | 55 | 62 | +13 % | `max-width:900px` |
| H2 workplace | 36 | 51 | +42 % | `max-width:620px`, permitir 2 líneas |
| H2 displays | 47 | 51 | +9 % | 3 líneas en desktop |
| H2 advantage | 47 | 51 | +9 % | 2 líneas |
| H1 pricing | 38 | 38 | 0 % | Sin cambios |
| Quote testimonio | ~255 | ~245 | −4 % | 5 líneas igual |

> Si un H2 español supera las líneas previstas, **no reducir el font-size**: ampliar el `max-width` del bloque o permitir una línea extra. El layout está calculado con holgura vertical.

---

## 9. Reglas de implementación y QA

1. **No usar frameworks.** HTML5 semántico, CSS modular con custom properties y JS ES6 modules.
2. **Un módulo = un archivo CSS** y un bloque comentado en HTML. No estilos cruzados entre módulos; los compartidos viven en `base.css`.
3. **Navbar/CTA/footer** se repiten en los 3 HTML; el estado activo se marca con `aria-current="page"` y la clase `.is-active`.
4. **Botones:** `<a class="btn btn--primary">` para navegación; `<button>` para acciones (play, tabs, slider). Foco visible `outline: 2px solid #5CC89E; outline-offset: 2px`.
5. **Contraste:** blanco sobre `#488428` cumple AA en texto ≥ 16 px/500; para 14 px usar `#3A6B20` o peso 700. Nunca texto mint sobre blanco.
6. **Imágenes:** `alt` en español, dimensiones explícitas, `object-fit`, sin deformación. Hero con `fetchpriority="high"`; resto `loading="lazy"`.
7. **Animaciones:** solo `opacity` y `transform`; duración 300–500 ms; desactivar con `prefers-reduced-motion`.
8. **Slider de testimonios:** navegable con teclado, `aria-live="polite"` en el cambio, botones con `aria-label`.
9. **Tabs Advantage:** `role="tablist"`, `aria-selected`, panel asociado; el cambio no debe provocar salto de layout.
10. **Vídeo:** modal accesible, cierre con Escape y click en backdrop, foco devuelto al botón play.
11. **Responsive:** probar 1440, 1280, 1024, 768, 390 y 360 px. Sin scroll horizontal.
12. **Rendimiento:** fuentes con `display=swap` y `preconnect`; imágenes < 300 KB cuando sea posible; sin librerías JS externas.
13. **SEO:** `lang="es"`, title y meta description por página, un solo H1, jerarquía H2/H3 correcta, `alt` descriptivos.
14. **Prohibido:** URLs de placeholder, imágenes genéricas de stock no relacionadas, `!important` innecesario, estilos inline salvo variables calculadas.

### Checklist de fidelidad visual

- [ ] Hero Home: tarjeta verde translúcida sobre foto, 3 líneas de H1, cámara visible a la derecha.
- [ ] Feature strip solapada 130 px sobre el hero.
- [ ] Vídeo centrado con marco negro y botón play.
- [ ] Workplace: imagen vertical a la izquierda, caja IA con check.
- [ ] Displays: panel mist con plan card borde verde y mockup laptop+tablet.
- [ ] Advantage: foto oscura, tabs blancas y flujo de 4 pasos con flechas.
- [ ] Testimonios: tarjeta activa con borde verde, inactiva atenuada, flechas verdes.
- [ ] CTA solapada al footer en las 3 páginas.
- [ ] Footer verde con mapa, 3 columnas de enlaces y copyright.
- [ ] Solution: hero en panel mist + flujo 3×2 con flechas en “S”.
- [ ] Pricing: 3 tarjetas, central destacada, misma altura, bullets completos.

---

## 10. Decisiones abiertas (confirmar antes de Fase 2)

1. **Nombre de marca:** se propone `ElectroSeguridad` + `Vigía Pro`. Si se conserva “Wolonote Improver”, solo hay que revertir las cadenas.
2. **Moneda y locale:** se propone USD con formato `USD 29,75`. Confirmar si se usa otra moneda.
3. **Dirección y mapa:** el asset `office-map.png` corresponde a Singapur; para el copy en español se propone CDMX. Habrá que regenerar la captura del mapa con la ubicación real.
4. **Vídeo:** definir URL/archivo final (YouTube, Vimeo o MP4 local).
5. **Redes sociales:** confirmar URLs reales de Facebook, Pinterest, Instagram y X.
6. **Destino de los CTA:** `mailto:ventas@electroseguridad.com`, WhatsApp o formulario. `pricing.js` puede prerrellenar el plan elegido.
7. **Año del copyright:** la referencia dice 2020; se propone actualizarlo a 2026 con JS.
8. **Fotos de producto:** `product-camera.png` y `hero-security.jpg` provienen de la referencia; si se requiere un catálogo real, se sustituyen 1:1 manteniendo proporciones.

---

*Fin del documento. Fase 1 completada sin modificar HTML, CSS ni JS.*
