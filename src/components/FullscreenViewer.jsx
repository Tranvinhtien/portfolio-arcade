import { useCallback, useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useUi } from '../context/UiContext'

export default function FullscreenViewer() {
  const { viewer, setViewer, play } = useUi()
  const touch = useRef(null)
  const items = viewer?.items
  const index = viewer?.index ?? 0

  const close = useCallback(() => { setViewer(null); play('close') }, [setViewer, play])
  const step = useCallback(
    (d) => {
      setViewer((v) => (v && v.items.length > 1 ? { ...v, index: (v.index + d + v.items.length) % v.items.length } : v))
      play('swap')
    },
    [setViewer, play],
  )

  useEffect(() => {
    if (!viewer) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowLeft') step(-1)
      else if (e.key === 'ArrowRight') step(1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [viewer, close, step])

  // Preload ảnh kế bên (bỏ qua video .mp4)
  useEffect(() => {
    if (!items || items.length < 2) return
    ;[(index + 1) % items.length, (index - 1 + items.length) % items.length].forEach((i) => {
      if (typeof items[i] === 'string' && !items[i].endsWith('.mp4')) new Image().src = items[i]
    })
  }, [items, index])

  const current = items?.[index]
  const isVideo = typeof current === 'string' && current.endsWith('.mp4')
  const arrow = 'absolute top-1/2 z-10 grid h-14 w-10 -translate-y-1/2 place-items-center text-5xl font-extralight leading-none text-white/70 transition hover:text-white sm:w-14'

  return (
    <AnimatePresence>
      {viewer && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95"
          role="dialog"
          aria-modal="true"
          aria-label={isVideo ? 'Trình phát video toàn màn hình' : 'Xem file thiết kế gốc'}
          onClick={close}
          onTouchStart={(e) => { touch.current = e.touches[0].clientX }}
          onTouchEnd={(e) => {
            if (touch.current == null) return
            const dx = e.changedTouches[0].clientX - touch.current
            touch.current = null
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1)
          }}
        >
          {isVideo ? (
            <motion.video
              key={current}
              src={current}
              controls
              autoPlay
              playsInline
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[92vh] max-w-[94vw] rounded-lg bg-black object-contain shadow-2xl"
            />
          ) : (
            <motion.img
              key={current}
              src={current}
              alt=""
              draggable="false"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[94vh] max-w-[96vw] select-none object-contain"
            />
          )}
          <button type="button" aria-label="Đóng" onClick={(e) => { e.stopPropagation(); close() }} className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full text-xl text-white/80 transition hover:bg-white/15 hover:text-white">✕</button>
          {items.length > 1 && (
            <>
              <button type="button" aria-label="Ảnh trước" onClick={(e) => { e.stopPropagation(); step(-1) }} className={`${arrow} left-1 sm:left-3`}>‹</button>
              <button type="button" aria-label="Ảnh sau" onClick={(e) => { e.stopPropagation(); step(1) }} className={`${arrow} right-1 sm:right-3`}>›</button>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
