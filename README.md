# Rastro · Archivo criminal

[Consultar el archivo](https://javidei.github.io/rastro/)

56 expedientes con fotografías, fuentes y situación jurídica documentada. La búsqueda admite nombres, alias, víctimas y lugares, también sin tildes. Las fichas se pueden enlazar con su identificador, por ejemplo [EXP. 004](https://javidei.github.io/rastro/#caso-004).

## Uso y mantenimiento

La web estática se sirve desde la raíz de la rama `main`. Para probarla en local, ejecuta `python -m http.server 8000` y abre http://localhost:8000. Los marcadores se almacenan en el navegador. No hay analítica ni claves de API; las imágenes promocionales opcionales se cargan desde JustWatch.

Cada entrada de `casos.js`, `extras.js` o los lotes `revisionNN.js` contiene un identificador de fotografía, un número de expediente permanente, el país del tribunal, el año de la primera condena, los hechos, la pena y enlaces de consulta. Al incorporar una ficha, usa números nuevos, conserva los anteriores y añade el retrato en `fotos/` con el nombre del identificador y extensión WebP o el campo `imagen` explícito. Actualiza el recuento y la fecha de revisión en `index.html`.

## Mediateca

`extras.js` incluye referencias audiovisuales para los expedientes, consultadas entre el 30/12/2026 y el 01/01/2027 para España. Los datos son orientativos: la disponibilidad y los planes cambian. Las imágenes de los títulos remiten a JustWatch y no se usan como fotografías de los hechos. Los retratos añadidos en cada revisión enlazan su procedencia y licencia.

## Procedencia

Las referencias de cada fotografía se encuentran en el campo `foto`. Se han convertido a WebP para su visualización y conservan sus derechos originales. Comprueba los permisos antes de reutilizarlas. La [huella de Cyrillic](https://commons.wikimedia.org/wiki/File:Fingerprintforcriminologystubs.jpg), con color aplicado mediante CSS, se distribuye bajo [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Las licencias de Inter y Bebas Neue están en `tipos/`.
