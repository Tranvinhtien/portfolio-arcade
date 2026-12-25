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
            className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-sky-200/25 bg-gradient-to-b from-[#0b318f]/94 via-[#072268]/96 to-[#05184e]/98 p-5 text-white shadow-[0_24px_70px_rgba(2,10,36,0.72),0_0_42px_rgba(56,189,248,0.18),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-xl sm:p-7"
          >
            {/* Subtle top ambient highlight */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/70 to-transparent" />

            <button
              type="button"
              onClick={close}
              aria-label="Đóng"
              className="absolute right-4 top-4 grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white/10 text-base text-white/90 ring-1 ring-white/20 transition hover:bg-white/20 hover:text-white"
            >
              ✕
            </button>

            <div className="pr-12">
              <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[#19499d] via-[#186cb6] to-[#178acb] px-3.5 py-1 font-display text-[10px] font-bold uppercase tracking-[0.2em] text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_4px_14px_rgba(23,138,203,0.32)] ring-1 ring-sky-200/35 sm:text-[11px]">
                Player Stats • Patch Notes 2024–2026
              </span>
            </div>

            <div className="mt-4 flex items-center gap-4 sm:gap-5">
              <div className="relative shrink-0">
                <img
                  src={assets.hero.avatar}
                  alt="Chân dung Trần Vĩnh Tiến"
                  width="96"
                  height="96"
                  loading="lazy"
                  decoding="async"
                  className="h-20 w-20 rounded-2xl object-cover object-top shadow-[0_10px_24px_rgba(2,10,36,0.45),0_0_18px_rgba(56,189,248,0.25)] ring-2 ring-sky-200/60 sm:h-24 sm:w-24"
                />
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-2xl font-bold uppercase leading-tight tracking-wide text-white sm:text-3xl">
                  {profile.name}
                </h2>
                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                  <span className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-sky-200 sm:text-sm">
                    {profile.role}
                  </span>
                  <span className="rounded-full bg-[#ffd21f]/18 px-2.5 py-0.5 font-display text-[11px] font-bold uppercase tracking-wider text-[#ffd21f] ring-1 ring-[#ffd21f]/45">
                    LV.2
                  </span>
                </div>
              </div>
            </div>

            <ul className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-3.5">
              {profile.stats.map((s) => (
                <li
                  key={s.value}
                  className="rounded-2xl bg-gradient-to-b from-white/[0.11] to-white/[0.03] px-2.5 py-3 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] ring-1 ring-white/15 sm:px-3.5 sm:py-3.5"
                >
                  <div className="font-display text-base font-bold text-[#ffd21f] [text-shadow:0_0_16px_rgba(255,210,31,0.28)] sm:text-xl">
                    {s.value}
                  </div>
                  <div className="mt-1 text-[10.5px] leading-snug text-sky-100/90 sm:text-xs">
                    {s.label}
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-5 rounded-2xl bg-[#041442]/55 p-4 ring-1 ring-white/12 sm:p-5">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ffd21f] shadow-[0_0_8px_#ffd21f]" />
                <h3 className="font-display text-xs font-bold uppercase tracking-[0.22em] text-sky-200">
                  Patch Notes
                </h3>
              </div>
              <ul className="mt-3 space-y-3">
                {profile.patchNotes.map((p) => (
                  <li key={p.version} className="flex items-start gap-3 text-sm leading-relaxed">
                    <span className="mt-0.5 shrink-0 rounded-full bg-gradient-to-r from-[#ffd21f] to-[#ffbe0b] px-2.5 py-0.5 font-display text-[11px] font-bold tracking-wide text-[#07225c] shadow-[0_2px_10px_rgba(255,210,31,0.25)]">
                      {p.version}
                    </span>
                    <span className="text-[13.5px] text-sky-50/95 sm:text-sm">{p.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => copy(contact.email)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 font-display text-xs font-semibold uppercase tracking-wide text-white ring-1 ring-white/25 transition hover:bg-white/18"
              >
                <MailIcon className="h-3.5 w-3.5 text-sky-200" /> Copy Email
              </button>
              <button
                type="button"
                onClick={() => copy(contact.phone)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 font-display text-xs font-semibold uppercase tracking-wide text-white ring-1 ring-white/25 transition hover:bg-white/18"
              >
                <PhoneIcon className="h-3.5 w-3.5 text-sky-200" /> Copy SĐT
              </button>
              <button
                type="button"
                onClick={() => { play('start'); setStatsOpen(false); setTimeout(() => goTo('stage-01'), 60) }}
                className="ml-auto cursor-pointer rounded-full bg-gradient-to-r from-[#ffd21f] to-[#ffbe0b] px-5 py-2 font-display text-xs font-bold uppercase tracking-wide text-[#07225c] shadow-[0_6px_20px_rgba(255,210,31,0.38)] transition hover:brightness-105"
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
