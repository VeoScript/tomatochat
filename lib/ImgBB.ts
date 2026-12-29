import { compressImage } from './compressImage'

interface ImgBBUploadResponse {
  success: boolean
  data?: {
    url?: string
  }
  error?: {
    message?: string
  }
}

async function upload(file: Blob, apiKey: string): Promise<string> {
  const body = new FormData()
  body.append('image', file)

  const response = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
    method: 'POST',
    body
  })
  const result = (await response.json()) as ImgBBUploadResponse

  if (!response.ok || !result.success || !result.data?.url) {
    throw new Error(result.error?.message ?? 'ImgBB upload failed')
  }

  return result.data.url
}

export async function uploadImageToImgBB(file: Blob): Promise<string> {
  const apiKey = process.env.IMGBB_API

  if (!apiKey) {
    throw new Error('IMGBB_API must be configured')
  }

  const compressedFile = await compressImage(file)

  try {
    return await upload(compressedFile, apiKey)
  } catch (error) {
    if (compressedFile === file) throw error
    return upload(file, apiKey)
  }
}
