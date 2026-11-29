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