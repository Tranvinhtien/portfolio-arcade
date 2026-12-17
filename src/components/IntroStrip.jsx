import { useState } from 'react'
import { assets, profile, stages, tools } from '../data/portfolioData'
import { useUi } from '../context/UiContext'

export default function IntroStrip() {
  const { goTo, play } = useUi()
  const [tool, setTool] = useState(null)
  const [clickedOnce, setClickedOnce] = useState(false)

  return (
    <div className="mx-auto max-w-5xl px-4 pb-12 pt-4 text-[var(--ink)] sm:px-8 sm:pb-20 md:pt-10">
      <div className="grid items-center gap-5 md:grid-cols-[210px_1fr] md:gap-10">
        <img
          src={assets.hero.avatar}
          alt="Chân dung Trần Vĩnh Tiến"
          width="420"
          height="420"
          loading="lazy"
          decoding="async"
          className="mx-auto aspect-square w-36 rounded-[28%] border-2 border-white/85 object-cover object-top shadow-[0_0_24px_rgba(147,197,253,.35)] sm:w-44 md:w-full"
        />
        <div className="text-center md:text-left">
          <p className="font-display text-xs font-bold uppercase tracking-[0.3em] text-[#ffd21f]">Giới thiệu</p>
          <h2 className="mt-1 font-display text-2xl font-bold uppercase leading-tight sm:text-4xl">{profile.name}</h2>
          <p className="mt-2.5 text-left text-sm font-medium leading-relaxed text-[var(--ink-soft)] sm:mt-3 sm:text-base">{profile.intro}</p>
        </div>
      </div>

      <div className="mt-8 text-center sm:mt-10 md:text-left">
        <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-sky-200">Phần mềm &amp; công cụ</p>
        <ul className="mt-3 flex flex-wrap justify-center gap-2 sm:gap-3 md:justify-start">
          {tools.map((t, idx) => (
            <li key={t.key}>
              <button
                type="button"
                aria-pressed={tool?.key === t.key}
                aria-label={`${t.name}: ${t.role}`}
                style={!clickedOnce ? { animationDelay: `${idx * 0.22}s` } : undefined}
                onClick={() => {
                  setClickedOnce(true)
                  play('click')
                  setTool(tool?.key === t.key ? null : t)
                }}
                className={`grid h-13 w-13 cursor-pointer place-items-center rounded-xl border-2 bg-white/10 transition hover:-translate-y-0.5 hover:border-[#ffd21f] hover:bg-white/20 sm:h-16 sm:w-16 sm:rounded-2xl ${
                  tool?.key === t.key
                    ? 'border-[#ffd21f] shadow-[0_0_16px_rgba(255,210,31,.6)]'
                    : !clickedOnce
                      ? 'tool-hint border-white/30'
                      : 'border-white/30'
                }`}
              >
                <img src={t.icon} alt={t.key} width="48" height="48" loading="lazy" className="h-9 w-9 object-contain sm:h-12 sm:w-12" />
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-3 min-h-6 text-xs text-sky-100 sm:text-sm" aria-live="polite">
          {tool ? (
            <>
              <b className="font-display uppercase tracking-wide text-[#ffd21f]">{tool.key} · {tool.name}</b> — {tool.role}
            </>
          ) : (
            <span className="opacity-70">Bấm vào từng công cụ để xem vai trò.</span>
          )}
        </p>
      </div>

      <div className="mt-6 text-center sm:mt-8 md:text-left">
        <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-sky-200">Chọn nhanh Stage</p>
        <ul className="mt-3 flex flex-wrap justify-center gap-2 sm:gap-2.5 md:justify-start">
          {stages.map((s) => (
            <li key={s.slug}>
              <button
                type="button"
                onClick={() => { play('start'); goTo(s.slug) }}
                className="group flex items-center gap-1.5 rounded-lg border-2 border-white/35 bg-white/10 px-3 py-1.5 font-display font-semibold uppercase transition hover:border-[#ffd21f] hover:bg-[#ffd21f] hover:text-[#0a2a6e] sm:gap-2 sm:py-2"
              >
                <span className="text-lg leading-none sm:text-xl">{s.number}</span>
                <span className="text-[10px] tracking-wider sm:text-[11px]">{s.short}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
