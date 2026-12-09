# PRD · FlashMente

> Documento de requisitos del producto (Product Requirements Document).
> Completado en el Sprint 0 (historia H0.3). Cada requisito funcional (RF) sirve de base para las historias de usuario del proyecto.

| Campo | Valor |
| --- | --- |
| Producto | FlashMente (`tarjetas-estudio`) |
| Alumno | Nicole Franquiz (`nicolefranquiz22-design`) |
| Proyecto n.º | 12 |
| Sitio de referencia | [Quizlet](https://quizlet.com) |
| Compañero revisor | Vicente Castellon |
| URL desplegada | *(se completa en el Sprint 5)* |

## 1. Problema

Los estudiantes universitarios suelen preparar exámenes releyendo apuntes extensos de forma pasiva, lo que genera baja retención y dificultad para identificar qué conceptos realmente dominan y cuáles olvidan con frecuencia. Aunque existen herramientas de tarjetas digitales como Quizlet, muchas sobrecargan la interfaz con distracciones visuales, limitan funciones esenciales de repaso detrás de suscripciones o dificultan organizar grandes volúmenes de tarjetas propias con un seguimiento claro del progreso.

## 2. Usuarios

- **Usuario principal:** Estudiante universitario (18–25 años) que crea mazos de estudio por materia o parcial, repasa tarjetas en sesiones cortas desde móvil o portátil y necesita saber con rapidez qué conceptos aún debe reforzar.
- **Usuario secundario:** Compañero de estudio o docente que consulta mazos públicos compartidos para repasar temarios comunes de una asignatura.

## 3. Objetivo y métrica de éxito

Ofrecer una aplicación web rápida y enfocada para crear mazos de tarjetas de estudio, practicar con modo repaso interactivo (*flip*) y registrar el nivel de dominio por tarjeta.

**Métricas de éxito del MVP:**
- Un estudiante crea un mazo con sus primeras 5 tarjetas en menos de 90 segundos.
- En el modo repaso, voltear una tarjeta (*flip*) y registrar si se dominó o se falló responde en menos de 100 ms con retroalimentación visual inmediata.
- Al finalizar una sesión, el usuario visualiza su porcentaje de dominio actualizado y puede repetir únicamente las tarjetas pendientes sin retrasos, incluso en bases con 10.000 tarjetas.

## 4. Identidad visual (Cuaderno táctil / Focus Study)

Definición estética base para el clon (Sprint 1) y la interfaz definitiva de los próximos sprints:

| Elemento | Especificación |
| --- | --- |
| Concepto visual | **Cuaderno táctil / Focus Study (estética morada limpia)**: superficie serena, moderna y femenina sin ruido visual, con fichas táctiles sobre fondo lavanda. |
| Fondo principal y tarjetas | Lavanda muy suave `#faf7ff`, tarjetas blanco puro `#ffffff`, bordes lila tenue `#e9d5ff` y sombras violeta suaves (`rgba(126, 34, 206, 0.08)`). |
| Color primario (acento / acción) | Morado ciruela vibrante `#7e22ce` (hover `#6b21a8`) para botones principales, enlaces activos y acentos. |
| Color secundario (detalles / chips) | Rosa malva `#db2777` (texto AA `#9d174d`) sobre fondos rosados claros `#fce7f3` para badges, chips y detalles. |
| Color de éxito (dominio / progreso) | Esmeralda suave `#059669` (texto/botón AA `#047857` / `#065f46`) sobre menta claro `#d1fae5` para tarjetas dominadas y barras de progreso. |
| Texto | Morado carbón oscuro `#2e1065` para texto principal y morado profundo `#581c87` para texto secundario (contraste > 4.5:1 AA/AAA). |
| Tipografía | **Serif** (`Georgia, serif`) para términos, conceptos y títulos de tarjetas; **Sans-serif** del sistema para controles, métricas y metadatos. |
| Navegación | **Barra superior flotante tipo cápsula** (*pill navbar*) con 3 accesos directos (`Mazos`, `Estudiar`, `Crear`), ícono SVG + etiqueta corta y estado activo claro, adaptable a móvil (375 px) y escritorio (1280 px). |
| Interacción táctil | Animación suave de giro 3D (*flip*) al tocar o pulsar `Espacio`, y atajos de teclado para calificar dominio sin levantar las manos. |

## 5. Alcance del MVP e historias principales

Funcionalidades comprometidas para el semestre:

1. **Gestión de usuarios y autenticación:** Registro, inicio de sesión y cierre de sesión para que cada estudiante conserve sus mazos y progreso.
2. **Gestión de mazos (CRUD):** Crear, editar, listar, buscar, ordenar y eliminar mazos de estudio con título, descripción y visibilidad (privado/público).
3. **Gestión de tarjetas (CRUD):** Agregar, editar y eliminar tarjetas dentro de un mazo con término (frente), definición (reverso) y pista opcional.
4. **Etiquetas y filtrado:** Asociar múltiples etiquetas a los mazos (`tags` / `deck_tags`) y filtrar rápidamente por materia o tema.
5. **Modo repaso interactivo (*flip*):** Sesión de estudio tarjeta a tarjeta con animación de giro, barajado, calificación (*Lo sabía* / *Repasar de nuevo*), cola de reintento para tarjetas falladas y acción de deshacer último paso.
6. **Seguimiento de dominio y progreso:** Registro persistente del nivel de dominio (`mastery_level` de 0 a 5), conteo de repasos, aciertos y resumen de progreso por mazo.
7. **Rendimiento y búsqueda a escala:** Ordenamiento y búsqueda propios sobre mazos y tarjetas para responder con fluidez hasta 10.000 registros.

### Historias de usuario principales

- **HU-01 (Crear y organizar mazos):** Como estudiante, quiero crear mazos con título, descripción y etiquetas para separar mis tarjetas por asignatura o examen.
- **HU-02 (Administrar tarjetas):** Como estudiante, quiero añadir, editar y eliminar tarjetas con término, definición y pista dentro de un mazo para mantener mi temario actualizado.
- **HU-03 (Modo repaso con giro):** Como estudiante, quiero estudiar un mazo volteando cada tarjeta con clic o teclado y marcar si recordé la respuesta para practicar de forma activa.
- **HU-04 (Reencolado y deshacer en sesión):** Como estudiante, quiero que las tarjetas que fallo vuelvan a aparecer durante la sesión y poder deshacer mi última calificación si presioné el botón equivocado.
- **HU-05 (Seguimiento de dominio):** Como estudiante, quiero ver mi nivel de dominio por tarjeta y porcentaje de avance por mazo para priorizar los temas más débiles antes de un examen.
- **HU-06 (Búsqueda y ordenamiento rápido):** Como estudiante, quiero buscar tarjetas por término y ordenar mazos por nombre, fecha o dominio sin que la interfaz se congele.

### Historias de Usuario (HS) por Sprint

Seguimiento de historias del curso adaptadas a **FlashMente**:

#### Sprint 0 — Inicialización y PRD
- [ ] **H0.1 · Curso de Platzi y examen:** Completar el curso de Programación Básica de Platzi, aprobar su examen y enlazar el certificado en el README.
- [x] **H0.2 · Repositorio y GitHub Project:** Repositorio `tarjetas-estudio` creado desde la plantilla, `README.md` de FlashMente actualizado, `package.json` y `docker-compose.yml` configurados e Issues/Milestones iniciales listos.
- [x] **H0.3 · PRD de mi producto:** Documento `docs/PRD.md` completado con problema, identidad visual (*Cuaderno táctil / Focus Study*), alcance del MVP, historias y modelo de datos de 5 tablas para PostgreSQL.

#### Sprint 1 — Ingeniería inversa y clon táctil
- [x] **H1.1 · Análisis del sitio de referencia:** Analizar Quizlet con DevTools y documentar al menos 10 hallazgos y capturas en `docs/ingenieria-inversa.md`.
- [x] **H1.2 · Recrear 3 pantallas clave:** Construir inicio, listado de mazos y vista de estudio/detalle de FlashMente en `clon/` (HTML, CSS y JS puro, *responsive* en 375 px y 1280 px).
- [x] **H1.3 · Tres mejoras al original:** Detectar y corregir 3 problemas de accesibilidad, rendimiento o UX frente al sitio original con evidencia Lighthouse antes y después.

#### Sprint 2 — Arquitectura, TypeScript y PostgreSQL
- [ ] **H2.1 · Screaming architecture:** Organizar `src/` por funcionalidades de FlashMente (`decks`, `cards`, `tags`, `sessions`, `auth`, `reports`), actualizar `docs/arquitectura.md` y mantener `architecture.test.ts` en verde.
- [ ] **H2.2 · Configuración por entorno y modo DEBUG:** Gestionar variables en `.env` y logs condicionales de depuración activos solo en desarrollo.
- [ ] **H2.3 · Build de producción:** Generar y verificar el empaquetado de producción en `dist/` con Vite en la integración continua.
- [ ] **H2.4 · TypeScript estricto y tipos compartidos:** Definir contratos tipados con Zod en `*.model.ts` en modo `strict` y sin `any`.
- [ ] **H5.1 · API REST de mi entidad principal:** Implementar los endpoints CRUD de mazos/tarjetas en Express con validación Zod y pruebas de integración.
- [x] **H10.1 · Modelo entidad-relación:** Validar y aprobar el modelo de 5 tablas con relación muchos a muchos (`users`, `decks`, `cards`, `tags`, `deck_tags`) en `docs/PRD.md`.
- [ ] **H10.2 · Migraciones SQL versionadas:** Crear las migraciones SQL en `db/migrations/` con claves primarias/foráneas, `NOT NULL`, `UNIQUE` y `CHECK` verificadas con `npm run db:reset`.
- [ ] **H10.3 · Datos semilla (10.000 registros):** Implementar un script reproducible en `db/seed.ts` para cargar 10.000 registros de prueba en PostgreSQL.

### Funcionalidades → carpetas de `src/` (screaming architecture)

Cada funcionalidad del alcance vive en su propia carpeta en `src/`, con su `*.model.ts`, `*.repository.ts`, `*.routes.ts`, `*.api.ts` y `*.view.ts`:

| Funcionalidad | Carpeta |
| --- | --- |
| Autenticación y usuarios | `src/auth` |
| Mazos de estudio | `src/decks` |
| Tarjetas (frente/reverso y dominio) | `src/cards` |
| Etiquetas y asociación con mazos | `src/tags` |
| Modo repaso / sesiones interactivas | `src/sessions` |
| Progreso y estadísticas de dominio | `src/reports` |

## 6. Fuera de alcance

- Generación automática de tarjetas mediante IA o escaneo OCR de apuntes.
- Juegos multijugador en tiempo real (tipo *Quizlet Live*) y chats sociales.
- Aplicaciones móviles nativas (iOS / Android); el MVP es web *responsive*.
- Carga de audio, video o archivos pesados embebidos en tarjetas.
- Pagos, planes de suscripción o importación masiva desde formatos propietarios de terceros.

## 7. Requisitos funcionales

| ID | Requisito | Prioridad |
| --- | --- | --- |
| RF-01 | Registrar usuarios e iniciar/cerrar sesión con contraseñas cifradas (hash). | Alta |
| RF-02 | Crear, consultar, editar y eliminar mazos de estudio asociados al usuario autenticado. | Alta |
| RF-03 | Crear, consultar, editar y eliminar tarjetas (término, definición y pista opcional) dentro de un mazo. | Alta |
| RF-04 | Crear etiquetas y asociar múltiples etiquetas a un mazo para filtrar el listado. | Media |
| RF-05 | Ejecutar sesiones de modo repaso con giro (*flip*), navegación por teclado y calificación de dominio por tarjeta. | Alta |
| RF-06 | Reencolar automáticamente las tarjetas falladas en la sesión actual y permitir deshacer la última evaluación. | Media |
| RF-07 | Actualizar y mostrar el nivel de dominio (`mastery_level`, aciertos, repasos y próxima revisión) por tarjeta y mazo. | Alta |
| RF-08 | Buscar y ordenar mazos/tarjetas usando algoritmos y estructuras propios sobre conjuntos grandes de datos. | Media |

## 8. Requisitos no funcionales

- *Responsive*, móvil primero (probado en 375 px y 1280 px).
- Lighthouse ≥ 90 en Accesibilidad y Buenas prácticas.
- Contraste AA verificado en la paleta morada (`#faf7ff`, `#7e22ce`, `#db2777` / `#9d174d`, `#059669` / `#047857` y texto `#2e1065` / `#581c87`).
- 0 errores en la consola del navegador.
- Consultas SQL escritas a mano y parametrizadas (`$1`, `$2`) en PostgreSQL, sin ORM.
- Validación de toda entrada HTTP con Zod y códigos de estado apropiados.
- Funciona con 10.000 registros sin congelar la interfaz.

## 9. Modelo de datos

Esquema relacional de 5 tablas para PostgreSQL (`users`, `decks`, `cards`, `tags` y `deck_tags`) con `decks` como entidad principal y la relación muchos a muchos (N:M) entre `decks` y `tags` resuelta mediante `deck_tags`.

```mermaid
erDiagram
  users ||--o{ decks : creates
  decks ||--o{ cards : contains
  decks ||--o{ deck_tags : categorized_by
  tags ||--o{ deck_tags : labels

  users {
    serial id PK
    text email UK
    text name
    timestamptz created_at
  }

  decks {
    serial id PK
    int user_id FK
    text title
    text subject
    text description
    text status
    int cards_count
    timestamptz created_at
  }

  cards {
    serial id PK
    int deck_id FK
    text term
    text definition
    smallint mastery_level
    timestamptz created_at
  }

  tags {
    serial id PK
    text name UK
    text color
  }

  deck_tags {
    int deck_id PK,FK
    int tag_id PK,FK
  }
```

### Restricciones clave en PostgreSQL

- `users`: `id SERIAL PRIMARY KEY`, `email TEXT UNIQUE NOT NULL`, `name TEXT NOT NULL`, `created_at TIMESTAMPTZ NOT NULL DEFAULT now()`.
- `decks` *(entidad principal)*: `id SERIAL PRIMARY KEY`, `user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE`, `title TEXT NOT NULL`, `subject TEXT NOT NULL`, `description TEXT NOT NULL DEFAULT ''`, `status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('draft', 'active', 'mastered', 'archived'))`, `cards_count INTEGER NOT NULL DEFAULT 0 CHECK (cards_count >= 0)`, `created_at TIMESTAMPTZ NOT NULL DEFAULT now()`.
- `cards`: `id SERIAL PRIMARY KEY`, `deck_id INTEGER NOT NULL REFERENCES decks(id) ON DELETE CASCADE`, `term TEXT NOT NULL`, `definition TEXT NOT NULL`, `mastery_level SMALLINT NOT NULL DEFAULT 0 CHECK (mastery_level BETWEEN 0 AND 5)`, `created_at TIMESTAMPTZ NOT NULL DEFAULT now()`.
- `tags`: `id SERIAL PRIMARY KEY`, `name TEXT UNIQUE NOT NULL`, `color TEXT NOT NULL DEFAULT '#7e22ce'`.
- `deck_tags` *(relación N:M)*: `PRIMARY KEY (deck_id, tag_id)`, `deck_id INTEGER NOT NULL REFERENCES decks(id) ON DELETE CASCADE`, `tag_id INTEGER NOT NULL REFERENCES tags(id) ON DELETE CASCADE`.

> Nota de evolución: si en sprints avanzados se requiere historial detallado por sesión (duración y fecha de cada práctica), se puede incorporar una tabla adicional `study_sessions` mediante una migración nueva.

## 10. Reto técnico distintivo

Motor de repaso adaptativo y gestión eficiente de grandes volúmenes de tarjetas (ver [docs/reto.md](reto.md)):

- **Cola de repaso adaptativa (`Queue`)**: prioriza tarjetas con menor `mastery_level` o `next_review_at` vencido y reencola en la misma sesión las respuestas falladas.
- **Historial de deshacer (`Stack`)**: permite revertir la última calificación durante el modo repaso sin corromper contadores ni dominio.
- **Indexación y búsqueda rápida (`HashTable`, `mergeSort` / `quickSort`, `binarySearch`)**: permite filtrar por etiqueta y buscar términos en mazos con hasta 10.000 tarjetas con tiempos de respuesta estables.

## 11. Riesgos y preguntas abiertas

- **Accesibilidad de la animación *flip*:** garantizar soporte para `prefers-reduced-motion` y lectores de pantalla al voltear tarjetas.
- **Consistencia del dominio ante recargas:** decidir si cada calificación en modo repaso persiste inmediatamente vía `PATCH /api/cards/:id/review` o se sincroniza en lote con respaldo local ante cierres inesperados.
- **Diseño de intervalos de repaso:** definir en el Sprint 3 la tabla exacta de intervalos de `next_review_at` según `mastery_level` (0 a 5).
- **Contraste de la paleta:** validar con Lighthouse que todos los textos y botones sobre `#faf7ff`, `#ffffff`, `#fce7f3` y `#d1fae5` mantengan contraste AA (≥ 4.5:1).
