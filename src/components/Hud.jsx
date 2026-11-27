import { useUi } from '../context/UiContext'

const base =
  'h-8 shrink-0 rounded-md border border-[var(--line)] px-2 sm:px-3 font-display text-[10px] sm:text-xs font-semibold uppercase tracking-wide text-[var(--ink)] transition hover:bg-[var(--ink)]/15 active:translate-y-px'

export default function Hud() {
  const { bg, setBg, sfx, setSfx, hr, setHr, active, pct, goTo, scrollTop, play, hudTone } = useUi()

  const label = hr
    ? 'HR QUICK VIEW'
    : active === 'start'
      ? 'START SCREEN'
      : active === 'videos'
        ? 'VIDEO SHOWCASE'
        : active === 'finale'
          ? 'ALL STAGES CLEARED!'
          : `STAGE ${active.slice(-2)} / 05`

  return (
    <header
      data-tone={hudTone}
      className="fixed inset-x-0 top-0 z-50 border-b border-[var(--line)] bg-[var(--glass)] text-[var(--ink)] backdrop-blur-md transition-colors duration-300"
    >
      <div className="mx-auto flex max-w-[1500px] flex-wrap items-center gap-x-4 gap-y-1 px-3 py-1.5 sm:px-5 md:flex-nowrap md:py-2">
        <button
          type="button"
          onClick={() => { play('click'); scrollTop() }}
          className="order-1 flex shrink-0 items-center gap-2 text-left"
          aria-label="Về đầu trang"
        >
          <span className="grid h-8 w-8 place-items-center rounded-md bg-[#ffd21f] font-display text-sm font-bold text-[#0a2a6e] shadow-[0_0_12px_rgba(255,210,31,.6)]">VT</span>
          <span className="font-display text-[11px] font-semibold uppercase leading-tight tracking-wide sm:text-xs">
            <span className="hidden sm:inline">TRAN VINH TIEN — PORTFOLIO 2024–2026</span>
            <span className="sm:hidden">TRAN VINH TIEN</span>
          </span>
        </button>

        <div className="order-3 w-full md:order-2 md:mx-auto md:w-auto md:min-w-[260px] md:max-w-md md:flex-1">
          <div className="mb-0.5 flex items-center justify-between font-display text-[10px] font-semibold uppercase tracking-widest sm:text-[11px]">
            <span>{label}</span>
            <span className="tabular-nums">{hr ? '—' : `${pct}%`}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-sm border border-[var(--line)] bg-[var(--ink)]/10" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Tiến độ cuộn">
            <div className="h-full bg-gradient-to-r from-[#ffd21f] to-[#34d1ff] transition-[width] duration-200 ease-out" style={{ width: `${hr ? 100 : pct}%` }} />
          </div>
        </div>

        <nav className="order-2 ml-auto flex items-center gap-1.5 md:order-3" aria-label="Điều khiển">
          <button type="button" className={base} onClick={() => { setBg(bg === 'white' ? 'blue' : 'white'); play('swap') }} aria-label="Đổi nền khu trưng bày">
            Nền: {bg === 'white' ? 'Trắng' : 'Xanh'}
          </button>
          <button type="button" className={base} onClick={() => { const n = !sfx; setSfx(n); if (n) setTimeout(() => play('click'), 0) }} aria-pressed={sfx}>
            SFX: {sfx ? 'ON' : 'OFF'}
          </button>
          <button
            type="button"
            className={`${base} ${hr ? 'bg-[var(--ink)]/20' : ''}`}
            onClick={() => { play(hr ? 'close' : 'open'); setHr(!hr) }}
            aria-pressed={hr}
          >
            HR<span className="hidden sm:inline">&nbsp;Quick View</span>
          </button>
          <button
            type="button"
            onClick={() => { play('start'); goTo('finale') }}
            className="h-8 shrink-0 rounded-md bg-[#ffd21f] px-2.5 font-display text-[10px] font-bold uppercase tracking-wide text-[#0a2a6e] shadow-[0_0_14px_rgba(255,210,31,.55)] transition hover:brightness-105 active:translate-y-px sm:px-3 sm:text-xs"
          >
            Contact
          </button>
        </nav>
      </div>
    </header>
  )
}
