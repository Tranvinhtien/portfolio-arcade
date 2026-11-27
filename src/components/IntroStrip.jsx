import { useState } from 'react'
import { assets, profile, stages, tools } from '../data/portfolioData'
import { useUi } from '../context/UiContext'

export default function IntroStrip() {
  const { goTo, play } = useUi()
  const [tool, setTool] = useState(null)

  return (
    <div className="mx-auto max-w-5xl px-5 pb-20 pt-6 text-[var(--ink)] sm:px-8 md:pt-10">
      <div className="grid items-center gap-6 md:grid-cols-[210px_1fr] md:gap-10">
        <img
          src={assets.hero.avatar}
          alt="Chân dung Trần Vĩnh Tiến"
          width="420"
          height="420"
          loading="lazy"
          decoding="async"
          className="mx-auto aspect-square w-44 rounded-[28%] border-2 border-white/85 object-cover object-top shadow-[0_0_24px_rgba(147,197,253,.35)] md:w-full"
        />
        <div>
          <p className="font-display text-xs font-bold uppercase tracking-[0.3em] text-[#ffd21f]">Giới thiệu</p>
          <h2 className="mt-1 font-display text-3xl font-bold uppercase leading-tight sm:text-4xl">{profile.name}</h2>
          <p className="mt-3 text-sm font-medium leading-relaxed text-[var(--ink-soft)] sm:text-base">{profile.intro}</p>
        </div>
      </div>

      <div className="mt-10">
        <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-sky-200">Phần mềm &amp; công cụ</p>
        <ul className="mt-3 flex flex-wrap gap-3">
          {tools.map((t) => (
            <li key={t.key}>
              <button
                type="button"
                aria-pressed={tool?.key === t.key}
                aria-label={`${t.name}: ${t.role}`}
                onClick={() => { play('click'); setTool(tool?.key === t.key ? null : t) }}
                className={`grid h-16 w-16 place-items-center rounded-2xl border-2 bg-white/10 transition hover:-translate-y-0.5 hover:bg-white/20 ${tool?.key === t.key ? 'border-[#ffd21f] shadow-[0_0_16px_rgba(255,210,31,.6)]' : 'border-white/30'}`}
              >
                <img src={t.icon} alt={t.key} width="48" height="48" loading="lazy" className="h-12 w-12 object-contain" />
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-3 min-h-6 text-sm text-sky-100" aria-live="polite">
          {tool ? (
            <>
              <b className="font-display uppercase tracking-wide text-[#ffd21f]">{tool.key} · {tool.name}</b> — {tool.role}
            </>
          ) : (
            <span className="opacity-70">Bấm vào từng công cụ để xem vai trò.</span>
          )}
        </p>
      </div>

      <div className="mt-8">
        <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-sky-200">Chọn nhanh Stage</p>
        <ul className="mt-3 flex flex-wrap gap-2.5">
          {stages.map((s) => (
            <li key={s.slug}>
              <button
                type="button"
                onClick={() => { play('start'); goTo(s.slug) }}
                className="group flex items-center gap-2 rounded-lg border-2 border-white/35 bg-white/10 px-3 py-2 font-display font-semibold uppercase transition hover:border-[#ffd21f] hover:bg-[#ffd21f] hover:text-[#0a2a6e]"
              >
                <span className="text-xl leading-none">{s.number}</span>
                <span className="hidden text-[11px] tracking-wider sm:inline">{s.short}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
