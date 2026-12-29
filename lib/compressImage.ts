const MAX_DIMENSION = 1920
const MAX_UPLOAD_BYTES = 450 * 1024
const MIN_COMPRESS_BYTES = 150 * 1024

function loadImage(blob: Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(blob)
    const image = new Image()

    image.onload = () => {
      URL.revokeObjectURL(objectUrl)
      resolve(image)
    }
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl)
      reject(new Error('Unable to read image'))
    }
    image.src = objectUrl
  })
}

function canvasToBlob(canvas: HTMLCanvasElement, type: string, quality: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Unable to compress image'))
          return
        }
        resolve(blob)
      },
      type,
      quality
    )
  })
}

export async function compressImage(file: Blob): Promise<File | Blob> {
  if (
    typeof window === 'undefined' ||
    !file.type.startsWith('image/') ||
    file.size <= MIN_COMPRESS_BYTES
  ) {
    return file
  }

  try {
    const image = await loadImage(file)
    const scale = Math.min(1, MAX_DIMENSION / Math.max(image.naturalWidth, image.naturalHeight))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale))
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale))

    const context = canvas.getContext('2d')
    if (!context) return file

    context.drawImage(image, 0, 0, canvas.width, canvas.height)

    let quality = 0.82
    let compressed = await canvasToBlob(canvas, 'image/webp', quality)

    while (compressed.size > MAX_UPLOAD_BYTES && quality > 0.5) {
      quality -= 0.08
      compressed = await canvasToBlob(canvas, 'image/webp', quality)
    }

    if (compressed.size >= file.size) return file

    return new File([compressed], `tomatochat-${Date.now()}.webp`, {
      type: 'image/webp',
      lastModified: Date.now()
    })
  } catch {
    return file
  }
}
