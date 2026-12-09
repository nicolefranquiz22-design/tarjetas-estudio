# Arquitectura · FlashMente (Screaming architecture)

**FlashMente** utiliza **screaming architecture** (arquitectura que grita): al abrir `src/` se identifica de inmediato el dominio del producto —mazos (`decks`), tarjetas (`cards`) y etiquetas (`tags`)— en lugar de capas técnicas (`controllers/`, `models/`, `services/`). Cada carpeta de primer nivel encapsula su modelo, SQL, rutas HTTP, cliente y pantalla.

## Estructura de `src/` en FlashMente

```text
src/
├── decks/                  ← Funcionalidad principal: mazos de estudio
│   └── decks.model.ts      tipos estrictos + esquemas Zod (Deck, DeckInput, DeckUpdateInput)
├── cards/                  ← Tarjetas (término, definición y nivel de dominio 0..5)
│   └── cards.model.ts      tipos estrictos + esquemas Zod (Card, CardInput, CardUpdateInput)
├── tags/                   ← Etiquetas y relación N:M con mazos
│   └── tags.model.ts       tipos estrictos + esquemas Zod (Tag, TagInput, DeckTag)
├── tasks/                  ← Ejemplo base de la plantilla (se retira al migrar la API en H5.1)
├── shared/                 ← Código técnico y reutilizable, sin reglas de negocio
│   ├── config.ts  db.ts  logger.ts  http-client.ts  operation-log.ts
│   ├── structures/         estructuras de datos propias (E3): pila, lista, cola, tabla hash
│   └── algorithms/         algoritmos propios (E4): ordenamiento, búsqueda, benchmark
└── app/                    ← Arranque: conecta las funcionalidades
    ├── server.ts           arranca la API y maneja señales (SIGINT, SIGTERM)
    ├── create-app.ts       monta las rutas de cada funcionalidad
    └── web/                index.html, main.ts, styles.css
```

> Evolución prevista en sprints siguientes: `src/sessions/` (modo repaso interactivo), `src/auth/` (registro e inicio de sesión) y `src/reports/` (estadísticas de dominio).

## Reglas arquitectónicas

| Regla | Por qué |
| --- | --- |
| Una carpeta por funcionalidad en inglés y en plural (`decks`, `cards`, `tags`) | La estructura describe el negocio de FlashMente a primera vista |
| Cada funcionalidad define su `*.model.ts` con TypeScript `strict` (sin `any`) y Zod | Una sola fuente de verdad compartida por API, repositorios y frontend |
| Prohibidas en `src/` las carpetas por capa técnica (`controllers`, `models`, `services`, `routes`, `views`, `utils`, `lib`…) | Evita fragmentar una funcionalidad en múltiples directorios |
| `src/shared/` no importa nada de ninguna funcionalidad | Lo técnico no debe acoplarse a reglas de negocio |
| Las funcionalidades no importan `src/app/` | `app/` compone las funcionalidades, nunca al revés |
| Las migraciones SQL viven en `db/migrations/` | PostgreSQL exige un único orden versionado de migraciones |

Estas reglas se verifican automáticamente en `tests/unit/architecture.test.ts` en cada `npm test` y en la integración continua.

## Flujo de capas dentro de cada funcionalidad

```mermaid
flowchart LR
  U[Navegador] -->|HTTP| W[app/web<br/>main.ts]
  W --> V[decks · cards · tags<br/>*.view.ts · *.api.ts]
  V -->|fetch /api| R[decks · cards · tags<br/>*.routes.ts]
  R -->|Zod *.model.ts| P[decks · cards · tags<br/>*.repository.ts]
  P -->|SQL parametrizado| D[(PostgreSQL)]
  R -. usa .-> S[shared/<br/>structures · algorithms · logger]
```
