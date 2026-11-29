## Comprobaciones E01
- Datos de muestra: se muestra la incidencia de Joan García
- Tabla vacía: se muestra "No hi ha incidències"
- Título `<b>prova</b>`: se muestra como texto
- `npm run build`: compila sin errores
- `npm run preview`: la tabla se ve bien

## Comprobaciones E02

- Listado, detalle y vuelta: funciona y se ven todos los datos
- Atrás y adelante: funciona sin problema
- Recarga del detalle: se sigue viendo el detalle
- URL del detalle en otra pestaña: se ve correctamente
- ID inexistente: muestra el mensaje de error
- Ruta inexistente: muestra el mensaje de error
- `npm run build` y `npm run preview`:  funciona perfectamente sin ningun error y se actualiza

## Comprobaciones E03

- crea la incidencia y muestra su detalle y todo
- muestra los 3 errores cuando no pongo datos
- Campos solo con espacios: se rechazan y no me deja guardar basicamente
- Edición se guardan los cambios y se conservan el ID y la fecha.
- Cancelar: no guarda los cambioss
- Error al editar: se muestra el mensaje de error
- Pasar de editar a nueva: el formulario sale vacío del tiron
- Editar una incidencia: no cambia las demás, ninguna
- `npm run build` y `npm run preview`: Funciona todo perfectamentee

## Comprobaciones E04

- Eliminar: la incidencia desaparece del listado
- Eliminar y cancelar: la incidencia se conserva
- Crear dos incidencias y eliminar una: solo se borra esa
- Cambiar de pantalla y eliminar: la confirmación sale una sola vez
- Filtro Tots, obert, en procés y tancat: muestra solo las incidencias de cada estado
- Estado sin incidencias: muestra "Cap incidència amb l'estat" y no el mensaje de lista vacía
- Editar una incidencia del filtro cambiándole el estado: deja de aparecer en ese filtro
- Eliminar con el filtro activo: se borra solo esa y el filtro se mantiene
- Eliminar todas: se muestra "No hi ha incidències"
- `npm run build` y `npm run preview`: Funciona todo perfectamentee tmb

## Comprobaciones E05

- Crear una incidencia y recargar: sigue ahí.
- Editar una incidencia y recargar: el cambio se conserva.
- Eliminar una incidencia y recargar: no vuelve.
- Eliminar todas y recargar: sigue la lista vacía y no reaparece la de muestra.
- Detalle de una incidencia y recarga: se sigue viendo.
- `npm run build` y `npm run preview`: Funciona todo, el localstorage esta correctamente puesto, pero no tengo ni idea de como hacer controles para el local storage

## Trazabilidad

| Ejercicio | Sesiones | Rama | Commits obligatorios (SHA) | PR (URL) | Etiqueta y SHA de merge | Comprobaciones/resultado |

| E01 | S2, S5 y S6 | ia2/e01-llistat | [21ed9f0](https://github.com/iancitoouou/ia2-gestor-incidencies/commit/21ed9f0), [2631d10](https://github.com/iancitoouou/ia2-gestor-incidencies/commit/2631d10), [4b6a500](https://github.com/iancitoouou/ia2-gestor-incidencies/commit/4b6a500) | [PR #1](https://github.com/iancitoouou/ia2-gestor-incidencies/pull/1) | v0.1.0 y [e280143](https://github.com/iancitoouou/ia2-gestor-incidencies/commit/e280143) | Ver Comprobaciones E01 |
| E02 | S3 y S6 | ia2/e02-vistes | [4c92cc3](https://github.com/iancitoouou/ia2-gestor-incidencies/commit/4c92cc3), [bc335ac](https://github.com/iancitoouou/ia2-gestor-incidencies/commit/bc335ac), [9d9a82e](https://github.com/iancitoouou/ia2-gestor-incidencies/commit/9d9a82e) | [PR #2](https://github.com/iancitoouou/ia2-gestor-incidencies/pull/2) | v0.2.0 y [206fa5a](https://github.com/iancitoouou/ia2-gestor-incidencies/commit/206fa5a) | Ver Comprobaciones E02 |
| E03 | S3, S4 y S6 | ia2/e03-formulari | [d1d3098](https://github.com/iancitoouou/ia2-gestor-incidencies/commit/d1d3098), [105d10e](https://github.com/iancitoouou/ia2-gestor-incidencies/commit/105d10e), [1716846](https://github.com/iancitoouou/ia2-gestor-incidencies/commit/1716846) | [PR #3](https://github.com/iancitoouou/ia2-gestor-incidencies/pull/3) | v0.3.0 y [23445c6](https://github.com/iancitoouou/ia2-gestor-incidencies/commit/23445c6) | Ver Comprobaciones E03 |
| E04 | S2, S3 y S5 | ia2/e04-filtre-eliminacio | [67ecaf3](https://github.com/iancitoouou/ia2-gestor-incidencies/commit/67ecaf3), [7ce3085](https://github.com/iancitoouou/ia2-gestor-incidencies/commit/7ce3085), [4203dd8](https://github.com/iancitoouou/ia2-gestor-incidencies/commit/4203dd8) | [PR #4](https://github.com/iancitoouou/ia2-gestor-incidencies/pull/4) | v0.4.0 y [3463a2a](https://github.com/iancitoouou/ia2-gestor-incidencies/commit/3463a2a) | Ver Comprobaciones E04 |
| E05 | S5 y S6 | ia2/e05-persistencia | [7336a2a](https://github.com/iancitoouou/ia2-gestor-incidencies/commit/7336a2a); 