import { normalizeCategory } from '~/utils/catalog-product'

const getCategoryId = (category) => {
  if (typeof category === 'number' && Number.isFinite(category)) return category
  if (typeof category === 'string' && /^\d+$/.test(category.trim())) return category.trim()
  return category?.id_categoria ??
    category?.id ??
    category?.categoria_id ??
    category?.categoria?.id_categoria ??
    category?.categoria?.id ??
    null
}

const getCategoryName = (category) => {
  if (typeof category === 'string' && !/^\d+$/.test(category.trim())) return category
  return category?.nombre || category?.categoria?.nombre || ''
}

const getCategoryRelations = (category, relation) => {
  const relations = category?.[relation]
  return Array.isArray(relations) ? relations : relations ? [relations] : []
}

const findCategory = (reference, categories) => {
  const id = getCategoryId(reference)
  if (id !== null && id !== undefined) {
    const categoryById = categories.find((category) => (
      String(getCategoryId(category)) === String(id)
    ))
    if (categoryById) return categoryById
  }

  const name = getCategoryName(reference)
  if (!name) return null
  return categories.find((category) => (
    normalizeCategory(getCategoryName(category)) === normalizeCategory(name)
  )) || null
}

const getCategoryIdentity = (category) => {
  const id = getCategoryId(category)
  if (id !== null && id !== undefined) return `id:${id}`
  const name = normalizeCategory(getCategoryName(category))
  return name ? `name:${name}` : null
}

const getParentCategories = (category, categories) => {
  const parents = getCategoryRelations(category, 'categorias_padre')
    .map((parent) => findCategory(parent, categories) || parent)
  categories.forEach((candidate) => {
    const children = getCategoryRelations(candidate, 'subcategorias')
    if (children.some((child) => (
      categoriesMatch(findCategory(child, categories) || child, category)
    ))) {
      parents.push(candidate)
    }
  })

  const uniqueParents = new Map()
  parents.forEach((parent) => {
    const key = getCategoryIdentity(parent)
    if (key) uniqueParents.set(key, parent)
  })
  return [...uniqueParents.values()]
}

const categoriesMatch = (first, second) => {
  const firstId = getCategoryId(first)
  const secondId = getCategoryId(second)
  if (firstId !== null && firstId !== undefined && secondId !== null && secondId !== undefined) {
    return String(firstId) === String(secondId)
  }
  const firstName = getCategoryName(first)
  const secondName = getCategoryName(second)
  return Boolean(firstName && secondName && normalizeCategory(firstName) === normalizeCategory(secondName))
}

const isSameOrDescendantCategory = (productCategory, sellerCategory, categories) => {
  if (categoriesMatch(productCategory, sellerCategory)) return true

  const visited = new Set()
  const queue = [findCategory(productCategory, categories) || productCategory]
  while (queue.length) {
    const current = queue.shift()
    const key = getCategoryIdentity(current)
    if (!key || visited.has(key)) continue
    visited.add(key)

    const parents = getParentCategories(current, categories)
    if (parents.some((parent) => categoriesMatch(parent, sellerCategory))) return true
    queue.push(...parents)
  }
  return false
}

export const sellerHandlesProductCategories = (product, seller, categories = []) => {
  const productCategories = Array.isArray(product?.categoriasReferencia) && product.categoriasReferencia.length
    ? product.categoriasReferencia
    : Array.isArray(product?.categorias)
      ? product.categorias
      : product?.categoria
        ? [product.categoria]
        : []
  const sellerCategories = Array.isArray(seller?.categorias) ? seller.categorias : []

  return productCategories.some((productCategory) => (
    sellerCategories.some((sellerCategory) => (
      isSameOrDescendantCategory(productCategory, sellerCategory, categories)
    ))
  ))
}

export const isOfficialSeller = (seller) => (
  seller?.is_oficial === true ||
  seller?.is_oficial === 'true' ||
  seller?.is_oficial === 1
)

export const createProductContactResolver = () => {
  const fallbackSellerByProduct = new Map()

  return ({ product, sellerCode, sellerContext, categories = [], officialSellers = [], loading = false }) => {
    if (!sellerCode || loading || !sellerContext) return null
    if (
      sellerHandlesProductCategories(product, sellerContext, categories) &&
      String(sellerContext.num_telefono || '').trim()
    ) {
      return sellerContext
    }

    const productKey = String(product.id ?? product.nombre)
    const cacheKey = `${sellerCode}:${productKey}`
    if (fallbackSellerByProduct.has(cacheKey)) return fallbackSellerByProduct.get(cacheKey)

    const candidates = officialSellers.filter((seller) => (
      isOfficialSeller(seller) && String(seller.num_telefono || '').trim()
    ))
    if (!candidates.length) {
      fallbackSellerByProduct.set(cacheKey, null)
      return null
    }

    const selectedSeller = candidates[Math.floor(Math.random() * candidates.length)]
    fallbackSellerByProduct.set(cacheKey, selectedSeller)
    return selectedSeller
  }
}
