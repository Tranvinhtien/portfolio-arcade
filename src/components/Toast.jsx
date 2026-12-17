import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useUi } from '../context/UiContext'

export default function Toast() {
  const { toast, setToast } = useUi()
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2400)
    return () => clearTimeout(t)
  }, [toast, setToast])
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          role="status"
          aria-live="polite"
          key={toast.id}
          initial={{ opacity: 0, y: 18, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 420, damping: 28 }}
          className="pointer-events-none fixed bottom-6 left-1/2 z-[120] -translate-x-1/2 rounded-full border-2 border-[#ffd21f] bg-[#041a56] px-5 py-2 font-display text-sm font-bold uppercase tracking-wide text-[#ffd21f] shadow-[0_0_24px_rgba(255,210,31,.5)]"
        >
          ✓ {toast.msg}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
