import { useState } from 'react'
import { Upload, Image } from 'lucide-react'
import { supabase } from '../../config/supabase'

export default function FileUploader({ onUpload, acceptedTypes = '.pdf,.jpg,.jpeg,.png,.webp' }) {
  const [file, setFile] = useState(null)
  const [uploading, setUploading] = false
  const [progress, setProgress] = useState(0)

  const handleSelect = (e) => {
    setFile(e.target.files?.[0] ?? null)
  }

  const handleUpload = async (e) => {
    e.preventDefault()
    if (!file) return

    setUploading(true)
    setProgress(0)

    try {
      const fileExt = file.name.split('.').pop()
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`
      const bucket = file.type.includes('image') ? 'article-images' : 'documents'

      const { error: uploadError } = await supabase.storage
        .from(bucket)
        .upload(fileName, file, {
          cacheControl: '3600',
          upsert: false,
        })

      if (uploadError) throw uploadError

      const { data: urlData } = supabase.storage.from(bucket).getPublicUrl(fileName)
      const publicUrl = urlData.publicUrl

      if (onUpload) onUpload(publicUrl, file)
    } catch (err) {
      console.error('Upload error:', err)
      alert('Gagal mengunggah file: ' + err.message)
    } finally {
      setUploading(false)
      setProgress(0)
      setFile(null)
    }
  }

  return (
    <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center bg-gray-50/50 hover:border-dinkes-primary transition-colors">
      <input type="file" accept={acceptedTypes} className="hidden" onChange={handleSelect} />
      <button
        onClick={() => document.querySelector('input[type=file]').click()}
        disabled={uploading}
        className="w-full flex flex-col items-center gap-2 px-6 py-4 bg-white border border-gray-200 rounded-lg text-dinkes-primary font-medium hover:bg-dinkes-primary/5 transition-colors disabled:opacity-50"
      >
        <Upload className="w-5 h-5" />
        {file ? `Ganti file: ${file.name}` : 'Pilih file untuk diunggah'}
      </button>
      {file && (
        <div className="mt-3 text-xs text-gray-500">
          {file.name} ({Math.round(file.size / 1024)} KB)
        </div>
      )}
      {uploading && (
        <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
          <div className="bg-dinkes-primary h-2 rounded-full transition-all" style={{ width: `${progress}%` }} />
        </div>
      )}
    </div>
  )
}

