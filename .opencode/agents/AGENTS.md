# Arquitectura y Reglas del Proyecto (Landing Page Seguridad Electrónica)

## 1. Stack Tecnológico Estricto
- **HTML5 Semántico**, **CSS3 Modular** (Variables CSS / Custom Properties, Flexbox, Grid) y **JavaScript Vanilla (ES6+ Modules)**.
- Prohibido usar frameworks pesados (React, Vue, Tailwind CDN) a menos que se solicite explícitamente.

## 2. Arquitectura Escalable y Modular
El proyecto debe permitir agregar nuevas secciones o módulos (ej. calculadoras de cotización, catálogos de cámaras, formularios) sin romper lo existente:
- `/index.html` -> Contenedor principal con secciones claramente delimitadas por comentarios `<!-- MODULE: NOMBRE -->`.
- `/css/tokens.css` -> Paleta de colores, tipografías, espaciados y sombras extraídas exactamente del diseño.
- `/css/base.css` -> Reset, tipografía base y utilidades reutilizables.
- `/css/modules/` -> Un archivo CSS independiente por cada sección (ej. `hero.css`, `services.css`, `cctv-plans.css`, `footer.css`).
- `/js/main.js` -> Punto de entrada que inicializa módulos dinámicamente.
- `/js/modules/` -> Lógica aislada por componente (ej. `navbar.js`, `modal-quote.js`, `animations.js`).
- `/assets/images/` -> Todas las imágenes locales optimizadas y nombradas semánticamente.

## 3. Reglas de Imágenes e Iconos
- **Cero URLs rotas o placeholders genéricos** (prohibido `https://placeholder.com`).
- Extraer o descargar las imágenes reales de alta calidad acordes a seguridad electrónica (cámaras CCTV, paneles de alarma, sensores, control de acceso biométrico, central de monitoreo).
- Para iconos UI, usar **SVG inline limpios** o Lucide/Heroicons en formato SVG local.

## 4. Política de Modelos Gratuitos (OpenCode)
- Antes de delegar tareas, verificar los modelos gratuitos activos mediante `/models` (priorizar `deepseek-v4.1-flash-free`, `glm-5.3-flash-free`, `beam-free` o `nemotron-3.5-super-vl-free` para revisión visual).
- Si un modelo gratuito alcanza su límite de tasa (*rate limit*), conmutar inmediatamente al siguiente modelo `-free` disponible en OpenCode Console sin detener el flujo.
