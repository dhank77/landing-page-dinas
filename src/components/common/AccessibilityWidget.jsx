import { useState } from 'react'
import {
  Eye,
  EyeOff,
  Contrast,
  RotateCcw,
  Plus,
  Minus,
  PanelLeft,
} from 'lucide-react'

export default function AccessibilityWidget() {
  const [open, setOpen] = useState(false)
  const [fontSize, setFontSize] = useState(100)
  const [contrast, setContrast] = useState(false)
  const [grayscale, setGrayscale] = useState(false)

  const toggleContrast = () => {
    setContrast((c) => {
      document.documentElement.style.filter = c ? 'none' : 'contrast(150%)'
      return !c
    })
  }

  const toggleGrayscale = () => {
    setGrayscale((g) => {
      document.documentElement.style.filter = g ? 'none' : 'grayscale(100%)'
      return !g
    })
  }

  const reset = () => {
    setFontSize(100)
    setContrast(false)
    setGrayscale(false)
    document.documentElement.style.filter = 'none'
    document.documentElement.style.fontSize = '100%'
  }

  const increase = () => setFontSize((f) => Math.min(f + 10, 150))
  const decrease = () => setFontSize((f) => Math.max(f - 10, 75))

  return (
    <div className="fixed bottom-20 left-4 z-50">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 px-3 py-2 bg-dinkes-primary text-white rounded-r-lg shadow-lg hover:bg-teal-700 transition-colors"
        title="Aksesibilitas"
      >
        {open ? <PanelLeft className="w-4 h-4" /> : <PanelLeft className="w-4 h-4" />}
        <span className="text-xs font-semibold hidden sm:block">Aksesibilitas</span>
      </button>

      {open && (
        <div className="mt-2 bg-white p-3 rounded-lg shadow-xl border border-gray-200 w-64 animate-fade-in">
          <h3 className="text-xs font-bold text-dinkes-dark uppercase tracking-wider mb-3">Aksesibilitas</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-600">Ukuran Font</span>
              <div className="flex gap-1">
                <button
                  onClick={decrease}
                  className="w-6 h-6 rounded bg-gray-100 text-gray-600 text-[10px] hover:bg-gray-200"
                >
                  <Minus />
                </button>
                <span className="w-6 text-center text-[10px] font-bold text-gray-800">{fontSize}%</span>
                <button
                  onClick={increase}
                  className="w-6 h-6 rounded bg-gray-100 text-gray-600 text-[10px] hover:bg-gray-200"
                >
                  <Plus />
                </button>
              </div>
            </div>
            <button
              onClick={reset}
              className="w-full flex items-center gap-2 px-2 py-2 rounded bg-blue-50 text-blue-700 text-xs font-medium hover:bg-blue-100"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
            <button
              onClick={toggleContrast}
              className="w-full flex items-center justify-between px-2 py-2 rounded bg-gray-100 text-gray-700 text-sm hover:bg-gray-200"
            >
              <span>Kontras Tinggi</span>
              <span className="text-[10px]">{contrast ? 'Aktif' : 'Nonaktif'}</span>
            </button>
            <button
              onClick={toggleGrayscale}
              className="w-full flex items-center justify-between px-2 py-2 rounded bg-gray-100 text-gray-700 text-sm hover:bg-gray-200"
            >
              <span>Mode Grayscale</span>
              <span className="text-[10px]">{grayscale ? 'Aktif' : 'Nonaktif'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

