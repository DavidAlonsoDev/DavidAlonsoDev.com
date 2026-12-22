# Guía de despliegue

Pasos para publicar el portfolio en `www.davidalonsodev.com` con Cloudflare, y configurar el email.

---

## 1. Antes de publicar: completa tus datos

En `src/config.ts` cambia los `TODO`:

- `github`: la URL de tu perfil de GitHub.
- `linkedin`: la URL de tu perfil de LinkedIn.
- Revisa los textos de `HERO` y `ABOUT` y la lista `SKILLS`: deja solo lo que de verdad sepas usar.
- Opcional: añade tu CV en `public/` (por ejemplo `public/cv-david-alonso.pdf`) y pon `cv: '/cv-david-alonso.pdf'`.

En `src/content/proyectos/portfolio.md`, cuando subas el repositorio, descomenta la línea `repo:` con su URL.

Comprueba que todo funciona en local:

```bash
npm run dev
```

## 2. Subir el código a GitHub

1. En GitHub, crea un repositorio nuevo **vacío** (sin README) llamado, por ejemplo, `davidalonsodev.com`.
2. En la carpeta del proyecto:

```bash
git init
git add .
git commit -m "Primera versión del portfolio"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/davidalonsodev.com.git
git push -u origin main
```

## 3. Conectar con Cloudflare Workers

Cloudflare publica la web como un *Worker* de archivos estáticos (gratis). La configuración está en `wrangler.jsonc`: qué carpeta se publica (`dist`) y qué página se muestra cuando una dirección no existe.

1. Entra en el panel de Cloudflare → **Workers y Pages** → **Crear** y elige importar un repositorio de Git.
2. Autoriza a Cloudflare a acceder a GitHub y elige el repositorio.
3. Configuración:
   - **Nombre del proyecto:** `davidalonsodev-com` (tiene que coincidir con `name` en `wrangler.jsonc`)
   - **Comando de compilación:** `npm run build`
   - **Comando de implementación:** `npx wrangler deploy`
4. Guarda e implementa. Tendrás la web en una dirección que termina en `.workers.dev`.

A partir de aquí, **cada `git push` a `main` publica una versión nueva** automáticamente.

## 4. Conectar tu dominio

1. En el Worker → **Configuración** → **Dominios y rutas** → **Agregar** → **Dominio personalizado**.
2. Añade `www.davidalonsodev.com`. Como el dominio ya está en Cloudflare, el DNS se configura solo.
3. Añade también `davidalonsodev.com` (sin `www`).

### Que ambas direcciones lleven a la misma web

Lo ideal es que `davidalonsodev.com` redirija a `www.davidalonsodev.com`:

1. En el panel del dominio → **Reglas** → **Reglas de redireccionamiento** → **Crear regla**.
2. Usa la plantilla **"Redirect from root to WWW"** (o crea una: si el nombre de host es `davidalonsodev.com`, redirigir a `https://www.davidalonsodev.com${http.request.uri.path}` con código 301).

### HTTPS

En **SSL/TLS** → **Certificados perimetrales**, activa **Usar siempre HTTPS**.

## 5. Email profesional gratis

Para recibir en tu Gmail los correos enviados a `contacto@davidalonsodev.com`:

1. En el panel del dominio → **Email** → **Enrutamiento de correo electrónico** → **Comenzar**.
2. Crea la dirección `contacto` y como destino tu email personal. Tendrás que verificarlo desde el enlace que te llega.
3. Cloudflare añade los registros DNS necesarios automáticamente.

Si quieres **responder** desde esa dirección, en Gmail puedes configurar "Enviar como" usando un servicio SMTP (por ejemplo, el de Gmail con una contraseña de aplicación). Es opcional; para empezar, recibir es suficiente.

## 6. Analítica (opcional)

En el panel de Cloudflare → **Web Analytics**, añade tu dominio. Es gratis, no usa cookies y no necesitas banner de cookies.

---

## Más adelante: proyectos en el homelab

Para publicar una app de tu homelab en un subdominio como `gastos.davidalonsodev.com`, sin abrir puertos en el router:

1. Panel de Cloudflare → **Zero Trust** → **Redes** → **Túneles** → **Crear un túnel** (tipo *Cloudflared*).
2. Instala `cloudflared` en tu servidor con el comando que te muestra (hay versión para Docker).
3. En **Public hostnames**, añade `gastos.davidalonsodev.com` → `http://localhost:PUERTO_DE_TU_APP`.

Cada nueva app es un nuevo *public hostname* en el mismo túnel.
