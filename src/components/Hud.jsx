import { motion, useScroll, useSpring } from 'motion/react'
import { useUi } from '../context/UiContext'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator } from '@/components/liquid-glass/glass-button-group'

export default function Hud() {
  const { bg, setBg, sfx, setSfx, hr, setHr, active, pct, goTo, scrollTop, play, hudTone } = useUi()
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 })

  const label = hr
    ? 'HR QUICK VIEW'
    : active === 'start'
      ? 'START SCREEN'
      : active === 'videos'
        ? 'VIDEO SHOWCASE'
        : active === 'finale'
          ? 'ALL STAGES CLEARED!'
          : `STAGE ${active.slice(-2)} / 05`

  const groupTone = hudTone === 'light' ? 'text-[#07225c]' : 'text-white'

  return (
    <header
      data-tone={hudTone}
      className="fixed inset-x-0 top-0 z-50 bg-[var(--glass)] text-[var(--ink)] backdrop-blur-xl transition-colors duration-300 [box-shadow:0_1px_0_var(--line)]"
    >
      <div className="mx-auto flex max-w-[1500px] flex-wrap items-center gap-x-4 gap-y-1.5 px-3 py-2 sm:px-5 md:flex-nowrap">
        <button
          type="button"
          onClick={() => { play('click'); scrollTop() }}
          className="order-1 flex shrink-0 items-center gap-2 text-left"
          aria-label="Về đầu trang"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#ffd21f] font-display text-sm font-bold text-[#0a2a6e] shadow-[0_0_12px_rgba(255,210,31,.55)]">VT</span>
          <span className="font-display text-[11px] font-semibold uppercase leading-tight tracking-wide sm:text-xs">
            <span className="hidden sm:inline">TRAN VINH TIEN - PORTFOLIO 2024–2026</span>
            <span className="sm:hidden">TRAN VINH TIEN</span>
          </span>
        </button>

        <div className="order-3 w-full md:order-2 md:mx-auto md:w-auto md:min-w-[240px] md:max-w-md md:flex-1">
          <div className="mb-0.5 flex items-center justify-between font-display text-[11px] font-semibold uppercase tracking-widest">
            <span>{label}</span>
            <span className="tabular-nums">{hr ? '-' : `${pct}%`}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full border border-[var(--line)] bg-[var(--ink)]/10" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Tiến độ cuộn">
            <motion.div
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#ffd21f] to-[#34d1ff]"
              style={{ scaleX: hr ? 1 : smoothProgress }}
            />
          </div>
        </div>

        <nav className="order-2 ml-auto flex items-center gap-2 md:order-3" aria-label="Điều khiển">
          <GlassButtonGroup
            size="sm"
            material="tinted"
            aria-label="Điều khiển hiển thị"
            className="bg-[#0d47c8] font-display text-[11px] font-semibold uppercase tracking-wide text-white"
          >
            <GlassButtonGroupItem
              onClick={() => { setBg(bg === 'white' ? 'blue' : 'white'); play('swap') }}
              aria-label="Đổi nền khu trưng bày"
              className="px-2.5 text-[11px] font-semibold uppercase"
            >
              Nền: {bg === 'white' ? 'Trắng' : 'Xanh'}
            </GlassButtonGroupItem>
            <GlassButtonGroupSeparator />
            <GlassButtonGroupItem
              onClick={() => { const n = !sfx; setSfx(n); if (n) setTimeout(() => play('click'), 0) }}
              aria-pressed={sfx}
              className="px-2.5 text-[11px] font-semibold uppercase"
            >
              SFX: {sfx ? 'ON' : 'OFF'}
            </GlassButtonGroupItem>
            <GlassButtonGroupSeparator />
            <GlassButtonGroupItem
              onClick={() => { play(hr ? 'close' : 'open'); setHr(!hr) }}
              aria-pressed={hr}
              className="px-2.5 text-[11px] font-semibold uppercase"
            >
              HR<span className="hidden sm:inline">&nbsp;Quick View</span>
            </GlassButtonGroupItem>
          </GlassButtonGroup>

          <GlassButton
            size="sm"
            material="tinted"
            onClick={() => { play('start'); goTo('finale') }}
            className="bg-[#ffd21f] px-3.5 font-display text-[11px] font-bold uppercase tracking-wide text-[#0a2a6e]"
          >
            Contact
          </GlassButton>
        </nav>
      </div>
    </header>
  )
}
