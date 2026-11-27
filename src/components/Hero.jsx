import { assets, heroHotspots } from '../data/portfolioData'
import { useUi } from '../context/UiContext'

function Spot({ box, label, onClick, chip, chipMobile, chipPos = 'top', debug }) {
  const posCls =
    chipPos === 'bottom'
      ? 'top-[calc(100%+2px)]'
      : 'top-[calc(100%+2px)] sm:top-auto sm:bottom-[calc(100%-2px)]'
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      style={{ left: `${box.left}%`, top: `${box.top}%`, width: `${box.width}%`, height: `${box.height}%` }}
      className={`group absolute rounded-xl outline-none transition hover:bg-[#ffd21f]/10 hover:shadow-[0_0_30px_rgba(255,210,31,.55)] focus-visible:bg-[#ffd21f]/10 ${debug ? 'border-2 border-red-500' : 'border-2 border-transparent hover:border-[#ffd21f]/80 focus-visible:border-[#ffd21f]'}`}
    >
      <span
        className={`blink-soft pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#ffd21f]/70 bg-[#041a56]/90 px-2 py-0.5 font-display text-[8px] font-semibold tracking-wider text-[#ffd21f] shadow-lg sm:px-2.5 sm:py-1 sm:text-[11px] ${posCls}`}
      >
        {chipMobile ? (
          <>
            <span className="sm:hidden">{chipMobile}</span>
            <span className="hidden sm:inline">{chip}</span>
          </>
        ) : (
          chip
        )}
      </span>
    </button>
  )
}

export default function Hero() {
  const { setStatsOpen, setHr, goTo, play } = useUi()
  const debug = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('debug')

  return (
    <div className="relative pt-20 sm:pt-16">
      <div className="relative mx-auto w-full max-w-[1100px] select-none">
        <img
          src={assets.hero.cover}
          alt="Portfolio 2024–2026 — Trần Vĩnh Tiến, Graphic Design (máy Arcade)"
          width="2000"
          height="1175"
          fetchPriority="high"
          decoding="async"
          draggable="false"
          className="hero-mask block w-full"
        />
        <Spot
          box={heroHotspots.stats}
          label="Mở Player Stats và Patch Notes"
          chip="✦ CLICK PORTFOLIO • PLAYER STATS"
          chipPos="bottom"
          debug={debug}
          onClick={() => { play('open'); setStatsOpen(true) }}
        />
        <Spot
          box={heroHotspots.start}
          label="Press Start — vào Stage 01"
          chip="▶ PRESS START"
          chipMobile="▶ START"
          debug={debug}
          onClick={() => { play('start'); goTo('stage-01') }}
        />
        <Spot
          box={heroHotspots.hr}
          label="Mở HR Quick View"
          chip="★ HR QUICK VIEW"
          chipMobile="★ HR VIEW"
          debug={debug}
          onClick={() => { play('open'); setHr(true) }}
        />
      </div>
    </div>
  )
}
