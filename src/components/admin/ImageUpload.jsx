import { useRef, useState } from 'react'
import { isCloudinaryReady, optimized, uploadImage } from '../../lib/cloudinary'

/** Drag-and-drop uploader for one image (cover) or many (gallery). */
export default function ImageUpload({ value, onChange, multiple = false, label }) {
  const input = useRef(null)
  const [progress, setProgress] = useState(null)
  const [error, setError] = useState('')
  const [drag, setDrag] = useState(false)
  const images = multiple ? value || [] : value ? [value] : []

  const handleFiles = async (files) => {
    setError('')
    const list = Array.from(files).filter((f) => f.type.startsWith('image/'))
    if (!list.length) return
    const urls = []
    try {
      for (let i = 0; i < list.length; i++) {
        const url = await uploadImage(list[i], (p) => setProgress(Math.round(((i + p / 100) / list.length) * 100)))
        urls.push(url)
        if (!multiple) break
      }
      onChange(multiple ? [...images, ...urls] : urls[0])
    } catch (e) {
      setError(e.message)
    } finally {
      setProgress(null)
    }
  }

  const remove = (url) => onChange(multiple ? images.filter((u) => u !== url) : '')
  const move = (i, dir) => {
    const next = [...images]
    const j = i + dir
    if (j < 0 || j >= next.length) return
    ;[next[i], next[j]] = [next[j], next[i]]
    onChange(next)
  }

  return (
    <div className="upload">
      <small className="upload__label">{label}</small>

      {images.length > 0 && (
        <div className={`upload__previews ${multiple ? 'is-multi' : ''}`}>
          {images.map((url, i) => (
            <div className="upload__thumb" key={url}>
              <img src={optimized(url, 500)} alt="" />
              <div className="upload__actions">
                {multiple && (
                  <>
                    <button type="button" onClick={() => move(i, -1)} title="Move left">
                      ←
                    </button>
                    <button type="button" onClick={() => move(i, 1)} title="Move right">
                      →
                    </button>
                  </>
                )}
                <button type="button" onClick={() => remove(url)} title="Remove">
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {(multiple || images.length === 0) && (
        <div
          className={`upload__drop ${drag ? 'is-drag' : ''}`}
          onClick={() => input.current.click()}
          onDragOver={(e) => {
            e.preventDefault()
            setDrag(true)
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault()
            setDrag(false)
            handleFiles(e.dataTransfer.files)
          }}
        >
          {progress !== null ? (
            <>
              <span>Uploading… {progress}%</span>
              <div className="upload__bar">
                <i style={{ width: `${progress}%` }} />
              </div>
            </>
          ) : (
            <span>
              {isCloudinaryReady ? (
                <>
                  Drop image{multiple ? 's' : ''} here or <u>browse</u>
                </>
              ) : (
                'Cloudinary not configured: add VITE_CLOUDINARY_* to .env'
              )}
            </span>
          )}
          <input
            ref={input}
            type="file"
            accept="image/*"
            multiple={multiple}
            hidden
            onChange={(e) => {
              handleFiles(e.target.files)
              e.target.value = ''
            }}
          />
        </div>
      )}

      {!multiple && (
        <input
          className="upload__url"
          placeholder="…or paste an image URL"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
        />
      )}

      {error && <p className="form__error">{error}</p>}
    </div>
  )
}
