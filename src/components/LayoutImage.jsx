import { useUi } from '../context/UiContext'
import { layoutSprites } from '../data/layoutSprites'

const debug = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('debug')

/** Một cụm layout gồm các ấn phẩm đã tách rời từng thành phần (sprite) + khung nhãn tiêu đề HUD + hover phóng nhẹ & phát sáng theo viền thật. */
export default function LayoutImage({ layout, alt }) {
  const { openViewer, openBrochure, bg } = useUi()
  const isBlue = bg === 'blue'
  const originals = layout.originals.map((o) => o.src)
  const isFullBleed = layout.id === 'stage-05-L4'
  const isBonusPosters = layout.id === 'stage-05-L5'
  const intro = layout.campaignIntro
  const heading = layout.heading
  const sprites = layoutSprites[layout.id] || []

  const wrapCls = isFullBleed
    ? 'my-4 w-full sm:my-8'
    : `mx-auto w-full max-w-[1400px] ${isBonusPosters ? '-mt-4 sm:-mt-8' : ''}`

  // Nhãn tiêu đề dạng thẻ HUD vát góc hiện đại (không giống nút bấm tròn)
  const headingOverlay = heading && (
    <div
      style={{
        ...(heading.right != null ? { right: `${heading.right}%` } : { left: `${heading.x}%` }),
        top: `${heading.y}%`,
      }}
      className={`pointer-events-none absolute z-20 inline-flex items-stretch overflow-hidden rounded-r-md rounded-l-[2px] [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,0_100%)] transition-colors duration-300 ${
        isBlue
          ? 'bg-[#051b58]/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.24),0_6px_20px_rgba(2,10,38,0.38)] ring-1 ring-white/20 backdrop-blur-md'
          : 'bg-[#09328f] shadow-[0_4px_14px_rgba(9,50,143,0.2)]'
      }`}
    >
      <span className="w-1 shrink-0 bg-[#ffd21f] sm:w-1.5" />
      <span className="px-2 py-1 font-display text-[clamp(8.5px,1.35vw,19px)] font-bold uppercase leading-none tracking-[0.05em] text-white sm:px-4 sm:py-2 sm:tracking-[0.1em]">
        {heading.text}
      </span>
    </div>
  )

  const spriteStage = (
    <div
      style={{ aspectRatio: `${layout.width} / ${layout.height}` }}
      className="relative w-full select-none"
    >
      {sprites.map((p, i) => (
        <div
          key={p.src}
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.w}%`,
            height: `${p.h}%`,
            zIndex: p.z,
          }}
          className="pointer-events-none absolute transition-transform duration-300 ease-out will-change-transform has-[button:hover]:z-30 has-[button:hover]:scale-[1.045] has-[button:focus-visible]:z-30 has-[button:focus-visible]:scale-[1.045]"
        >
          <button
            type="button"
            onClick={() => (p.brochure ? openBrochure(p.brochure) : openViewer(originals.length ? originals : [p.src], p.original ?? 0))}
            aria-label={p.brochure ? `Mở Brochure 3D: ${p.label}` : `Xem file gốc${p.label ? `: ${p.label}` : ''}`}
            style={p.hitPoly ? { clipPath: p.hitPoly } : undefined}
            className={`peer pointer-events-auto absolute inset-0 cursor-zoom-in border-0 bg-transparent p-0 outline-none ${
              debug ? 'bg-red-500/25 ring-2 ring-red-500' : ''
            }`}
          />
          <img
            src={p.src}
            alt={p.label || `${alt} - ${i + 1}`}
            width={p.pw}
            height={p.ph}
            loading="lazy"
            decoding="async"
            draggable="false"
            className="sprite-piece-img pointer-events-none block h-full w-full select-none peer-hover:[filter:brightness(1.05)_drop-shadow(0_0_12px_rgba(255,255,255,0.52))_drop-shadow(0_0_24px_rgba(56,189,248,0.46))_drop-shadow(0_14px_24px_rgba(2,10,36,0.36))] peer-focus-visible:[filter:brightness(1.05)_drop-shadow(0_0_12px_rgba(255,255,255,0.52))_drop-shadow(0_0_24px_rgba(56,189,248,0.46))_drop-shadow(0_14px_24px_rgba(2,10,36,0.36))]"
          />
          {debug && (
            <span className="pointer-events-none absolute left-1 top-1 z-30 rounded bg-red-600 px-1 text-[10px] font-bold text-white">
              #{i}→{p.brochure || p.original}
            </span>
          )}
          <span className="pointer-events-none absolute bottom-3 left-1/2 z-20 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md border border-white/30 bg-[#041542]/88 px-2.5 py-1 font-display text-[10px] font-semibold uppercase tracking-wider text-white opacity-0 shadow-lg backdrop-blur-md transition-all duration-200 peer-hover:translate-y-0 peer-hover:opacity-100 peer-focus-visible:translate-y-0 peer-focus-visible:opacity-100 sm:text-[11px]">
            {p.brochure ? 'Mở Brochure 3D' : 'Xem ảnh gốc'}
          </span>
        </div>
      ))}
    </div>
  )

  // Layout mở đầu Stage 01: cụm badge vector + chữ Bài toán/Giải pháp và 2 album Điểm 10+ đã tách rời
  if (intro) {
    return (
      <div className={wrapCls}>
        <div className="px-4 pt-2 pb-3 md:hidden">
          <img
            src={intro.badge}
            alt="Hệ thống nhận diện chiến dịch - Tuyển sinh & Sự kiện đào tạo"
            width={intro.badgeWidth}
            height={intro.badgeHeight}
            loading="lazy"
            decoding="async"
            draggable="false"
            className={`block h-auto w-full max-w-[520px] ${isBlue ? 'drop-shadow-[0_4px_16px_rgba(56,189,248,0.32)]' : ''}`}
          />
        </div>

        <div className="overflow-hidden md:overflow-visible">
          <div className="relative -ml-[97%] -mt-[49%] -mb-[11%] w-[203%] md:m-0 md:w-full">
            <img
              src={intro.badge}
              alt="Hệ thống nhận diện chiến dịch - Tuyển sinh & Sự kiện đào tạo"
              width={intro.badgeWidth}
              height={intro.badgeHeight}
              loading="lazy"
              decoding="async"
              draggable="false"
              style={{ left: '3.04%', top: '7.04%', width: '74.58%' }}
              className={`pointer-events-none absolute z-20 hidden h-auto md:block ${
                isBlue ? 'drop-shadow-[0_6px_20px_rgba(56,189,248,0.32)]' : ''
              }`}
            />
            <div
              style={{ left: '4.43%', top: '43.5%', width: '42%' }}
              className={`pointer-events-none absolute z-20 hidden md:block ${
                isBlue ? 'text-white [text-shadow:0_1px_10px_rgba(2,12,45,0.4)]' : 'text-[#25306c]'
              }`}
            >
              <p className="font-sans text-[clamp(14px,1.52vw,22px)] font-extrabold leading-[1.32] tracking-tight">
                <span className="block">{intro.roleTitle}</span>
                <span className="block">{intro.roleSub}</span>
              </p>
              <div className={`mt-[2.8%] space-y-[2.2%] text-[clamp(11.5px,1.08vw,15.5px)] font-medium leading-[1.52] ${isBlue ? 'text-white/90' : 'text-[#25306c]/95'}`}>
                <p>
                  <b className={`font-bold ${isBlue ? 'text-[#ffd21f]' : 'text-[#1c265e]'}`}>• Bài toán: </b>
                  {intro.problem}
                </p>
                <p>
                  <b className={`font-bold ${isBlue ? 'text-[#ffd21f]' : 'text-[#1c265e]'}`}>• Giải pháp: </b>
                  {intro.solution}
                </p>
              </div>
            </div>

            {spriteStage}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`relative ${wrapCls}`}>
      {headingOverlay}
      {spriteStage}
    </div>
  )
}
