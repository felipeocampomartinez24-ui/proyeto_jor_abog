# ELASI — Escuela Laboral y Sindical

Portal oficial de la **Escuela Laboral y Sindical (ELASI)** de la **Universidad de Caldas**.
Construido con Next.js 15 (App Router), Tailwind CSS v4 y Sanity CMS v4.

Reúne el trabajo del **Semillero Ius Variandi** y la **Clínica Sociojurídica** en tres secciones
editoriales —**Noticias Jurídicas**, **Bitácora de Viaje** y **Cúspides e Historias**— con lectura
optimizada, metadatos OpenGraph, un estudio editorial embebido en `/studio` y un panel privado de
gestión editorial en `/editar`.

## Requisitos

- Node.js 20+
- npm 10+ (también funciona pnpm)

## Puesta en marcha

```bash
npm install
cp .env.example .env.local   # en Windows: Copy-Item .env.example .env.local
npm run dev
```

El sitio queda disponible en `http://localhost:3000`.

### Modo archivo local

Si las variables de Sanity no están configuradas (o el proyecto no responde), el portal
sirve automáticamente el archivo editorial local definido en `sanity/lib/fallbackData.ts`.
Esto permite desarrollar la interfaz sin credenciales del CMS.

## Variables de entorno

| Variable | Obligatoria | Descripción |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No | URL canónica del sitio (metadata, sitemap, enlaces absolutos). |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Para CMS | Project ID de Sanity. Si falta, se usa el archivo local. |
| `NEXT_PUBLIC_SANITY_DATASET` | Para CMS | Dataset de Sanity (por defecto `production`). |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Para CMS | Versión de API en formato `YYYY-MM-DD`. |
| `SANITY_API_WRITE_TOKEN` | Para `/editar` | Token de Sanity con permiso de edición. **Solo servidor**, sin prefijo `NEXT_PUBLIC_`. |
| `EDITOR_PASSWORD` | No | Contraseña del panel `/editar` (por defecto `123`). |
| `NEXT_PUBLIC_CONTACT_EMAIL` | No | Correo de contacto institucional. |
| `NEXT_PUBLIC_CONTACT_CITY` | No | Ciudad de la sede. |
| `NEXT_PUBLIC_MAPS_URL` | No | Enlace a la ubicación de la sede en Google Maps. |

Las variables `NEXT_PUBLIC_*` se exponen al cliente. `SANITY_API_WRITE_TOKEN` y
`EDITOR_PASSWORD` son secretos de servidor y nunca deben llevar el prefijo `NEXT_PUBLIC_`.
`.env.local` está ignorado por Git.

## Panel editorial (`/editar`)

- Acceso con la contraseña definida en `EDITOR_PASSWORD` (fallback `123`).
- Sesión en cookie `HttpOnly` de 24 horas y botón para cerrar sesión.
- Listado con buscador, estado, edición y eliminación de publicaciones.
- Creación/edición con slug automático, imagen principal y editor de bloques Portable Text.
- Subida de imágenes directamente a Sanity Assets mediante `/api/editor/upload`.
- Al guardar se revalidan la portada, las tres secciones y la nota afectada.

## Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo. |
| `npm run build` | Build de producción. |
| `npm run start` | Servidor de producción. |
| `npm run lint` | ESLint con configuración plana (`eslint.config.mjs`). |
| `npm run clean` | Limpia artefactos de Next.js. |

## Rutas

- `/` — portada con artículo destacado y feed filtrable.
- `/noticias-juridicas`
- `/bitacora-de-viaje`
- `/cuspides-e-historias`
- `/articulo/[slug]` — detalle con PortableText, metadatos y botones de compartir.
- `/historia-y-contactos` — historia institucional de ELASI y canales de contacto.
- `/editar` — panel privado de gestión editorial (bloqueado en `robots.txt`).
- `/studio` — Sanity Studio embebido (bloqueado en `robots.txt`).
- `/robots.txt` y `/sitemap.xml` — generados dinámicamente.

## Estructura

```
app/                    Rutas del App Router
components/             Componentes de presentación
lib/siteConfig.ts       Datos centralizados del sitio
sanity/                 Cliente, consultas GROQ, esquema y datos de respaldo
public/images/          Logotipo institucional e imágenes locales
```

## Despliegue en Vercel

1. Importa el repositorio y usa el preset de Next.js (build `npm run build`).
2. Define las variables `NEXT_PUBLIC_*` en *Settings → Environment Variables*.
3. Agrega `SANITY_API_WRITE_TOKEN` y `EDITOR_PASSWORD` (sin prefijo `NEXT_PUBLIC_`) para
   habilitar el panel `/editar` en producción.
4. Añade el dominio de producción en `NEXT_PUBLIC_SITE_URL` para que sitemap y
   metadatos generen URLs absolutas correctas.
5. En Sanity, agrega la URL del despliegue en *API → CORS origins* para habilitar
   la lectura desde producción.

Las páginas que consultan Sanity usan ISR con `revalidate = 60`. El panel `/editar`
revalida la portada, las secciones y la nota al guardar, por lo que los cambios del
panel se reflejan de inmediato.

## Imágenes

El logotipo institucional vive en `public/images/elasi-logo.webp` y se usa en la barra de
navegación y el pie de página. Las imágenes locales están comprimidas para reducir el consumo
del plan gratuito de Vercel; las imágenes subidas desde `/editar` se sirven desde el CDN de Sanity.
