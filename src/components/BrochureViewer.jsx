import { useCallback, useEffect, useState } from 'react'
import { brochures } from '../data/portfolioData'
import { useUi } from '../context/UiContext'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator } from '@/components/liquid-glass/glass-button-group'

/**
 * Một cánh giấy 2 mặt (front = mặt trong hoặc mặt ngoài, back = mặt đối diện).
 * Cắt chính xác từng cánh bằng background-size & background-position từ ảnh gốc.
 */
function Face({ src, index, total, back = false, shade = 0 }) {
  const posX = total === 1 ? 0 : (index / (total - 1)) * 100
  return (
    <div
      style={{
        backgroundImage: `url(${src})`,
        backgroundSize: `${total * 100}% 100%`,
        backgroundPosition: `${posX}% 50%`,
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        transform: back ? 'rotateY(180deg)' : undefined,
      }}
      className="absolute inset-0 bg-white bg-no-repeat shadow-inner"
    >
      {shade > 0 && (
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{ background: `rgba(4, 18, 56, ${shade})` }}
        />
      )}
    </div>
  )
}

/** Atropine — Brochure gấp đôi 2 cánh (4 trang) */
function BiFold({ b, state, flipped }) {
  // state: 0 = gấp (bìa trước), 1 = mở 3D 45°, 2 = trải phẳng 0°
  const leftAngle = state === 0 ? 176 : state === 1 ? 52 : 0
  // Khi gấp lại (state=0), dịch sang trái 25% để bìa trước nằm chính giữa màn hình
  const shiftX = state === 0 ? (flipped ? 25 : -25) : 0

  return (
    <div
      className="relative h-full w-full transition-transform duration-700 ease-out"
      style={{
        transformStyle: 'preserve-3d',
        transform: `translateX(${shiftX}%) rotateY(${flipped ? 180 : 0}deg)`,
      }}
    >
      {/* Cánh phải cố định (mặt trước: Inside Right; mặt sau: Outside Left = Bìa sau) */}
      <div
        className="absolute right-0 top-0 h-full w-1/2"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <Face src={b.inside} index={1} total={2} shade={state === 1 ? 0.06 : 0} />
        <Face src={b.outside} index={0} total={2} back shade={0} />
      </div>

      {/* Cánh trái gắn bản lề ở gáy giữa (mặt trước: Inside Left; mặt sau: Outside Right = Bìa trước) */}
      <div
        className="absolute left-0 top-0 h-full w-1/2 origin-right transition-transform duration-700 ease-out"
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateY(${leftAngle}deg)`,
        }}
      >
        <Face src={b.inside} index={0} total={2} shade={state === 1 ? 0.14 : 0} />
        <Face src={b.outside} index={1} total={2} back shade={state === 1 ? 0.08 : 0} />
      </div>
    </div>
  )
}

/** Ortho-K — Brochure gấp 4 zic-zac chữ W (8 trang) */
function Accordion4({ b, state, flipped }) {
  // state: 0 = gấp gọn (~78°), 1 = mở 3D chữ W (~42°), 2 = trải phẳng (0°)
  const a = state === 0 ? 78 : state === 1 ? 42 : 0
  // Tính độ dịch ngang để toàn bộ chuỗi 4 cánh luôn nằm cân giữa màn hình
  const rad = (a * Math.PI) / 180
  const projWidth = 4 * Math.cos(rad) // tổng chiều rộng thực tế theo đơn vị 1 cánh
  const shiftPanels = (4 - projWidth) / 2 // dịch sang phải tính theo % của 1 cánh (mỗi cánh = 25%)
  const shiftPct = shiftPanels * 25
  const shadeOdd = state === 2 ? 0 : state === 1 ? 0.12 : 0.22
  const shadeEven = state === 2 ? 0 : state === 1 ? 0.04 : 0.08

  // Mặt trước mặc định là Outside (có Bìa trước), mặt sau là Inside (đảo ngược thứ tự 3-i)
  const Panel = ({ i, angle, children }) => (
    <div
      className="absolute top-0 h-full w-full origin-left transition-transform duration-700 ease-out"
      style={{
        left: i === 0 ? 0 : '100%',
        transformStyle: 'preserve-3d',
        transform: `rotateY(${angle}deg)`,
      }}
    >
      <Face src={b.outside} index={i} total={4} shade={i % 2 === 0 ? shadeEven : shadeOdd} />
      <Face src={b.inside} index={3 - i} total={4} back shade={i % 2 === 0 ? shadeOdd : shadeEven} />
      {children}
    </div>
  )

  return (
    <div
      className="relative h-full w-full transition-transform duration-700 ease-out"
      style={{
        transformStyle: 'preserve-3d',
        transform: `rotateY(${flipped ? 180 : 0}deg)`,
      }}
    >
      <div
        className="relative h-full w-1/4 transition-transform duration-700 ease-out"
        style={{
          transformStyle: 'preserve-3d',
          transform: `translateX(${shiftPct * 4}%)`,
        }}
      >
        <Panel i={0} angle={a}>
          <Panel i={1} angle={-2 * a}>
            <Panel i={2} angle={2 * a}>
              <Panel i={3} angle={-2 * a} />
            </Panel>
          </Panel>
        </Panel>
      </div>
    </div>
  )
}

export default function BrochureViewer() {
  const { brochure, setBrochure, play } = useUi()
  const [foldState, setFoldState] = useState(1) // 0: Gấp, 1: Mở 3D, 2: Trải phẳng
  const [flipped, setFlipped] = useState(false)
  const [zoomed, setZoomed] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const b = brochure ? brochures[brochure] : null

  // Reset trạng thái mỗi khi mở brochure khác
  useEffect(() => {
    if (!brochure) return
    setFoldState(brochure === 'atropine' ? 0 : 1) // Atropine bắt đầu từ bìa gấp; Ortho-K bắt đầu ở góc chữ W 3D đẹp mắt
    setFlipped(false)
    setZoomed(false)
    setTilt({ x: 0, y: 0 })
  }, [brochure])

  const close = useCallback(() => {
    setBrochure(null)
    play('close')
  }, [setBrochure, play])

  useEffect(() => {
    if (!b) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (zoomed) setZoomed(false)
        else close()
      } else if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault()
        setFoldState((s) => (s + 1) % 3)
        play('swap')
      } else if (e.key.toLowerCase() === 'f') {
        setFlipped((v) => !v)
        play('swap')
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [b, zoomed, close, play])

  if (!b) return null

  const cycleFold = () => {
    setFoldState((s) => (s + 1) % 3)
    play('swap')
  }

  const onMove = (e) => {
    if (zoomed) return
    const r = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - r.left) / r.width - 0.5
    const ny = (e.clientY - r.top) / r.height - 0.5
    setTilt({ x: -ny * 14, y: nx * 16 })
  }

  const foldLabels = b.type === 'bifold' ? ['Gấp bìa', 'Mở 3D', 'Trải phẳng'] : ['Gấp gọn', 'Gấp 3D chữ W', 'Trải phẳng']
  const btn = (on = false) =>
    `rounded-full border px-3.5 py-1.5 font-display text-[11px] font-bold uppercase tracking-wider transition sm:text-xs ${
      on
        ? 'border-[#ffd21f] bg-[#ffd21f] text-[#0a2a6e]'
        : 'border-white/30 bg-white/10 text-white hover:border-[#ffd21f] hover:bg-white/20'
    }`

  const activeSheet = flipped ? b.inside : b.outside
  const otherId = b.id === 'atropine' ? 'orthok' : 'atropine'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Trình xem 3D: ${b.title}`}
      className="fixed inset-0 z-[105] flex flex-col items-center justify-between bg-[#030b22]/95 px-3 py-4 text-white backdrop-blur-md sm:p-6"
      onClick={close}
    >
      {/* Thanh trên */}
      <div className="flex w-full max-w-5xl items-center justify-between gap-3" onClick={(e) => e.stopPropagation()}>
        <div>
          <p className="font-display text-[10px] font-bold uppercase tracking-[0.25em] text-[#ffd21f] sm:text-xs">
            Interactive 3D Print Brochure
          </p>
          <h3 className="font-display text-sm font-bold uppercase sm:text-lg">{b.title}</h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => { setBrochure(otherId); play('swap') }}
            className="hidden rounded-full border border-white/25 px-3 py-1.5 font-display text-[11px] font-semibold uppercase tracking-wider text-sky-100 hover:border-[#ffd21f] hover:text-[#ffd21f] sm:inline-block"
          >
            Xem {brochures[otherId].short} →
          </button>
          <button
            type="button"
            onClick={close}
            aria-label="Đóng"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/30 text-lg hover:bg-white/15"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Khu vực Brochure 3D hoặc Zoom phẳng */}
      {zoomed ? (
        <div
          className="my-3 flex w-full max-w-[96vw] flex-1 items-center justify-start overflow-auto rounded-xl border border-white/15 bg-black/50 p-3 sm:justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={activeSheet}
            alt={b.title}
            className="max-h-none w-[1500px] max-w-none rounded shadow-2xl sm:w-[1900px]"
          />
        </div>
      ) : (
        <div
          className="relative flex w-full flex-1 cursor-pointer items-center justify-center select-none"
          style={{ perspective: '1800px' }}
          onClick={(e) => { e.stopPropagation(); cycleFold() }}
          onMouseMove={onMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          title="Bấm trực tiếp lên brochure để gấp / mở"
        >
          <div
            className="transition-transform duration-200 ease-out"
            style={{
              transformStyle: 'preserve-3d',
              transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              width: b.type === 'bifold' ? 'min(88vw, 860px)' : 'min(92vw, 1180px)',
              aspectRatio: String(b.aspect),
              maxHeight: '66vh',
            }}
          >
            {b.type === 'bifold' ? (
              <BiFold b={b} state={foldState} flipped={flipped} />
            ) : (
              <Accordion4 b={b} state={foldState} flipped={flipped} />
            )}
          </div>
        </div>
      )}

      {/* Thanh điều khiển gọn ở đáy */}
      <div className="flex flex-col items-center gap-2" onClick={(e) => e.stopPropagation()}>
        <p className="text-[11px] text-sky-200/80">
          {zoomed
            ? 'Kéo thanh cuộn ngang/dọc để đọc rõ chữ · Bấm Lật mặt để xem mặt còn lại'
            : 'Bấm trực tiếp vào tờ brochure để gấp / mở · Rê chuột để nghiêng 3D'}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {!zoomed && (
            <GlassButton size="md" material="tinted" onClick={cycleFold} className="bg-[#ffd21f] font-display text-xs font-bold uppercase tracking-wider text-[#0a2a6e]">
              {foldLabels[foldState]} → {foldLabels[(foldState + 1) % 3]}
            </GlassButton>
          )}
          <GlassButtonGroup size="md" material="tinted" aria-label="Điều khiển mặt và thu phóng Brochure" className="bg-[#0d47c8] font-display text-xs font-semibold uppercase tracking-wider text-white">
            <GlassButtonGroupItem onClick={() => { setFlipped((v) => !v); play('swap') }} className="px-4 text-xs font-semibold uppercase">
              ↻ Lật mặt ({flipped ? 'Mặt trong' : 'Mặt ngoài'})
            </GlassButtonGroupItem>
            <GlassButtonGroupSeparator />
            <GlassButtonGroupItem onClick={() => { setZoomed((v) => !v); play('click') }} className="px-4 text-xs font-semibold uppercase">
              {zoomed ? '← Quay lại 3D' : 'Zoom đọc chữ'}
            </GlassButtonGroupItem>
          </GlassButtonGroup>
        </div>
      </div>
    </div>
  )
}
