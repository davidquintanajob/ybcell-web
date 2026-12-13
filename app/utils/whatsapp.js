export const buildWhatsAppUrl = (phone, message) => {
  const phoneDigits = String(phone || '').replace(/\D/g, '')
  const internationalPhone = phoneDigits.length === 8 ? `53${phoneDigits}` : phoneDigits
  const phonePath = internationalPhone ? `/${internationalPhone}` : ''
  return `https://wa.me${phonePath}?text=${encodeURIComponent(message)}`
}
