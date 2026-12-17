export const usePageSeo = ({ title, description, structuredData = [] }) => {
  const config = useRuntimeConfig()
  const route = useRoute()
  const requestUrl = useRequestURL()
  const siteUrl = String(config.public.siteUrl || requestUrl.origin).replace(/\/+$/, '')
  const canonicalUrl = new URL(route.path, `${siteUrl}/`).toString()
  const logoUrl = new URL('/logo.jpeg', `${siteUrl}/`).toString()
  const pageStructuredData = typeof structuredData === 'function'
    ? structuredData({ siteUrl, canonicalUrl, logoUrl })
    : structuredData

  const organizationId = `${siteUrl}/#organization`
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': organizationId,
      name: 'YBcell',
      url: `${siteUrl}/`,
      logo: {
        '@type': 'ImageObject',
        url: logoUrl
      }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      name: 'YBcell',
      url: `${siteUrl}/`,
      publisher: { '@id': organizationId },
      inLanguage: 'es'
    },
    ...pageStructuredData
  ]

  useSeoMeta({
    title,
    description,
    robots: 'index, follow, max-image-preview:large',
    googlebot: 'index, follow, max-image-preview:large',
    ogTitle: title,
    ogDescription: description,
    ogType: 'website',
    ogUrl: canonicalUrl,
    ogSiteName: 'YBcell',
    ogLocale: 'es_CU',
    ogImage: logoUrl,
    ogImageAlt: 'Logotipo de YBcell',
    ogImageType: 'image/jpeg',
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: logoUrl,
    twitterImageAlt: 'Logotipo de YBcell'
  })

  useHead({
    link: [
      { rel: 'canonical', href: canonicalUrl },
      { rel: 'icon', type: 'image/jpeg', href: '/logo.jpeg' },
      { rel: 'apple-touch-icon', type: 'image/jpeg', href: '/logo.jpeg' }
    ],
    meta: [{ name: 'theme-color', content: '#030712' }],
    script: [{
      type: 'application/ld+json',
      innerHTML: JSON.stringify(schemas).replace(/</g, '\\u003c')
    }]
  })

  return { siteUrl, canonicalUrl, logoUrl }
}
