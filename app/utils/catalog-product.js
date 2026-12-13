export const normalizeCategory = (category) => String(category)
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/\s+/g, '')
  .toLowerCase()

const getImageUrl = (image, apiBaseUrl) => {
  const imagePath = typeof image === 'string' ? image : image?.imagen
  if (!imagePath) return ''
  if (/^(https?:|data:|blob:)/i.test(imagePath)) return imagePath
  return new URL(imagePath, `${apiBaseUrl.replace(/\/+$/, '')}/`).toString()
}

const formatPrice = (value, currency) => {
  if (value === null || value === undefined || value === '') return ''
  const amount = Number(value)
  if (!Number.isFinite(amount)) return String(value)
  const formattedAmount = amount.toLocaleString('es-CU', { maximumFractionDigits: 2 })
  return currency === 'USD' ? `$${formattedAmount}` : `${formattedAmount} CUP`
}

const getAssignedCategoryId = (category) => {
  if (typeof category === 'number' && Number.isFinite(category)) return category
  if (typeof category === 'string' && /^\d+$/.test(category.trim())) return category.trim()
  return category?.id_categoria ??
    category?.id ??
    category?.categoria_id ??
    category?.categoria?.id_categoria ??
    category?.categoria?.id ??
    null
}

export const mapCatalogProduct = (product, apiBaseUrl) => {
  const stores = Array.isArray(product.tiendas_servicio) ? product.tiendas_servicio : []
  const storeWithPrice = stores.find((store) => store.precio_usd != null || store.precio_cup != null) || {}
  const availability = Array.isArray(product.local?.disponibles_tienda)
    ? product.local.disponibles_tienda
    : []
  const gallery = Array.isArray(product.local?.imagenes) ? product.local.imagenes : []
  const rawCategories = [
    ...(Array.isArray(product.categorias) ? product.categorias : []),
    ...(Array.isArray(product.local?.categorias) ? product.local.categorias : [])
  ]
  if (!rawCategories.length && product.categoria) rawCategories.push(product.categoria)
  const seenCategoryKeys = new Set()
  const productCategories = rawCategories.filter((category) => {
    const id = getAssignedCategoryId(category)
    const name = typeof category === 'string' && !/^\d+$/.test(category.trim())
      ? category
      : category?.nombre || category?.categoria?.nombre || ''
    const key = id !== null && id !== undefined
      ? `id:${id}`
      : `name:${normalizeCategory(name)}`
    if (seenCategoryKeys.has(key)) return false
    seenCategoryKeys.add(key)
    return true
  })
  const categoryNames = productCategories
    .map((category) => String(
      typeof category === 'string' && !/^\d+$/.test(category.trim())
        ? category
        : category?.nombre || category?.categoria?.nombre || ''
    ).trim())
    .filter(Boolean)
  const categoryReferences = productCategories.map((category) => {
    const id = getAssignedCategoryId(category)
    const name = String(
      typeof category === 'string' && !/^\d+$/.test(category.trim())
        ? category
        : category?.nombre || category?.categoria?.nombre || ''
    ).trim()
    return id !== null && id !== undefined
      ? { id_categoria: id, nombre: name }
      : name
  }).filter(Boolean)
  const legacyCategory = String(
    product.categoria?.nombre ||
    (typeof product.categoria === 'string' ? product.categoria : '')
  ).trim()
  const categories = categoryNames.length ? categoryNames : [legacyCategory || 'Sin categoría']

  return {
    id: product.id_servicio ?? product.id,
    nombre: product.nombre || '',
    categoria: categories[0],
    categorias: categories,
    categoriasReferencia: categoryReferences,
    disponible: availability.some((item) => (
      String(item?.estado || '').trim().toLowerCase() === 'disponible'
    )),
    oferta: Boolean(product.oferta || availability.some((item) => item.en_oferta)),
    descripcion: product.local?.descripcion || product.descripcion || '',
    precioUSD: product.precioUSD || formatPrice(product.precio_usd ?? storeWithPrice.precio_usd, 'USD'),
    precioCUP: product.precioCUP || formatPrice(product.precio_cup ?? storeWithPrice.precio_cup, 'CUP'),
    imagen: getImageUrl(product.local?.main_image || product.main_image || gallery[0], apiBaseUrl),
    galeria: gallery.map((image) => getImageUrl(image, apiBaseUrl)).filter(Boolean)
  }
}
