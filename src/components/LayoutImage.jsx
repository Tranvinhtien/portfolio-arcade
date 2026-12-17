import { useUi } from '../context/UiContext'

const debug = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('debug')

/** Một ảnh dàn layout (liền mạch kiểu Behance) + hotspot mở file gốc. */
export default function LayoutImage({ layout, alt, roundTop = false, roundBottom = false }) {
  const { openViewer, openBrochure, bg } = useUi()
  const originals = layout.originals.map((o) => o.src)
  const isFullBleed = layout.id === 'stage-05-L4'
  const blueRound =
    bg === 'blue' && !isFullBleed
      ? `${roundTop ? 'rounded-t-2xl sm:rounded-t-3xl' : ''} ${roundBottom ? 'rounded-b-2xl sm:rounded-b-3xl' : ''} overflow-hidden shadow-[0_16px_48px_rgba(2,12,45,0.4)]`
      : ''
  const fullBleedBlue = bg === 'blue' && isFullBleed ? 'my-6 sm:my-10 jiaboo-blue-fade' : ''
  const img = (
    <img
      src={layout.image}
      alt={alt}
      width={layout.width}
      height={layout.height}
      loading="lazy"
      decoding="async"
      draggable="false"
      className="block h-auto w-full"
    />
  )

  const wrapCls = isFullBleed ? `w-full ${fullBleedBlue}` : `mx-auto w-full max-w-[1400px] ${blueRound}`

  if (!layout.hotspots.length || !originals.length) {
    return (
      <div className={wrapCls}>
        <button type="button" onClick={() => openViewer([layout.image], 0)} aria-label={`Xem toàn màn hình: ${alt}`} className="block w-full cursor-zoom-in">
          {img}
        </button>
      </div>
    )
  }

  return (
    <div className={`relative ${wrapCls}`}>
      {img}
      {layout.hotspots.map((h, i) => (
        <button
          key={i}
          type="button"
          onClick={() => (h.brochure ? openBrochure(h.brochure) : openViewer(originals, h.original))}
          aria-label={h.brochure ? `Mở Brochure 3D: ${h.label}` : `Xem file gốc${h.label ? `: ${h.label}` : ''}`}
          style={{ left: `${h.x}%`, top: `${h.y}%`, width: `${h.w}%`, height: `${h.h}%`, transform: h.rotate ? `rotate(${h.rotate}deg)` : undefined }}
          className={`group absolute cursor-zoom-in rounded-md outline-none transition focus-visible:border-[#ffd21f] hover:bg-[#ffd21f]/10 hover:shadow-[0_0_26px_rgba(255,210,31,.6)] ${debug ? 'border-2 border-red-500 bg-red-500/10' : 'border-2 border-transparent hover:border-[#ffd21f] [@media(hover:none)]:border-[#ffd21f]/35'}`}
        >
          {debug && <span className="absolute left-0 top-0 bg-red-600 px-1 text-[10px] font-bold text-white">{i}→{h.original}</span>}
          <span className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/80 px-2.5 py-1 font-display text-[10px] font-semibold text-[#ffd21f] opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100 sm:text-xs">
            {h.brochure ? 'Mở Brochure 3D ⤢' : 'Xem file gốc ⤢'}
          </span>
        </button>
      ))}
    </div>
  )
}
