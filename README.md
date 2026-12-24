# Nuxt Minimal Starter

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## SEO y dominio de producción

El dominio canónico configurado por defecto es `https://ybcell.store`. `NUXT_PUBLIC_SITE_URL` puede sobrescribirse en el entorno de despliegue si cambia el dominio; usa la URL HTTPS sin `/` al final. El valor se usa para las URL canónicas, los metadatos de compartir, los datos estructurados, `robots.txt` y el sitemap. Si se genera el sitio estático, define cualquier sobrescritura antes de ejecutar `npm run generate`.

El sitio publica `https://ybcell.store/robots.txt` y `https://ybcell.store/sitemap.xml`. Después del despliegue, registra `https://ybcell.store` en Google Search Console, verifica la propiedad siguiendo las instrucciones de Google y envía `https://ybcell.store/sitemap.xml`. Google decide cuándo indexar y qué logo mostrar; `public/logo.jpeg` se declara como favicon y logo de la organización, y sirve de imagen alternativa para compartir. Las páginas de producto generan sus metadatos sociales en el servidor usando el nombre, precio e imagen del producto, por lo que el despliegue debe admitir renderizado SSR para que WhatsApp pueda leerlos al abrir un enlace con `?id=`.

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
