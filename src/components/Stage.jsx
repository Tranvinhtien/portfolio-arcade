import { motion } from 'motion/react'
import LayoutImage from './LayoutImage'
import { useUi } from '../context/UiContext'

const ease = [0.22, 1, 0.36, 1]

function Header({ stage, isBlue }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease }}
      className={`mx-auto max-w-[1100px] px-4 pb-6 pt-8 text-[var(--ink)] sm:px-6 sm:pb-10 sm:pt-16 ${isBlue ? '[text-shadow:0_1px_10px_rgba(4,26,86,.35)]' : ''}`}
    >
      <div className="flex items-end gap-3 sm:gap-6">
        <motion.span
          initial={{ opacity: 0, x: -16, scale: 0.92 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: 'spring', stiffness: 200, damping: 22 }}
          className={`font-display text-6xl font-bold leading-[0.82] sm:text-9xl ${isBlue ? 'text-[#ffd21f]' : 'stage-num-outline'}`}
        >
          {stage.number}
        </motion.span>
        <div className="pb-0.5 sm:pb-1">
          <p className="font-display text-[11px] font-bold uppercase tracking-[0.25em] text-[var(--ink-soft)] sm:text-xs sm:tracking-[0.3em]">Stage {stage.number} / 05</p>
          <h2 className="mt-1 font-display text-xl font-bold uppercase leading-tight sm:text-4xl">{stage.title}</h2>
        </div>
      </div>
      <div className="mt-6 grid gap-4 sm:mt-8 sm:gap-5 md:grid-cols-[1fr_1.4fr] md:gap-10">
        <div>
          <p className="font-display text-[11px] font-bold uppercase tracking-[0.25em] text-[var(--ink-soft)]">Thương hiệu</p>
          <ul className="mt-1.5 space-y-0.5 font-display text-sm font-bold sm:mt-2 sm:text-lg">
            {stage.brands.map((b) => <li key={b}>{b}</li>)}
          </ul>
          <p className="mt-2.5 text-xs font-bold text-[var(--accent-ink)] sm:mt-3 sm:text-sm">{stage.subtitle}</p>
        </div>
        <p className="text-sm font-semibold leading-relaxed text-[var(--ink-soft)] sm:text-base">{stage.description}</p>
      </div>
      {stage.problem && (
        <div className="mt-6 grid gap-5 border-t border-[var(--line)] pt-5 sm:mt-8 sm:gap-6 sm:pt-6 md:grid-cols-2 md:gap-10">
          <div>
            <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-[var(--accent-ink)]">Bài toán</p>
            <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[var(--ink-soft)] sm:mt-2 sm:text-base">{stage.problem}</p>
          </div>
          <div>
            <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-[var(--accent-ink)]">Giải pháp</p>
            <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[var(--ink-soft)] sm:mt-2 sm:text-base">{stage.solution}</p>
          </div>
        </div>
      )}
    </motion.header>
  )
}

function BonusHeader({ bonus }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease }}
      className="mx-auto max-w-[1100px] px-4 pb-4 pt-12 text-[var(--ink)] sm:px-6 sm:pt-20"
    >
      <p className="inline-block rounded bg-[#ffd21f] px-2 py-0.5 font-display text-xs font-bold uppercase tracking-[0.25em] text-[#0a2a6e]">{bonus.label}</p>
      <h3 className="mt-2.5 font-display text-xl font-bold uppercase sm:mt-3 sm:text-3xl">{bonus.title}</h3>
      <p className="mt-1 text-sm font-semibold text-[var(--ink-soft)]">{bonus.note}</p>
    </motion.div>
  )
}

export default function Stage({ stage, first }) {
  const { bg } = useUi()
  const isBlue = bg === 'blue'

  return (
    <section id={stage.slug} className="scroll-mt-16" aria-label={`Stage ${stage.number}: ${stage.title}`}>
      {stage.gif && (
        <div className={`w-full overflow-hidden ${first ? 'pt-0' : 'pt-4 sm:pt-8'}`}>
          <img
            src={stage.gif}
            alt=""
            aria-hidden="true"
            width="1280"
            height="400"
            loading="lazy"
            decoding="async"
            className="gif-blend block h-auto w-full object-cover"
          />
        </div>
      )}
      <Header stage={stage} isBlue={isBlue} />
      <div>
        {stage.layouts.map((l, i) => {
          const isBonus = Boolean(stage.bonus && stage.bonus.layout === i)
          const nextIsFullOrBonus =
            (stage.bonus && stage.bonus.layout === i + 1) || stage.layouts[i + 1]?.id === 'stage-05-L4'
          const prevIsFull = stage.layouts[i - 1]?.id === 'stage-05-L4'
          return (
            <div key={l.id}>
              {isBonus && <BonusHeader bonus={stage.bonus} />}
              <LayoutImage
                layout={l}
                alt={`${stage.title} — layout ${i + 1}`}
                roundTop={i === 0 || isBonus || prevIsFull}
                roundBottom={i === stage.layouts.length - 1 || nextIsFullOrBonus}
              />
            </div>
          )
        })}
      </div>
      <div className="h-10 sm:h-20" />
    </section>
  )
}
