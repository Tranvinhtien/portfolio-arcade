import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { assets, heroHotspots } from '../data/portfolioData'
import { useUi } from '../context/UiContext'

function Spot({ box, label, onClick, chip, chipMobile, chipPos = 'top', isLogo = false, debug }) {
  const posCls =
    chipPos === 'bottom'
      ? 'top-[calc(100%+2px)]'
      : 'top-[calc(100%+4px)]'
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      style={{ left: `${box.left}%`, top: `${box.top}%`, width: `${box.width}%`, height: `${box.height}%` }}
      className={`group absolute cursor-pointer rounded-xl outline-none transition ${
        debug
          ? 'border-2 border-red-500'
          : isLogo
            ? 'border-0'
            : 'border-0 hover:scale-105'
      }`}
    >
      {/* Hiệu ứng phóng to + lóe sáng trực tiếp trên chữ PORTFOLIO (không đóng khung viền) */}
      {isLogo && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 overflow-hidden opacity-0 transition duration-300 ease-out group-hover:scale-105 group-hover:opacity-100 group-focus-visible:opacity-100"
          style={{
            WebkitMaskImage: 'radial-gradient(ellipse 48% 46% at 50% 50%, #000 52%, transparent 100%)',
            maskImage: 'radial-gradient(ellipse 48% 46% at 50% 50%, #000 52%, transparent 100%)',
          }}
        >
          <span
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse 52% 48% at 50% 50%, rgba(255,232,120,0.45) 0%, rgba(56,189,248,0.22) 55%, transparent 100%)',
            }}
          />
          <span className="sheen-bar absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/75 to-transparent blur-sm" />
        </span>
      )}

      <span
        className={`blink-soft pointer-events-auto cursor-pointer absolute left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#0a3a9a]/90 px-3 py-1 font-display font-bold tracking-wider text-[#ffd21f] shadow-[0_0_16px_rgba(56,189,248,.45)] transition duration-300 group-hover:scale-110 group-hover:bg-[#0d47c8] group-hover:text-white group-hover:shadow-[0_0_24px_rgba(255,210,31,.85)] ${
          isLogo ? 'text-[11px] sm:px-4 sm:py-1.5 sm:text-sm' : 'text-[10px] sm:px-3 sm:py-1 sm:text-xs'
        } ${posCls}`}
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
  const wrapRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 48])
  const opacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 0.92, 0.72])

  return (
    <div ref={wrapRef} className="relative pt-20 sm:pt-16">
      <motion.div
        initial={{ opacity: 0, y: 22, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 170, damping: 24, mass: 0.9 }}
        style={{ y, opacity }}
        className="relative mx-auto w-full max-w-[1100px] select-none will-change-transform"
      >
        <img
          src={assets.hero.cover}
          alt="Portfolio 2024–2026 - Trần Vĩnh Tiến, Graphic Design (máy Arcade)"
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
          isLogo
          debug={debug}
          onClick={() => { play('open'); setStatsOpen(true) }}
        />
        <Spot
          box={heroHotspots.start}
          label="Press Start - vào Stage 01"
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
      </motion.div>
    </div>
  )
}
