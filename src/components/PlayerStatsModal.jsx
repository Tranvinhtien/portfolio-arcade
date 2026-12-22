import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { contact, assets, profile } from '../data/portfolioData'
import { useUi } from '../context/UiContext'
import { MailIcon, PhoneIcon } from './Icons'

export default function PlayerStatsModal() {
  const { statsOpen, setStatsOpen, copy, goTo, play } = useUi()

  useEffect(() => {
    if (!statsOpen) return
    const onKey = (e) => e.key === 'Escape' && (setStatsOpen(false), play('close'))
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [statsOpen, setStatsOpen, play])

  const close = () => { play('close'); setStatsOpen(false) }

  return (
    <AnimatePresence>
      {statsOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-6"
          onClick={close}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Player Stats - Patch Notes 2024–2026"
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border-2 border-[#ffd21f]/70 bg-[#06226b]/95 p-5 text-white shadow-[0_0_50px_rgba(255,210,31,.25)] sm:p-7"
          >
        <button type="button" onClick={close} aria-label="Đóng" className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full border border-white/30 text-lg hover:bg-white/15">✕</button>

        <p className="pr-10 font-display text-[11px] font-semibold uppercase tracking-[0.25em] text-[#ffd21f]">Player Stats • Patch Notes 2024–2026</p>
        <div className="mt-3 flex items-center gap-4">
          <img src={assets.hero.avatar} alt="Chân dung Trần Vĩnh Tiến" width="88" height="88" loading="lazy" decoding="async" className="h-20 w-20 rounded-xl border-2 border-white/85 object-cover object-top sm:h-24 sm:w-24" />
          <div>
            <h2 className="font-display text-2xl font-bold uppercase leading-none sm:text-3xl">{profile.name}</h2>
            <p className="mt-1 font-display text-sm uppercase tracking-widest text-sky-200">{profile.role} · LV.2</p>
          </div>
        </div>

        <ul className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          {profile.stats.map((s) => (
            <li key={s.value} className="rounded-lg border border-white/25 bg-white/5 p-2.5 text-center sm:p-3">
              <div className="font-display text-base font-bold text-[#ffd21f] sm:text-xl">{s.value}</div>
              <div className="mt-1 text-[10px] leading-snug text-sky-100 sm:text-xs">{s.label}</div>
            </li>
          ))}
        </ul>

        <h3 className="mt-6 font-display text-xs font-semibold uppercase tracking-[0.2em] text-sky-200">Patch Notes</h3>
        <ul className="mt-2 space-y-2.5">
          {profile.patchNotes.map((p) => (
            <li key={p.version} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-0.5 h-fit shrink-0 rounded bg-[#ffd21f] px-1.5 py-0.5 font-display text-xs font-bold text-[#0a2a6e]">[{p.version}]</span>
              <span className="text-sky-50">{p.text}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2">
          <button type="button" onClick={() => copy(contact.email)} className="inline-flex items-center gap-1.5 rounded-md border border-white/40 px-3 py-2 font-display text-xs font-semibold uppercase tracking-wide hover:bg-white/15"><MailIcon className="h-3.5 w-3.5" /> Copy Email</button>
          <button type="button" onClick={() => copy(contact.phone)} className="inline-flex items-center gap-1.5 rounded-md border border-white/40 px-3 py-2 font-display text-xs font-semibold uppercase tracking-wide hover:bg-white/15"><PhoneIcon className="h-3.5 w-3.5" /> Copy SĐT</button>
          <button
            type="button"
            onClick={() => { play('start'); setStatsOpen(false); setTimeout(() => goTo('stage-01'), 60) }}
            className="ml-auto rounded-md bg-[#ffd21f] px-4 py-2 font-display text-xs font-bold uppercase tracking-wide text-[#0a2a6e] shadow-[0_0_14px_rgba(255,210,31,.5)] hover:brightness-105"
          >
            Vào Stage 01 →
          </button>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
