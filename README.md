# Viexperu · Web pública

Sitio React para la raíz de https://viexperu.site/. El catálogo está en public/datos y las imágenes en public/media. Los formularios abren WhatsApp. No guardan reservas ni requieren un servidor de aplicaciones.

## Instalación en Apache
1. Guarda una copia de la web anterior. Prueba en una raíz vacía con Apache 2.4, mod_rewrite y permisos para las directivas de .htaccess (Options, FileInfo e Indexes).
2. Extrae Viexperu-web.zip directamente en la raíz pública del dominio. Confirma que index.html y .htaccess están en ese nivel. En Mirmidon la raíz actual es /srv/www/htdocs/viexperu-web. Si se mantiene el alojamiento y la versión, no hace falta sobreescribirla.
3. Configura HTTPS y www en el alojamiento. Para una instalación independiente usa solo esta raíz, sin copiar los alias PHP ni las reglas de proxy del servidor original.
4. Abre /destinos, recarga /destinos/1, revisa /galeria y /reserva. Verifica que el botón abra el número del negocio sin enviar el mensaje. Si falla, restaura la copia anterior.

## Mantener el código
Con Git en la carpeta de entrega ejecuta:
```sh
git clone Viexperu.bundle viexperu
cd viexperu
git remote remove origin
```
Crea un repositorio privado vacío en la cuenta del cliente y ejecuta git remote add origin URL_DEL_REPOSITORIO y git push -u origin main. La entrega empieza con una instantánea nueva, sin historial del servidor.

Para recompilar usa Node.js 22 y npm. Ejecuta npm ci y npm run build. Publica únicamente el contenido de build con su .htaccess. El ZIP ya incluye la versión compilada del servidor. Para desarrollo usa npm start. Se mantiene la opción de compilación original que desactiva el plugin ESLint.

Actualiza destinos.json, destinos-destacados.json y destinos/ID.json juntos. Conserva los ID y rutas de fotos. Para cambiar el teléfono busca 51935438935 en src y public/datos. Revisa también redes sociales, sitemap.xml, robots.txt y public/index.html si cambia el dominio.

## Control del cliente
El cliente debe administrar el registrador, DNS, alojamiento, TLS, repositorio, copias, cuenta de WhatsApp y recuperación de acceso. Verificar los derechos sobre imágenes, vídeo y marca. Mantener los avisos de licencia de terceros. La entrega del código no cambia la titularidad de cuentas. Mantener cualquier exportación de contactos fuera del repositorio y del servidor público.
