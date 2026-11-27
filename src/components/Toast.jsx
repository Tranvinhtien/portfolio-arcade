import { useEffect } from 'react'
import { useUi } from '../context/UiContext'

export default function Toast() {
  const { toast, setToast } = useUi()
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2400)
    return () => clearTimeout(t)
  }, [toast, setToast])
  if (!toast) return null
  return (
    <div role="status" aria-live="polite" key={toast.id} className="pop-in pointer-events-none fixed bottom-6 left-1/2 z-[120] -translate-x-1/2 rounded-full border-2 border-[#ffd21f] bg-[#041a56] px-5 py-2 font-display text-sm font-bold uppercase tracking-wide text-[#ffd21f] shadow-[0_0_24px_rgba(255,210,31,.5)]">
      ✓ {toast.msg}
    </div>
  )
}
