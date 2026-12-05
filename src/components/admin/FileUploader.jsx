import { useState, useRef } from 'react'
import { Upload, CheckCircle2, AlertCircle } from 'lucide-react'
import { supabase } from '../../config/supabase'

export default function FileUploader({ onUpload, acceptedTypes = '.pdf,.jpg,.jpeg,.png,.webp' }) {
  const [file, setFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [status, setStatus] = useState(null) // 'success' | 'error'
  const [message, setMessage] = useState('')
  const inputRef = useRef(null)

  const handleSelect = async (e) => {
    const selected = e.target.files?.[0]
    if (!selected) return
    setFile(selected)
    setStatus(null)
    setMessage('')

    setUploading(true)
    try {
      const fileExt = selected.name.split('.').pop()
      const bucket = selected.type.startsWith('image/') ? 'article-images' : 'documents'
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`

      const { error: uploadError } = await supabase.storage
        .from(bucket)
        .upload(fileName, selected, { cacheControl: '3600', upsert: false })
      if (uploadError) throw uploadError

      const { data: urlData } = supabase.storage.from(bucket).getPublicUrl(fileName)
      const publicUrl = urlData?.publicUrl
      if (!publicUrl) throw new Error('Gagal mendapatkan URL public file.')

      if (onUpload) onUpload(publicUrl, selected)
      setStatus('success')
      setMessage('Berhasil diunggah.')
    } catch (err) {
      setStatus('error')
      setMessage('Gagal: ' + (err?.message ?? 'unknown error'))
    } finally {
      setUploading(false)
      // reset input agar file yang sama bisa dipilih lagi
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  return (
    <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 text-center bg-gray-50/50 hover:border-dinkes-primary transition-colors">
      <input
        ref={inputRef}
        type="file"
        accept={acceptedTypes}
        className="hidden"
        onChange={handleSelect}
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={uploading}
        className="w-full flex flex-col items-center gap-2 px-6 py-4 bg-white border border-gray-200 rounded-lg text-dinkes-primary font-medium hover:bg-dinkes-primary/5 transition-colors disabled:opacity-50"
      >
        <Upload className={`w-5 h-5 ${uploading ? 'animate-pulse' : ''}`} />
        {uploading
          ? 'Mengunggah...'
          : file
            ? `Ganti file: ${file.name}`
            : 'Pilih file untuk diunggah'}
      </button>
      {file && !uploading && (
        <div className="mt-3 text-xs text-gray-500">
          {file.name} ({Math.round(file.size / 1024)} KB)
        </div>
      )}
      {uploading && (
        <div className="mt-3 w-full bg-gray-200 rounded-full h-2 overflow-hidden">
          <div className="bg-dinkes-primary h-full w-1/2 animate-pulse rounded-full" />
        </div>
      )}
      {status === 'success' && (
        <div className="mt-3 flex items-center justify-center gap-2 text-xs text-green-700">
          <CheckCircle2 className="w-4 h-4" /> {message}
        </div>
      )}
      {status === 'error' && (
        <div className="mt-3 flex items-center justify-center gap-2 text-xs text-red-600">
          <AlertCircle className="w-4 h-4" /> {message}
        </div>
      )}
    </div>
  )
}
