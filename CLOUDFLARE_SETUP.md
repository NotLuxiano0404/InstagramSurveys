# almacenamiento compartido de textos de prueba

este repositorio contiene una página estática y un worker de cloudflare que guarda envíos en una base d1.

## seguridad y alcance

- el formulario solo recopila dos textos ficticios, de hasta 500 caracteres.
- no es un inicio de sesión de instagram ni está afiliado a instagram.
- el envío es público; cualquier visitante puede mandar textos. el historial de lectura requiere el secreto `ADMIN_TOKEN`.
- no introduzcas contraseñas, datos personales ni información sensible.
- los datos se almacenan en d1. limita el acceso al panel compartiendo el secreto solo con quien deba consultarlo.

## configuración de cloudflare

1. crea una base de datos d1 llamada `instagram-surveys`.
2. ejecuta el contenido de `schema.sql` en la consola SQL de esa base.
3. copia el identificador de la base y reemplaza `REEMPLAZAR_CON_EL_ID_DE_D1` en `wrangler.toml`.
4. instala wrangler y despliega desde esta carpeta: `npx wrangler deploy`.
5. en cloudflare workers > settings > variables and secrets, crea el secreto `ADMIN_TOKEN` con una clave larga y aleatoria. no la pongas en github ni la compartas por el chat.
6. configura `ALLOWED_ORIGIN` con el origen exacto de tu página de github pages, por ejemplo `https://notluxiano0404.github.io`. si el proyecto se publica en un dominio propio, usa ese origen.
7. copia la dirección `workers.dev` que entrega cloudflare y reemplaza `https://REEMPLAZA-ESTA-URL.workers.dev` en `index.html`.
8. publica o actualiza github pages y prueba un envío desde un navegador, luego consulta el historial con el secreto.

## endpoints

- `POST /api/submissions`: recibe `{"text1":"...","text2":"..."}`.
- `GET /api/submissions`: devuelve los últimos 100 envíos; requiere `Authorization: Bearer <ADMIN_TOKEN>`.
- `GET /api/health`: comprobación básica del worker.

## notas

el worker no incluye limitación avanzada de solicitudes. antes de compartir públicamente la página, añade rate limiting o una regla de protección contra abuso en cloudflare. el secreto del historial nunca se guarda en el navegador ni en el repositorio.