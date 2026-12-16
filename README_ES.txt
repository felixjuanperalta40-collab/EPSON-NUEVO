EPSON PRINT - APP WEB PARA ANDROID
=================================

Qué incluye:
- Aplicación web adaptable a celular.
- Conexión con Epson ePOS SDK para JavaScript.
- Formulario de IP y puerto ePOS.
- Ticket de prueba y ticket personalizado.
- PWA instalable desde Chrome (Agregar a pantalla principal).

REQUISITO OBLIGATORIO DEL SDK
1. Descarga Epson ePOS SDK for JavaScript desde el Centro de descargas oficial:
   https://download-center.epson.com/softwares/?device_id=TM-T20IV-SP&language=es&os=ARD&region=US
2. Descomprime el paquete oficial.
3. Copia el archivo epos-2.39.0.js (o el nombre de la versión descargada) en:
   assets/
4. Si el archivo tiene otro nombre, cambia la referencia en index.html.
   No se incluye el SDK en este proyecto porque es software propietario de Epson.

CONEXIÓN WI-FI
- La TM-T20IV-SP debe tener interfaz inalámbrica compatible (por ejemplo, adaptador OT-WL06) o estar conectada a una LAN/Wi-Fi bridge compatible.
- Configura la red con Epson TM Utility.
- Averigua la IP de la impresora.
- Conecta Android a la misma red.
- Puerto ePOS habitual: 8008 sin SSL; 8043 con SSL habilitado y certificado configurado.
- En Chrome Android, abre la app servida por HTTPS y conecta.

PUBLICAR EN GITHUB PAGES
1. Crea un repositorio en GitHub.
2. Sube todos los archivos y la carpeta assets con el SDK que descargaste legalmente.
3. En Settings > Pages selecciona Deploy from a branch y la rama main, carpeta /root.
4. Abre la URL HTTPS desde Android y usa el menú de Chrome > Instalar app / Agregar a pantalla principal.

LIMITACIONES
- La aplicación no activa Wi-Fi en la impresora.
- GitHub Pages aloja la web, pero la impresión ocurre localmente desde el navegador al dispositivo Epson.
- La comunicación puede verse bloqueada por certificados TLS, permisos de red local o políticas del navegador. Para pruebas iniciales puede ser necesario alojar en una red local con el esquema y certificados compatibles indicados por Epson.
- El código usa la API ePOS JavaScript de Epson (connect/createDevice/addText/send). Verifica la compatibilidad del firmware y el manual incluido en el SDK.
- Proyecto independiente; no está afiliado ni certificado por Epson.
