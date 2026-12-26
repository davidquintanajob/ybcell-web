const readBlobAsDataUrl = (blob) => new Promise((resolve, reject) => {
  const reader = new FileReader()
  reader.onload = () => resolve(reader.result)
  reader.onerror = () => reject(new Error('No se pudo leer la imagen seleccionada.'))
  reader.readAsDataURL(blob)
})

const canvasToWebp = (canvas, quality) => new Promise((resolve) => {
  canvas.toBlob(resolve, 'image/webp', quality)
})

export const compressImage = async (file) => {
  if (!file.type.startsWith('image/')) {
    throw new Error(`${file.name} no es un archivo de imagen válido.`)
  }

  const bitmap = await createImageBitmap(file)
  const maxDimension = 1600
  const scale = Math.min(1, maxDimension / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(bitmap.width * scale))
  canvas.height = Math.max(1, Math.round(bitmap.height * scale))

  const context = canvas.getContext('2d')
  if (!context) {
    bitmap.close()
    throw new Error('No se pudo preparar la imagen para comprimirla.')
  }

  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close()

  let compressedBlob = await canvasToWebp(canvas, 0.82)
  if (!compressedBlob) {
    throw new Error(`No se pudo comprimir ${file.name}.`)
  }

  if (compressedBlob.size >= file.size) {
    for (const quality of [0.72, 0.62, 0.52]) {
      const candidate = await canvasToWebp(canvas, quality)
      if (candidate && candidate.size < compressedBlob.size) compressedBlob = candidate
      if (compressedBlob.size < file.size) break
    }
  }

  return readBlobAsDataUrl(compressedBlob.size < file.size ? compressedBlob : file)
}
