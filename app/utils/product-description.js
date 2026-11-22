import DOMPurify from 'isomorphic-dompurify'
import { getDescriptionIconSvg } from '~/utils/product-icons'

const escapeHtml = (value) => value
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;')

const renderInline = (value) => {
  const tokenPattern = /\*([^*\r\n]+)\*|\\n|\r\n|\n/g
  let html = ''
  let lastIndex = 0
  let match

  while ((match = tokenPattern.exec(value)) !== null) {
    html += escapeHtml(value.slice(lastIndex, match.index))
    html += match[1] !== undefined
      ? `<strong>${escapeHtml(match[1])}</strong>`
      : '<br>'
    lastIndex = tokenPattern.lastIndex
  }

  return html + escapeHtml(value.slice(lastIndex))
}

const headingTags = new Set(['h1', 'h2', 'h3', 'h4', 'h5'])
const renderLegacyDescription = (description) => {
  const value = String(description || '')
  const blockPattern = /<(h[1-5]|b[1-5])>([\s\S]*?)<\/\1>/gi
  let html = ''
  let lastIndex = 0
  let match

  while ((match = blockPattern.exec(value)) !== null) {
    html += renderInline(value.slice(lastIndex, match.index))

    const tag = match[1].toLowerCase()
    const element = headingTags.has(tag) ? tag : 'strong'
    html += `<${element}>${renderInline(match[2])}</${element}>`
    lastIndex = blockPattern.lastIndex
  }

  return html + renderInline(value.slice(lastIndex))
}

const allowedTags = [
  'a', 'blockquote', 'br', 'code', 'em', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'hr', 'li', 'ol', 'p', 'pre', 's', 'strong', 'u', 'ul'
]

export const sanitizeProductDescription = (description = '') => {
  const iconReplacements = []
  const contentWithIconPlaceholders = String(description || '').replace(
    /<svg\b[^>]*\bdata-product-icon=["']([^"']+)["'][^>]*>[\s\S]*?<\/svg\s*>/gi,
    (svg, name) => {
      const iconHtml = getDescriptionIconSvg(name, 'inline-block h-5 w-5 align-text-bottom')
      if (!iconHtml) return ''

      const placeholder = `YBCELLPRODUCTICON${iconReplacements.length}TOKEN`
      iconReplacements.push({ placeholder, iconHtml })
      return placeholder
    }
  )

  const sanitizedHtml = DOMPurify.sanitize(contentWithIconPlaceholders, {
    ALLOWED_TAGS: allowedTags,
    ALLOWED_ATTR: ['href', 'target', 'rel'],
    ALLOW_DATA_ATTR: false
  })

  return iconReplacements.reduce(
    (html, { placeholder, iconHtml }) => html.replace(placeholder, iconHtml),
    sanitizedHtml
  )
}

export const renderProductDescription = (description = '') => {
  const value = String(description || '')
  if (!value) return ''

  const includesHtml = /<\/?[a-z][^>]*>/i.test(value)
  const hasLegacySyntax = /<b[1-5]>|\\n|\*[^*\r\n]+\*/i.test(value)
  const html = hasLegacySyntax || !includesHtml
    ? renderLegacyDescription(value)
    : value

  return sanitizeProductDescription(html)
}
