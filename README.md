# Vigilia Security — Landing de Seguridad Electrónica

[Español](#-español) · [English](#-english)

---

## 🇪🇸 Español

### Qué es

**Vigilia Security** es una landing page de demostración para una empresa de **seguridad electrónica**: videovigilancia CCTV con IA, alarmas, control de acceso y centro de monitoreo 24/7, todo unificado en una plataforma cloud.

El diseño replica visualmente una referencia de producto SaaS (paleta verde `#488428`, tipografía Roboto, tarjetas flotantes, franjas claras y oscuras) y adapta el contenido al sector de la seguridad, manteniendo la jerarquía, los espaciados y las proporciones originales.

### ¿A quién va dirigido?

- **Empresas y corporaciones** con varias sedes que necesitan visibilidad centralizada.
- **Industriales y plantas de producción** que requieren control remoto, detección temprana y analítica.
- **Comercios y locales** que buscan disuasión, alarmas y acceso controlado.
- **Responsables de seguridad e IT** que quieren una sola plataforma en lugar de sistemas aislados.
- **Integradores e instaladores** que necesitan un escaparate claro para presentar planes y servicios.

### Capturas

| Hero | Home completa |
|---|---|
| ![Hero de Vigilia Security](docs/screenshots/hero.png) | ![Página Home completa](docs/screenshots/home.png) |

| Soluciones y ventajas | Precios |
|---|---|
| ![Soluciones y ventajas](docs/screenshots/soluciones.png) | ![Planes y precios](docs/screenshots/precios.png) |

### Demo en vídeo

[Texto para publicar en X](X/contenido-x.md) · [Vídeo MP4](X/landing-demo.mp4) · [GIF 1:1](X/landing-demo-square.gif) · [Portada](X/landing-portada.png)

### Funcionalidades

- **3 páginas**: Home, Soluciones y ventajas, Precios.
- **Menú móvil** con hamburguesa y estado activo.
- **Modales** de cotización (con selector visual de servicios) y de vídeo.
- **Pestañas** Oficina / Fábrica en la sección de ventajas.
- **Slider** de testimonios con navegación.
- **Conmutador mensual/anual** en la página de precios.
- **Animaciones suaves** de entrada al hacer scroll (`IntersectionObserver`), con respeto a `prefers-reduced-motion`.
- **100 % responsive**: verificado en 1440 px y 390 px sin desbordamiento horizontal.

### Estructura

```
index.html · solution.html · pricing.html
css/tokens.css            → paleta, tipografía y espaciados
css/base.css              → reset y utilidades
css/modules/*.css         → un archivo por sección
js/main.js                → punto de entrada
js/modules/*.js           → navbar, animaciones, modales, pestañas/slider/precios
assets/images/            → imágenes locales reales
docs/screenshots/         → capturas profesionales
X/                        → vídeo, portada, GIF y texto para publicar
```

Añadir un módulo es tan simple como crear su bloque HTML con `<!-- MODULE: NOMBRE -->`, su CSS en `css/modules/` y su JS en `js/modules/`.

### Ejecutar en local

```powershell
node _ref/serve.js
# http://localhost:4173/index.html
```

### Despliegue en GitHub Pages

El repositorio incluye `.github/workflows/deploy.yml`. Para publicarlo:

1. Sube el proyecto a un repositorio de GitHub.
2. En **Settings → Pages**, selecciona **Source: GitHub Actions**.
3. Cada `push` a `main` despliega automáticamente.
4. La URL del sitio publicado es **https://jon-torlen.github.io/vigilia-security/**.

### Créditos

Diseño y desarrollo por **[Jonathan Toro](https://jon-torlen.github.io/)**.

---

## 🇬🇧 English

### What it is

**Vigilia Security** is a demo landing page for an **electronic security** company: AI-powered CCTV, alarms, access control and a 24/7 monitoring center, all unified in a single cloud platform.

The design visually replicates a SaaS product reference (green palette `#488428`, Roboto typography, floating cards, light and dark bands) and adapts the copy to the security industry while preserving the original hierarchy, spacing and proportions.

### Who is it for?

- **Companies and corporations** with multiple sites that need centralized visibility.
- **Industrial plants and factories** that require remote control, early detection and analytics.
- **Retail businesses and premises** looking for deterrence, alarms and access control.
- **Security and IT managers** who want one platform instead of isolated systems.
- **Integrators and installers** who need a clear showcase for plans and services.

### Screenshots

| Hero | Full Home page |
|---|---|
| ![Vigilia Security hero](docs/screenshots/hero.png) | ![Full home page](docs/screenshots/home.png) |

| Solutions & advantages | Pricing |
|---|---|
| ![Solutions and advantages](docs/screenshots/soluciones.png) | ![Plans and pricing](docs/screenshots/precios.png) |

### Video demo

[X post copy](X/contenido-x.md) · [MP4 video](X/landing-demo.mp4) · [1:1 GIF](X/landing-demo-square.gif) · [Cover](X/landing-portada.png)

### Features

- **3 pages**: Home, Solutions & Advantages, Pricing.
- **Mobile menu** with hamburger toggle and active state.
- **Modals** for quotes (with visual service picker) and video.
- **Tabs** Office / Factory in the advantages section.
- **Testimonial slider** with previous/next controls.
- **Monthly/yearly billing toggle** on the pricing page.
- **Smooth scroll-reveal animations** (`IntersectionObserver`), respecting `prefers-reduced-motion`.
- **Fully responsive**: verified at 1440 px and 390 px with no horizontal overflow.

### Structure

```
index.html · solution.html · pricing.html
css/tokens.css            → palette, typography and spacing
css/base.css              → reset and utilities
css/modules/*.css         → one file per section
js/main.js                → entry point
js/modules/*.js           → navbar, animations, modals, tabs/slider/pricing
assets/images/            → real local images
docs/screenshots/         → professional screenshots
X/                        → video, cover, GIF and X post copy
```

Adding a module is as simple as adding its HTML block with `<!-- MODULE: NAME -->`, its CSS in `css/modules/` and its JS in `js/modules/`.

### Run locally

```powershell
node _ref/serve.js
# http://localhost:4173/index.html
```

### GitHub Pages deployment

The repo includes `.github/workflows/deploy.yml`. To publish:

1. Push the project to a GitHub repository.
2. In **Settings → Pages**, set **Source: GitHub Actions**.
3. Every push to `main` deploys automatically.
4. Published site: **https://jon-torlen.github.io/vigilia-security/**.

### Credits

Designed and built by **[Jonathan Toro](https://jon-torlen.github.io/)**.
