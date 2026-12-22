import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { assets, profile, stages, tools } from '../data/portfolioData'
import { useUi } from '../context/UiContext'

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.055 } },
}
const itemVariants = {
  hidden: { opacity: 0, y: 14, scale: 0.94 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 260, damping: 22 } },
}

export default function IntroStrip() {
  const { goTo, play } = useUi()
  const [tool, setTool] = useState(null)

  return (
    <div className="mx-auto max-w-5xl px-4 pb-12 pt-4 text-[var(--ink)] sm:px-8 sm:pb-20 md:pt-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="grid items-center gap-5 md:grid-cols-[210px_1fr] md:gap-10"
      >
        <motion.img
          src={assets.hero.avatar}
          alt="Chân dung Trần Vĩnh Tiến"
          width="420"
          height="420"
          loading="lazy"
          decoding="async"
          whileHover={{ scale: 1.03, rotate: -1 }}
          transition={{ type: 'spring', stiffness: 280, damping: 20 }}
          className="mx-auto aspect-square w-36 rounded-[28%] border-2 border-white/85 object-cover object-top shadow-[0_0_24px_rgba(147,197,253,.35)] sm:w-44 md:w-full"
        />
        <div className="text-center md:text-left">
          <p className="font-display text-xs font-bold uppercase tracking-[0.3em] text-[#ffd21f]">Giới thiệu</p>
          <h2 className="mt-1 font-display text-2xl font-bold uppercase leading-tight sm:text-4xl">{profile.name}</h2>
          <p className="mt-2.5 text-left text-sm font-medium leading-relaxed text-[var(--ink-soft)] sm:mt-3 sm:text-base">{profile.intro}</p>
        </div>
      </motion.div>

      <div className="mt-8 text-center sm:mt-10 md:text-left">
        <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-sky-200">Phần mềm &amp; công cụ</p>
        <motion.ul
          variants={listVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-3 flex flex-wrap justify-center gap-2 sm:gap-3 md:justify-start"
        >
          {tools.map((t) => (
            <motion.li key={t.key} variants={itemVariants}>
              <motion.button
                type="button"
                aria-pressed={tool?.key === t.key}
                aria-label={`${t.name}: ${t.role}`}
                whileHover={{ y: -3, scale: 1.1 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                onClick={() => {
                  play('click')
                  setTool(tool?.key === t.key ? null : t)
                }}
                className={`group relative grid h-13 w-13 cursor-pointer place-items-center overflow-hidden rounded-xl border bg-white/10 transition-all hover:border-white/75 hover:bg-white/20 hover:shadow-[0_0_22px_rgba(255,255,255,0.5),0_0_34px_rgba(56,189,248,0.42)] sm:h-16 sm:w-16 sm:rounded-2xl ${
                  tool?.key === t.key
                    ? 'scale-105 border-white/85 bg-white/25 shadow-[0_0_18px_rgba(255,255,255,0.45)]'
                    : 'border-white/25'
                }`}
              >
                <span aria-hidden="true" className="sheen-bar pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/55 to-transparent blur-[2px]" />
                <img src={t.icon} alt={t.key} width="48" height="48" loading="lazy" className="relative z-10 h-9 w-9 object-contain sm:h-12 sm:w-12" />
              </motion.button>
            </motion.li>
          ))}
        </motion.ul>
        <div className="mt-3 min-h-6 text-xs text-sky-100 sm:text-sm" aria-live="polite">
          <AnimatePresence mode="wait">
            {tool ? (
              <motion.p
                key={tool.key}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
              >
                <b className="font-display uppercase tracking-wide text-[#ffd21f]">{tool.key} · {tool.name}</b> - {tool.role}
              </motion.p>
            ) : (
              <motion.p
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                Bấm vào từng công cụ để xem vai trò.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-6 text-center sm:mt-8 md:text-left">
        <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-sky-200">Chọn nhanh Stage</p>
        <motion.ul
          variants={listVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-3 flex flex-wrap justify-center gap-2 sm:gap-2.5 md:justify-start"
        >
          {stages.map((s) => (
            <motion.li key={s.slug} variants={itemVariants}>
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.07 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                onClick={() => { play('start'); goTo(s.slug) }}
                className="group relative flex cursor-pointer items-center gap-1.5 overflow-hidden rounded-lg border border-white/35 bg-white/10 px-3 py-1.5 font-display font-semibold uppercase transition-all hover:border-white/80 hover:bg-white/25 hover:text-white hover:shadow-[0_0_22px_rgba(255,255,255,0.5),0_0_34px_rgba(56,189,248,0.45)] sm:gap-2 sm:py-2"
              >
                <span aria-hidden="true" className="sheen-bar pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/55 to-transparent opacity-0 blur-[2px] transition-opacity group-hover:opacity-100" />
                <span className="text-lg leading-none sm:text-xl">{s.number}</span>
                <span className="text-[10px] tracking-wider sm:text-[11px]">{s.short}</span>
              </motion.button>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </div>
  )
}
