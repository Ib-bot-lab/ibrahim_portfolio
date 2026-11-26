import { isLowPower } from './device'

const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET

export const isCloudinaryReady = Boolean(cloudName && uploadPreset)

/**
 * Upload an image to Cloudinary using an unsigned upload preset.
 * Resolves with the secure URL. `onProgress` receives 0–100.
 */
export function uploadImage(file, onProgress) {
  return new Promise((resolve, reject) => {
    if (!isCloudinaryReady) {
      reject(new Error('Cloudinary is not configured. Add VITE_CLOUDINARY_* to your .env file.'))
      return
    }
    const form = new FormData()
    form.append('file', file)
    form.append('upload_preset', uploadPreset)
    form.append('folder', 'portfolio')

    const xhr = new XMLHttpRequest()
    xhr.open('POST', `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`)
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable && onProgress) onProgress(Math.round((e.loaded / e.total) * 100))
    }
    xhr.onload = () => {
      try {
        const res = JSON.parse(xhr.responseText)
        if (xhr.status >= 200 && xhr.status < 300) resolve(res.secure_url)
        else reject(new Error(res.error?.message || 'Upload failed'))
      } catch {
        reject(new Error('Upload failed'))
      }
    }
    xhr.onerror = () => reject(new Error('Network error while uploading'))
    xhr.send(form)
  })
}

/** Ask Cloudinary for an optimised, resized version of an uploaded image. */
export function optimized(url, width = 1600) {
  if (!url || !url.includes('res.cloudinary.com') || !url.includes('/upload/')) return url
  // phones don't need 1400–1600px wide images
  if (isLowPower) width = Math.min(width, 800)
  return url.replace('/upload/', `/upload/f_auto,q_auto,w_${width}/`)
}
