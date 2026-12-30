# Rastro · Archivo criminal

[Consultar el archivo](https://javidei.github.io/rastro/)

24 expedientes con fotografías, fuentes y situación jurídica documentada. La búsqueda admite nombres, alias, víctimas y lugares, también sin tildes. Las fichas se pueden enlazar con su identificador, por ejemplo [EXP. 004](https://javidei.github.io/rastro/#caso-004).

## Uso y mantenimiento

La web estática se sirve desde la raíz de la rama `main`. Para probarla en local, ejecuta `python -m http.server 8000` y abre http://localhost:8000. Los marcadores se almacenan en el navegador. No hay analítica, servicios de terceros ni claves de API.

Cada entrada de `casos.js` contiene un identificador de fotografía, un número de expediente permanente, el país del tribunal, el año de la primera condena, los hechos, la pena y enlaces de consulta. Al incorporar una ficha, usa números nuevos, conserva los anteriores y añade el retrato en `fotos/` con el nombre del identificador y extensión WebP. Actualiza el recuento y la fecha de revisión en `index.html`.

## Procedencia

Las referencias de cada fotografía se encuentran en el campo `foto`. Se han convertido a WebP para su visualización y conservan sus derechos originales. Comprueba los permisos antes de reutilizarlas. La [huella de Cyrillic](https://commons.wikimedia.org/wiki/File:Fingerprintforcriminologystubs.jpg), con color aplicado mediante CSS, se distribuye bajo [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Las licencias de Inter y Bebas Neue están en `tipos/`.
