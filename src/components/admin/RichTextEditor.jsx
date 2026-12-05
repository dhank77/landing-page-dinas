import { useState, useRef, useEffect } from 'react'

export default function RichTextEditor({ value, onChange }) {
  const [html, setHtml] = useState(value || '')
  const editorRef = useRef(null)

  useEffect(() => {
    setHtml(value || '')
  }, [value])

  const handleChange = (e) => {
    const content = e.currentTarget.innerHTML
    setHtml(content)
    onChange(content)
  }

  const format = (command, value = null) => {
    document.execCommand(command, false, value)
    const content = editorRef.current.innerHTML
    setHtml(content)
    onChange(content)
  }

  return (
    <div className="border border-gray-300 rounded-lg shadow-sm focus-within:ring-2 focus-within:ring-dinkes-primary">
      <div className="flex flex-wrap gap-1 p-2 border-b border-gray-200 bg-gray-50">
        <button onClick={() => format('bold')} className="p-2 hover:bg-gray-200 rounded text-sm" title="Bold">
          <b>B</b>
        </button>
        <button onClick={() => format('italic')} className="p-2 hover:bg-gray-200 rounded text-sm" title="Italic">
          <i>I</i>
        </button>
        <button onClick={() => format('underline')} className="p-2 hover:bg-gray-200 rounded text-sm" title="Underline">
          <u>U</u>
        </button>
        <button onClick={() => format('insertUnorderedList')} className="p-2 hover:bg-gray-200 rounded text-sm" title="List">
          <span className="line-through">•</span>
        </button>
        <button onClick={() => format('insertOrderedList')} className="p-2 hover:bg-gray-200 rounded text-sm" title="Numbered List">
          1.
        </button>
        <button
          onClick={() => format('insertLink', prompt('Masukkan URL:'))}
          className="p-2 hover:bg-gray-200 rounded text-sm" title="Link"
        >
          🔗
        </button>
        <button onClick={() => format('insertImage', prompt('Masukkan URL gambar:'))} className="p-2 hover:bg-gray-200 rounded text-sm" title="Gambar">
          🖼️
        </button>
        <button onClick={() => format('formatBlock', '<blockquote>')} className="p-2 hover:bg-gray-200 rounded text-sm" title="Quote">
          "
        </button>
        <button
          onClick={() => {
            editorRef.current.focus()
            document.execCommand('selectAll')
            document.execCommand('delete', false, '')
            setHtml('')
            onChange('')
          }}
          className="p-2 hover:bg-gray-200 rounded text-sm text-red-600" title="Hapus Semua"
        >
          ❌
        </button>
      </div>
      <div
        ref={editorRef}
        contentEditable
        onInput={handleChange}
        className="min-h-[300px] p-4 bg-white text-gray-900 outline-none focus-visible:ring-2 focus-visible:ring-dinkes-primary rounded-b-lg break-words"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  )
}

