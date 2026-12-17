import { getRequestURL, setResponseHeader } from 'h3'

const publicPaths = ['/', '/servicios', '/quienes-somos', '/ubicacion']

export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event)
  const siteUrl = String(config.public.siteUrl || getRequestURL(event).origin).replace(/\/+$/, '')
  const urls = publicPaths
    .map((path) => {
      const url = new URL(path, `${siteUrl}/`).toString()
      return `  <url><loc>${url.replace(/&/g, '&amp;')}</loc></url>`
    })
    .join('\n')

  setResponseHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
})
