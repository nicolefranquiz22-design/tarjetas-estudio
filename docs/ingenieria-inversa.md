# Ingeniería inversa · Quizlet (`https://quizlet.com/latest`)

> Historia H1.1 y H1.3 · Sprint 1 · Producto propio: **FlashMente** (`clon/`).
> Auditoría realizada con DevTools del navegador sobre `https://quizlet.com/latest` y comparación directa con nuestra recreación propia en HTML, CSS y JavaScript puro.

---

## 1. Estructura y sistema de diseño (Elements + Styles)

Al inspeccionar el DOM de `https://quizlet.com/latest` con la pestaña **Elementos** y **Estilos**:

- **Framework y árbol DOM:** Quizlet corre sobre **Next.js** (se observa el bloque `<script id="__NEXT_DATA__" type="application/json">` y `<script id="__ICON_DATA__">` con estado hidratado en el cliente). El cuerpo principal se envuelve en contenedores genéricos (`<div class="site">`) y clases utilitarias (`body.flex-sidebar.globalnavredesign-background.theme-night`).
- **Sobrecarga de navegación y ruido promocional:** En escritorio, la barra lateral izquierda acumula **11+ enlaces** (*Inicio, Grupos de estudio, Juegos, Notificaciones, Fichas, Actividades, Clases, Carpetas, Pruebas de práctica, Soluciones de expertos, Nueva carpeta*), sumado a un banner superior promocional (*"DÍA DEL RÉCORD MUNDIAL"*) y un botón amarillo prominente de suscripción (*"Suscríbete"*).
- **Inyección de scripts publicitarios en el DOM:** Directamente dentro de `<body>` se inyectan múltiples scripts de subasta y anuncios con `data-nscript="afterInteractive"`: Google Publisher Tag (`securepubads.g.doubleclick.net/tag/js/gpt.js`), Prebid (`prebid-default-1df8a990b1.js`), Amazon Ads (`c.amazon-adsystem.com/aax2/apstag.js`) y Assertive Yield (`ay.delivery/client-v2.js`), además de `<iframe>` ocultos (`__gppLocator`) y nodos de rastreo de 1×1 px.
- **Consola con alto volumen de errores/advertencias:** Durante la inspección en DevTools se observan entre **8 y 90 errores** y más de **1.200 advertencias** en consola por scripts de terceros, políticas y deprecaciones.

| Elemento | Quizlet (`theme-night` observado) | FlashMente (`clon/`, marca propia) |
| --- | --- | --- |
| Color principal (acción) | Azul índigo `#4255FF` + amarillo suscripción | Morado ciruela `#7e22ce` (hover `#6b21a8`) |
| Color de fondo | Azul marino oscuro `var(--gray100-twilight900)` | Lavanda muy suave `#faf7ff` |
| Superficie de tarjetas | Azul pizarra `#2E3856` (`--white-badge-background-transparent`) | Blanco puro `#ffffff` con borde lila `#e9d5ff` |
| Acento secundario / éxito | Rojo coral `--cherry-400-sherbert-500` (`#DA4543`) | Rosa malva `#db2777` / `#9d174d` sobre `#fce7f3` y esmeralda `#059669` / `#047857` sobre `#d1fae5` |
| Tipografía de títulos | Sans-serif geométrica web (fuentes externas descargadas) | Serif del sistema (`Georgia, serif`) para títulos y conceptos |
| Tipografía de controles | Sans-serif web | Sans-serif nativa (`system-ui, sans-serif`), 0 fuentes externas |
| Navegación | Barra lateral densa (11+ ítems) + barra superior + banner | Barra flotante tipo cápsula con 3 accesos (`Mazos`, `Estudiar`, `Crear`) |

![Inspección del DOM, scripts publicitarios y tokens CSS de Quizlet en DevTools](capturas/02-quizlet-network.png)

---

## 2. Red y peso de carga (Network / Red)

En la pestaña **Red (Network)** de DevTools durante la carga inicial de `https://quizlet.com/latest`:

- **Volumen de solicitudes y transferencia:** La página dispara **115 solicitudes HTTP**, transfiere **4,3 MB** por red y procesa **11,8 MB de recursos** descomprimidos, tardando **4,44 s** en finalizar.
- **Predominio de telemetría y rastreadores:** Gran parte del tráfico visible corresponde a llamadas `fetch` y `script` de analítica, seguimiento y monitoreo de errores (`collect?v=2&tid=G-...`, `ga-audiences`, `rollbar.min.js`, `events.js`, `op.js`, `sdk-auth-signature`), muchas quedando pendientes o reintentando en segundo plano.
- **Contraste con FlashMente (`clon/`):** Nuestra recreación carga solo 3 archivos locales (`index.html`, `styles.css`, `app.js`) con íconos SVG inline y sin fuentes externas ni rastreadores, eliminando el 100 % de las peticiones de terceros.

![Pestaña Red de DevTools en Quizlet mostrando 115 solicitudes, 4,3 MB transferidos y telemetría](capturas/03-quizlet-application.png)

---

## 3. Estado y almacenamiento en el navegador (Application / Aplicación)

En la pestaña **Aplicación → Almacenamiento** sobre `https://quizlet.com/`:

- **Múltiples mecanismos de persistencia simultáneos:** Quizlet combina **IndexedDB** (`14,0 kB` activos en la captura), **Local Storage**, **Session Storage**, **Cookies** (incluyendo contexto de cookies de terceros), **Cache Storage** y **Service Workers** registrados en segundo plano.
- **Interferencia en auditorías:** El uso acumulado de datos persistentes en IndexedDB incluso genera una advertencia directa en Lighthouse indicando que los datos almacenados pueden afectar el rendimiento de carga.
- **Estado en FlashMente (`clon/`):** Gestionamos el estado de forma transparente y minimalista usando únicamente una clave en `localStorage` (`flashmente_decks_v1`) para los mazos y el dominio de tarjetas, y el parámetro de URL `?deck=<id>` en `estudio.html` para abrir directamente cualquier mazo sin cookies ni rastreo.

![Pestaña Aplicación de DevTools en Quizlet mostrando IndexedDB, Cookies y almacenamiento del sitio](capturas/01-quizlet-elements.png)

---

## 4. Rendimiento, accesibilidad y Lighthouse (Antes vs. Después)

Auditoría ejecutada con **Lighthouse (móvil)** sobre `https://quizlet.com/latest` (Antes) frente a **FlashMente** servido localmente desde `clon/` en `http://localhost:3000/` (Después):

| Métrica Lighthouse | Quizlet (Antes) | FlashMente (Después) | Mejora |
| --- | --- | --- | --- |
| **Rendimiento** | 48 | **100** | **+52** |
| **Accesibilidad** | 95 | **100** | **+5** |
| **Prácticas recomendadas** | 54 | **100** | **+46** |
| **SEO** | 100 | **100** | **0 (mantenido en 100)** |

### Evidencia visual de auditorías y versión móvil (375 px)

![Auditoría Lighthouse de Quizlet: Rendimiento 48, Accesibilidad 95, Prácticas recomendadas 54, SEO 100](capturas/04-lighthouse-original.png)

![Vista móvil de FlashMente en ~375 px con consola limpia sin errores](capturas/05-clon-movil.png)

![Auditoría Lighthouse de FlashMente: 100 en Rendimiento, Accesibilidad, Prácticas recomendadas y SEO](capturas/06-lighthouse-clon.png)

---

## 5. Resumen de hallazgos con DevTools (H1.1)

| # | Categoría | Hallazgo observado en Quizlet | Evidencia |
| --- | --- | --- | --- |
| 1 | Estructura | Aplicación construida en Next.js con estado embebido en `<script id="__NEXT_DATA__">` e íconos en `__ICON_DATA__`. | `capturas/02-quizlet-network.png` |
| 2 | Estructura | Inyección de al menos 4 SDKs publicitarios (`gpt.js`, `prebid`, `apstag.js`, `ay.delivery`) e `<iframe>` oculto `__gppLocator` en `<body>`. | `capturas/02-quizlet-network.png` |
| 3 | Sistema de diseño | Tema oscuro basado en tokens CSS (`--gray100-twilight900`, `--white-badge-background-transparent: #2E3856`) y fuentes externas descargadas. | `capturas/02-quizlet-network.png` |
| 4 | UX / Navegación | Barra lateral sobrecargada con 11+ enlaces, banner superior de evento (*Día del Récord Mundial*) y botón amarillo *"Suscríbete"* ocupando protagonismo en móvil. | `capturas/01-quizlet-elements.png`, `capturas/04-lighthouse-original.png` |
| 5 | Consola | Alto volumen de errores y advertencias en consola (hasta 90 errores y 1.248–2.387 advertencias) durante una navegación normal. | `capturas/01-quizlet-elements.png`, `capturas/02-quizlet-network.png` |
| 6 | Red | La carga inicial realiza **115 solicitudes**, transfiere **4,3 MB** y descomprime **11,8 MB** de recursos en **4,44 s**. | `capturas/03-quizlet-application.png` |
| 7 | Red | Docenas de peticiones `fetch` de analítica y rastreo (`collect?`, `ga-audiences`, `rollbar.min.js`, `events.js`) ejecutándose en segundo plano. | `capturas/03-quizlet-application.png` |
| 8 | Estado | Persistencia distribuida en **IndexedDB** (`14,0 kB`), Cookies, Local Storage, Session Storage y Service Workers activos. | `capturas/01-quizlet-elements.png` |
| 9 | Lighthouse | **Rendimiento 48** penalizado por JavaScript pesado de terceros, scripts publicitarios y carga de recursos de más de 11 MB. | `capturas/04-lighthouse-original.png` |
| 10 | Lighthouse | **Prácticas recomendadas 54** afectadas por errores de consola, scripts y cookies de terceros e inspecciones de seguridad del navegador. | `capturas/04-lighthouse-original.png` |
| 11 | Lighthouse | **Accesibilidad 95** con margen de mejora en semántica de regiones, controles interactivos y limpieza visual en pantallas pequeñas (~377 px). | `capturas/04-lighthouse-original.png` |
| 12 | Comparación móvil | En FlashMente (`clon/`), la vista móvil (~375 px) presenta **0 errores en consola**, navegación en cápsula de 3 opciones y **100/100/100/100** en Lighthouse. | `capturas/05-clon-movil.png`, `capturas/06-lighthouse-clon.png` |

---

## 6. Tres mejoras al sitio original implementadas en FlashMente (H1.3)

1. **Rendimiento extremo sin rastreadores ni scripts pesados (`48 → 100`, `+52`):**
   Se eliminaron por completo frameworks pesados, fuentes externas, scripts publicitarios (`doubleclick`, `prebid`, `amazon-adsystem`) y llamadas de telemetría. `clon/` funciona con HTML, CSS y JS vanilla ligeros, íconos SVG inline y favicon SVG embebido, logrando carga instantánea y **100 en Rendimiento** y **100 en Prácticas recomendadas** (`+46` sobre los 54 de Quizlet).
2. **Accesibilidad semántica y contraste AA/AAA verificado en paleta morada (`95 → 100`, `+5`):**
   Se construyó una estética propia en tonos morados (`#faf7ff`, `#ffffff`, `#e9d5ff`, primario `#7e22ce`, detalles `#db2777` / `#9d174d` sobre `#fce7f3`, éxito `#059669` / `#047857` sobre `#d1fae5` y texto `#2e1065` / `#581c87`) verificando cada par de color por encima de **4.5:1** (hasta **14.38:1**). Además se añadieron enlace *Saltar al contenido*, landmarks semánticos (`header`, `nav`, `main`, `footer`), `aria-current="page"`, `aria-pressed`, `role="progressbar"`, `aria-live="polite"` para el Toast y soporte completo de `prefers-reduced-motion` y atajos de teclado (`Espacio`, `←`/`→`, `1`, `2`).
3. **Responsividad real a 375 px sin banners ni muros de suscripción (`0 errores en consola`):**
   Mientras Quizlet ocupa gran parte de la pantalla móvil con un banner promocional superior, botón *"Suscríbete"* y tarjetas de campañas sociales antes de llegar al estudio real, **FlashMente** aplica la regla *Nombra, recorta y marca*: una barra flotante tipo cápsula con 3 accesos claros (`Mazos`, `Estudiar`, `Crear`), áreas táctiles mínimas de 44×44 px, cero desbordamiento horizontal a 375 px y acceso directo a buscar, estudiar con giro 3D *flip* y crear mazos sin paywalls ni distracciones.
