# FlashMente

> Aplicación web de tarjetas de estudio interactivas con mazos personalizables, modo repaso con giro (*flip*) y seguimiento de dominio por concepto.
> Sitio de referencia: [Quizlet](https://quizlet.com) · [PRD](docs/PRD.md) · [Arquitectura](docs/arquitectura.md) · URL publicada: *(pendiente Sprint 5)*

Proyecto universitario de **Lenguaje de Programación · 2026** (5.º semestre, Ingeniería de Sistemas).
Repositorio: `tarjetas-estudio`.

---

## Descripción

**FlashMente** ayuda a estudiantes a crear, organizar y repasar tarjetas de estudio (*flashcards*) en mazos temáticos etiquetados. Incorpora un modo de estudio sin distracciones inspirado en un cuaderno táctil (*Focus Study*), tarjetas reversibles para autoevaluación activa y seguimiento del nivel de dominio para enfocar el repaso en los conceptos que aún requieren práctica.

---

## Requisitos previos

- Git
- Node.js 24+ (`.nvmrc`)
- Docker Desktop (para PostgreSQL local)
- GitHub CLI (`gh`)

---

## Arranque rápido

1. **Instala las dependencias:**
   ```bash
   npm install
   ```
2. **Crea el archivo de variables de entorno:**
   - Linux / macOS:
     ```bash
     cp .env.example .env
     ```
   - Windows (PowerShell):
     ```powershell
     Copy-Item .env.example .env
     ```
3. **Levanta PostgreSQL con Docker:**
   ```bash
   docker compose up -d --wait
   ```
4. **Aplica las migraciones y carga datos de prueba:**
   ```bash
   npm run migrate
   npm run seed
   ```
5. **Arranca el servidor API y el frontend en modo desarrollo:**
   ```bash
   npm run dev
   ```
   Frontend en **http://localhost:5173** y API en **http://localhost:3000**.

---

## Comandos

| Comando | Qué hace | Cuándo usarlo |
| --- | --- | --- |
| `docker compose up -d --wait` | Levanta PostgreSQL y espera a que esté listo | Antes de trabajar con la base |
| `npm run dev` | API (puerto 3000) y frontend (puerto 5173) con recarga automática | Desarrollo diario |
| `npm run lint` | Revisa estilo y reglas de ESLint | Antes de cada commit |
| `npm run typecheck` | Verifica tipos de TypeScript (`tsc`) | Antes de cada commit |
| `npm test` | Ejecuta las pruebas unitarias (`vitest`) | Durante el desarrollo |
| `npm run test:watch` | Pruebas unitarias en modo observación | Al implementar estructuras y algoritmos |
| `npm run check` | Lint + revisión de tipos + pruebas unitarias | **Obligatorio antes de cada commit** |
| `npm run test:integration` | Pruebas de la API contra PostgreSQL (`app_test`) | Al modificar endpoints o SQL |
| `npm run test:e2e` | Pruebas en navegador real con Playwright | Antes de cerrar cada sprint |
| `npm run migrate` | Aplica las migraciones SQL pendientes | Después de crear una migración o hacer `git pull` |
| `npm run db:reset` | Borra la base local y reaplica migraciones | Si la base local quedó inconsistente |
| `npm run seed` | Carga registros de prueba | Después de `db:reset` |
| `npm run bench` | Ejecuta el benchmark de ordenamiento (H4.3) | Sprint 4 |
| `npm run build` | Compila el frontend para producción en `dist/` | Verificación de build y despliegue |
| `npm start` | Arranca la aplicación en modo producción | Para probar el build |

> Para la primera ejecución de `npm run test:e2e`, instala Chromium con `npx playwright install chromium`.

---

## Estructura del repositorio

```text
.github/                    CI (ci.yml), plantillas de Issues y Pull Requests
clon/                       Sprint 1: recreación en HTML, CSS y JS puro
db/                         Migraciones SQL parametrizadas, init y semillas
docs/                       PRD, reto técnico, arquitectura, seguridad, ADR e ingeniería inversa
scripts/                    Utilidades del backlog del curso
src/                        Screaming architecture (una carpeta por funcionalidad)
  tasks/                    Funcionalidad de ejemplo de la plantilla
  shared/                   Configuración, DB, logger, cliente HTTP, estructuras y algoritmos propios
  app/                      Arranque del servidor Express y punto de entrada web
tests/                      Pruebas unitarias, de integración y E2E
```

---

## Flujo de trabajo

- Nunca hagas `push` directo a `main`; crea una rama nueva por tarea (ejemplo: `feat/sprint-0-prd-inicial`).
- Usa Conventional Commits en inglés (`feat:`, `fix:`, `docs:`, `test:`, `refactor:`, `chore:`).
- Ejecuta `npm run check` antes de hacer commit y push.
- Abre siempre un Pull Request con `gh pr create` completando la sección **Bitácora de IA**.
