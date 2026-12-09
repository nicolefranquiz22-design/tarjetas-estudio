# Reto técnico distintivo (H9.1)

**Reto asignado:** Motor de repaso adaptativo (priorización de tarjetas por dominio + deshacer en sesión) y búsqueda/ordenamiento eficiente para grandes mazos en **FlashMente**.

> Estado: diseño inicial definido en Sprint 0. La implementación manual de estructuras (`src/shared/structures/`) y algoritmos (`src/shared/algorithms/`), así como los benchmarks reales, se completarán en las épicas E3, E4 y H9.1.

## El problema

En una aplicación de tarjetas de estudio con cientos o miles de conceptos acumulados durante un semestre:

1. Repasar siempre en orden secuencial o puramente aleatorio desperdicia tiempo en conceptos ya dominados mientras las tarjetas difíciles se olvidan antes del examen.
2. Si el estudiante marca por error *Lo sabía* o *Repasar de nuevo*, necesita deshacer el último paso de forma inmediata y consistente.
3. Buscar un concepto específico o reordenar un mazo grande (hasta 10.000 tarjetas) por término o nivel de dominio no debe bloquear la interfaz.

## Cómo lo resolví

*(Plan de arquitectura técnica a implementar manualmente en E3/E4 y consolidar en H9.1)*:

- **Cola de repaso (`Queue` en `src/shared/structures/queue.ts`):** administra el orden de tarjetas pendientes durante una sesión de estudio. Al iniciar, se encolan primero las tarjetas con menor `mastery_level` o fecha `next_review_at` vencida. Si el estudiante falla una tarjeta, esta vuelve a encolarse para reforzarse antes de cerrar la sesión.
- **Pila de deshacer (`Stack` en `src/shared/structures/stack.ts`):** guarda el estado previo de cada tarjeta evaluada en la sesión para revertir la última calificación en tiempo constante.
- **Tabla hash (`HashTable` en `src/shared/structures/hash-table.ts`):** indexa tarjetas por etiqueta o clave normalizada de término para consultas rápidas sin recorridos lineales repetidos.
- **Ordenamiento y búsqueda propios (`mergeSort` / `quickSort` y `binarySearch` en `src/shared/algorithms/`):** ordenan colecciones de mazos y tarjetas por término, fecha o dominio y ejecutan búsquedas sobre listas ordenadas.

## Complejidad

Complejidad teórica esperada (se validará con `npm run bench` en Sprint 4 / H9.1):

| Operación | Estructura / Algoritmo | Tiempo | Memoria |
| --- | --- | --- | --- |
| Encolar / desencolar tarjeta en repaso | `Queue` | `O(1)` | `O(n)` |
| Deshacer última calificación | `Stack` | `O(1)` | `O(k)` (pasos de sesión) |
| Consulta por índice / etiqueta | `HashTable` | `O(1)` promedio (`O(n)` peor caso) | `O(n)` |
| Ordenar mazos o tarjetas | `mergeSort` / `quickSort` | `O(n log n)` promedio | `O(n)` / `O(log n)` |
| Buscar término en lista ordenada | `binarySearch` | `O(log n)` | `O(1)` |

## Cómo probarlo en vivo

*(Se actualizará con los comandos y capturas exactas al completar H9.1)*:

1. Levantar PostgreSQL y poblar la base con `npm run migrate` y `npm run seed`.
2. Iniciar la aplicación con `npm run dev` y abrir un mazo con múltiples tarjetas.
3. Iniciar el modo repaso, marcar una tarjeta como fallada y comprobar que vuelve a aparecer en la cola; luego usar **Deshacer** para restaurar el estado previo.
4. Ejecutar `npm run bench` y revisar los tiempos de ordenamiento y búsqueda sobre 10.000 registros.
