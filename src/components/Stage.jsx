import LayoutImage from './LayoutImage'
import { useUi } from '../context/UiContext'

function Header({ stage, isBlue }) {
  return (
    <header className={`mx-auto max-w-[1100px] px-6 pb-10 pt-12 text-[var(--ink)] sm:pt-18 ${isBlue ? '[text-shadow:0_1px_10px_rgba(4,26,86,.35)]' : ''}`}>
      <div className="flex items-end gap-4 sm:gap-6">
        <span className={`font-display text-7xl font-bold leading-[0.82] sm:text-9xl ${isBlue ? 'text-[#ffd21f]' : 'stage-num-outline'}`}>
          {stage.number}
        </span>
        <div className="pb-1">
          <p className="font-display text-xs font-bold uppercase tracking-[0.3em] text-[var(--ink-soft)]">Stage {stage.number} / 05</p>
          <h2 className="mt-1 font-display text-2xl font-bold uppercase leading-tight sm:text-4xl">{stage.title}</h2>
        </div>
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-[1fr_1.4fr] md:gap-10">
        <div>
          <p className="font-display text-[11px] font-bold uppercase tracking-[0.25em] text-[var(--ink-soft)]">Thương hiệu</p>
          <ul className="mt-2 space-y-0.5 font-display text-base font-bold sm:text-lg">
            {stage.brands.map((b) => <li key={b}>{b}</li>)}
          </ul>
          <p className="mt-3 text-sm font-bold text-[var(--accent-ink)]">{stage.subtitle}</p>
        </div>
        <p className="text-sm font-semibold leading-relaxed text-[var(--ink-soft)] sm:text-base">{stage.description}</p>
      </div>
      {stage.problem && (
        <div className="mt-8 grid gap-6 border-t border-[var(--line)] pt-6 md:grid-cols-2 md:gap-10">
          <div>
            <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-[var(--accent-ink)]">Bài toán</p>
            <p className="mt-2 text-sm font-semibold leading-relaxed text-[var(--ink-soft)] sm:text-base">{stage.problem}</p>
          </div>
          <div>
            <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-[var(--accent-ink)]">Giải pháp</p>
            <p className="mt-2 text-sm font-semibold leading-relaxed text-[var(--ink-soft)] sm:text-base">{stage.solution}</p>
          </div>
        </div>
      )}
    </header>
  )
}

function BonusHeader({ bonus }) {
  return (
    <div className="mx-auto max-w-[1100px] px-6 pb-4 pt-20 text-[var(--ink)]">
      <p className="inline-block rounded bg-[#ffd21f] px-2 py-0.5 font-display text-xs font-bold uppercase tracking-[0.25em] text-[#0a2a6e]">{bonus.label}</p>
      <h3 className="mt-3 font-display text-2xl font-bold uppercase sm:text-3xl">{bonus.title}</h3>
      <p className="mt-1 text-sm font-semibold text-[var(--ink-soft)]">{bonus.note}</p>
    </div>
  )
}

export default function Stage({ stage, first }) {
  const { bg } = useUi()
  const isBlue = bg === 'blue'

  return (
    <section id={stage.slug} className="scroll-mt-16" aria-label={`Stage ${stage.number}: ${stage.title}`}>
      {stage.gif && (
        <div className="gif-blend w-full pt-8 sm:pt-12">
          <img src={stage.gif} alt="" aria-hidden="true" width="1280" height="400" loading="lazy" decoding="async" className="block h-auto w-full object-cover" />
        </div>
      )}
      <Header stage={stage} isBlue={isBlue} />
      <div>
        {stage.layouts.map((l, i) => (
          <div key={l.id}>
            {stage.bonus && stage.bonus.layout === i && <BonusHeader bonus={stage.bonus} />}
            <LayoutImage layout={l} alt={`${stage.title} — layout ${i + 1}`} priority={first && i === 0} />
          </div>
        ))}
      </div>
      <div className="h-16 sm:h-24" />
    </section>
  )
}
