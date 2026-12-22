import { useCallback, useEffect, useRef, useState } from 'react'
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
          className="pointer-events-none absolute inset-0"
          style={{ background: `rgba(4, 18, 56, ${shade.toFixed(3)})` }}
        />
      )}
    </div>
  )
}

/** Atropine - Brochure gấp đôi 2 cánh (4 trang), điều khiển mượt theo openPct (0..100) */
function BiFold({ b, openPct, scrubbing }) {
  const t = Math.max(0, Math.min(1, openPct / 100))
  // t = 0 -> gấp kín 176°; t = 0.7 -> mở 3D ~52°; t = 1 -> trải phẳng 0°
  const leftAngle = 176 * (1 - t)
  // Khi gấp (t gần 0), dịch sang trái -25% để bìa trước nằm chính giữa khung nhìn
  const closedWeight = Math.max(0, 1 - t * 1.8)
  const shiftX = -25 * closedWeight
  const foldShade = Math.sin((leftAngle * Math.PI) / 180)
  const transCls = scrubbing ? '' : 'transition-transform duration-500 ease-out'

  return (
    <div
      className={`relative h-full w-full ${transCls}`}
      style={{
        transformStyle: 'preserve-3d',
        transform: `translateX(${shiftX.toFixed(2)}%)`,
      }}
    >
      {/* Cánh phải cố định (mặt trước: Inside Right; mặt sau: Outside Left = Bìa sau) */}
      <div
        className="absolute right-0 top-0 h-full w-1/2"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <Face src={b.inside} index={1} total={2} shade={0.07 * foldShade} />
        <Face src={b.outside} index={0} total={2} back shade={0.03 * foldShade} />
      </div>

      {/* Cánh trái gắn bản lề ở gáy giữa (mặt trước: Inside Left; mặt sau: Outside Right = Bìa trước) */}
      <div
        className={`absolute left-0 top-0 h-full w-1/2 origin-right ${transCls}`}
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateY(${leftAngle.toFixed(2)}deg)`,
        }}
      >
        <Face src={b.inside} index={0} total={2} shade={0.16 * foldShade} />
        <Face src={b.outside} index={1} total={2} back shade={0.08 * foldShade} />
      </div>
    </div>
  )
}

/** Ortho-K - Brochure gấp 4 zic-zac chữ W (8 trang), điều khiển mượt theo openPct (0..100) */
function Accordion4({ b, openPct, scrubbing }) {
  const t = Math.max(0, Math.min(1, openPct / 100))
  // t = 0 -> gấp gọn 78°; t = 0.46 -> chữ W 42°; t = 1 -> trải phẳng 0°
  const a = 78 * (1 - t)
  const rad = (a * Math.PI) / 180
  const projWidth = 4 * Math.cos(rad)
  const shiftPanels = (4 - projWidth) / 2
  const shiftPct = shiftPanels * 25
  const foldFactor = 1 - t
  const shadeOdd = 0.22 * foldFactor
  const shadeEven = 0.08 * foldFactor
  const transCls = scrubbing ? '' : 'transition-transform duration-500 ease-out'

  const Panel = ({ i, angle, children }) => (
    <div
      className={`absolute top-0 h-full w-full origin-left ${transCls}`}
      style={{
        left: i === 0 ? 0 : '100%',
        transformStyle: 'preserve-3d',
        transform: `rotateY(${angle.toFixed(2)}deg)`,
      }}
    >
      <Face src={b.outside} index={i} total={4} shade={i % 2 === 0 ? shadeEven : shadeOdd} />
      <Face src={b.inside} index={3 - i} total={4} back shade={i % 2 === 0 ? shadeOdd : shadeEven} />
      {children}
    </div>
  )

  return (
    <div className="relative h-full w-full" style={{ transformStyle: 'preserve-3d' }}>
      <div
        className={`relative h-full w-1/4 ${transCls}`}
        style={{
          transformStyle: 'preserve-3d',
          transform: `translateX(${(shiftPct * 4).toFixed(2)}%)`,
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

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v))

export default function BrochureViewer() {
  const { brochure, setBrochure, play } = useUi()
  const [openPct, setOpenPct] = useState(55) // 0: Gấp kín, ~55: Mở 3D, 100: Trải phẳng
  const [rot, setRot] = useState({ x: 8, y: -14 }) // Xoay tự do 360° theo trục Y và nghiêng trục X
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [dragMode, setDragMode] = useState('orbit') // 'orbit' | 'pan'
  const [zoomed2d, setZoomed2d] = useState(false)
  const [flatSide, setFlatSide] = useState('outside') // 'outside' | 'inside'
  const [isDragging, setIsDragging] = useState(false)
  const [scrubbing, setScrubbing] = useState(false)

  const dragRef = useRef(null)
  const b = brochure ? brochures[brochure] : null

  const defaultOpenFor = (id) => (id === 'atropine' ? 58 : 46)
  const defaultRotFor = (id) => (id === 'atropine' ? { x: 8, y: -16 } : { x: 10, y: -12 })

  useEffect(() => {
    if (!brochure) return
    setOpenPct(defaultOpenFor(brochure))
    setRot(defaultRotFor(brochure))
    setZoom(1)
    setPan({ x: 0, y: 0 })
    setDragMode('orbit')
    setZoomed2d(false)
    setFlatSide('outside')
  }, [brochure])

  const close = useCallback(() => {
    setBrochure(null)
    play('close')
  }, [setBrochure, play])

  const resetView = useCallback(() => {
    if (!brochure) return
    setRot(defaultRotFor(brochure))
    setZoom(1)
    setPan({ x: 0, y: 0 })
    play('click')
  }, [brochure, play])

  const flipFrontBack = useCallback(() => {
    if (zoomed2d) {
      setFlatSide((s) => (s === 'outside' ? 'inside' : 'outside'))
    } else {
      setRot((r) => ({ ...r, y: r.y + 180 }))
    }
    play('swap')
  }, [zoomed2d, play])

  useEffect(() => {
    if (!b) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (zoomed2d) setZoomed2d(false)
        else close()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        setOpenPct((p) => clamp(p + 20, 0, 100))
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        setOpenPct((p) => clamp(p - 20, 0, 100))
      } else if (e.key === '+' || e.key === '=') {
        setZoom((z) => clamp(+(z + 0.2).toFixed(2), 0.55, 3))
      } else if (e.key === '-') {
        setZoom((z) => clamp(+(z - 0.2).toFixed(2), 0.55, 3))
      } else if (e.key.toLowerCase() === 'f') {
        flipFrontBack()
      } else if (e.key.toLowerCase() === 'r') {
        resetView()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [b, zoomed2d, close, flipFrontBack, resetView])

  if (!b) return null

  const onPointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0 && e.button !== 1 && e.button !== 2) return
    e.stopPropagation()
    e.currentTarget.setPointerCapture?.(e.pointerId)
    const forcePan = zoomed2d || dragMode === 'pan' || e.shiftKey || e.button === 1 || e.button === 2
    dragRef.current = {
      id: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startRot: { ...rot },
      startPan: { ...pan },
      mode: forcePan ? 'pan' : 'orbit',
      moved: false,
    }
    setIsDragging(true)
  }

  const onPointerMove = (e) => {
    const d = dragRef.current
    if (!d || d.id !== e.pointerId) return
    const dx = e.clientX - d.startX
    const dy = e.clientY - d.startY
    if (Math.hypot(dx, dy) > 4) d.moved = true

    if (d.mode === 'pan') {
      setPan({ x: d.startPan.x + dx, y: d.startPan.y + dy })
    } else {
      setRot({
        x: clamp(d.startRot.x - dy * 0.38, -72, 72),
        y: d.startRot.y + dx * 0.52,
      })
    }
  }

  const onPointerUp = (e) => {
    const d = dragRef.current
    if (!d || d.id !== e.pointerId) return
    e.currentTarget.releasePointerCapture?.(e.pointerId)
    dragRef.current = null
    setIsDragging(false)
  }

  const onWheel = (e) => {
    e.stopPropagation()
    const delta = e.deltaY < 0 ? 0.14 : -0.14
    setZoom((z) => clamp(+(z + delta).toFixed(2), 0.55, 3))
  }

  // Xác định đang nhìn mặt nào trong không gian 3D (theo cos(rotY))
  const normY = (((rot.y % 360) + 540) % 360) - 180 // -180..180
  const lookingBack3D = Math.abs(normY) > 90
  const activeFlatSheet = flatSide === 'inside' ? b.inside : b.outside
  const otherId = b.id === 'atropine' ? 'orthok' : 'atropine'

  const presets =
    b.type === 'bifold'
      ? [
          { label: 'Gấp bìa', val: 0 },
          { label: 'Mở 3D', val: 58 },
          { label: 'Trải phẳng', val: 100 },
        ]
      : [
          { label: 'Gấp gọn', val: 0 },
          { label: 'Chữ W 3D', val: 46 },
          { label: 'Trải phẳng', val: 100 },
        ]

  const pillCls = (active) =>
    `cursor-pointer rounded-full border px-3 py-1 font-display text-[11px] font-bold uppercase tracking-wider transition ${
      active
        ? 'border-[#ffd21f] bg-[#ffd21f] text-[#0a2a6e] shadow-[0_0_12px_rgba(255,210,31,0.45)]'
        : 'border-white/25 bg-white/10 text-white hover:border-white/60 hover:bg-white/20'
    }`

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Trình xem 3D: ${b.title}`}
      className="fixed inset-0 z-[105] flex flex-col items-center justify-between bg-[#030b22]/95 px-3 py-3 text-white backdrop-blur-md sm:px-6 sm:py-4"
      onClick={close}
      onContextMenu={(e) => e.preventDefault()}
    >
      {/* Thanh tiêu đề trên */}
      <div className="z-20 flex w-full max-w-6xl items-center justify-between gap-3" onClick={(e) => e.stopPropagation()}>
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
            className="rounded-full border border-white/25 bg-white/5 px-3 py-1.5 font-display text-[11px] font-semibold uppercase tracking-wider text-sky-100 transition hover:border-[#ffd21f] hover:text-[#ffd21f]"
          >
            Xem {brochures[otherId].short} →
          </button>
          <button
            type="button"
            onClick={close}
            aria-label="Đóng"
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-white/30 text-lg transition hover:bg-white/15 sm:h-10 sm:w-10"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Khu vực tương tác tự do (Xoay 3D 360° + Cuộn Zoom + Kéo di chuyển) */}
      <div
        onClick={(e) => e.stopPropagation()}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onWheel={onWheel}
        style={{ perspective: zoomed2d ? undefined : '2000px', touchAction: 'none' }}
        className={`relative my-2 flex w-full flex-1 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_50%_45%,rgba(22,78,198,0.28),rgba(2,8,26,0.75)_72%)] select-none ${
          isDragging ? 'cursor-grabbing' : zoomed2d || dragMode === 'pan' ? 'cursor-move' : 'cursor-grab'
        }`}
      >
        {/* Cụm nút Zoom & Reset góc trên phải của khung 3D */}
        <div
          className="absolute right-3 top-3 z-20 flex items-center gap-1.5 rounded-full border border-white/20 bg-[#04143a]/85 px-2.5 py-1 backdrop-blur-md"
          onPointerDown={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => setZoom((z) => clamp(+(z - 0.2).toFixed(2), 0.55, 3))}
            aria-label="Thu nhỏ"
            className="grid h-6 w-6 cursor-pointer place-items-center rounded-full font-display text-sm font-bold hover:bg-white/15"
          >
            -
          </button>
          <span className="min-w-[44px] text-center font-display text-[11px] font-bold tabular-nums text-[#ffd21f]">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => clamp(+(z + 0.2).toFixed(2), 0.55, 3))}
            aria-label="Phóng to"
            className="grid h-6 w-6 cursor-pointer place-items-center rounded-full font-display text-sm font-bold hover:bg-white/15"
          >
            +
          </button>
          <span className="mx-0.5 h-3.5 w-px bg-white/20" />
          <button
            type="button"
            onClick={resetView}
            className="cursor-pointer rounded-full px-2 py-0.5 font-display text-[10px] font-semibold uppercase tracking-wider text-sky-200 hover:bg-white/15 hover:text-white"
          >
            ⟲ Đặt lại
          </button>
        </div>

        {/* Chuyển chế độ chuột khi ở 3D: Xoay 360° hoặc Kéo vị trí */}
        {!zoomed2d && (
          <div
            className="absolute left-3 top-3 z-20 flex items-center gap-1 rounded-full border border-white/20 bg-[#04143a]/85 p-1 backdrop-blur-md"
            onPointerDown={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setDragMode('orbit')}
              className={`cursor-pointer rounded-full px-2.5 py-0.5 font-display text-[10px] font-bold uppercase tracking-wider transition ${
                dragMode === 'orbit' ? 'bg-[#ffd21f] text-[#0a2a6e]' : 'text-sky-100/80 hover:text-white'
              }`}
            >
              ⟳ Xoay 3D
            </button>
            <button
              type="button"
              onClick={() => setDragMode('pan')}
              className={`cursor-pointer rounded-full px-2.5 py-0.5 font-display text-[10px] font-bold uppercase tracking-wider transition ${
                dragMode === 'pan' ? 'bg-[#ffd21f] text-[#0a2a6e]' : 'text-sky-100/80 hover:text-white'
              }`}
            >
              ✥ Di chuyển
            </button>
          </div>
        )}

        {zoomed2d ? (
          <img
            src={activeFlatSheet}
            alt={b.title}
            draggable="false"
            style={{
              transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
            }}
            className={`max-h-[72vh] max-w-[92vw] rounded shadow-2xl ${
              isDragging ? '' : 'transition-transform duration-150 ease-out'
            }`}
          />
        ) : (
          <div
            className={isDragging ? '' : 'transition-transform duration-300 ease-out'}
            style={{
              transformStyle: 'preserve-3d',
              transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom}) rotateX(${rot.x.toFixed(2)}deg) rotateY(${rot.y.toFixed(2)}deg)`,
              width: b.type === 'bifold' ? 'min(86vw, 840px)' : 'min(90vw, 1160px)',
              aspectRatio: String(b.aspect),
              maxHeight: '62vh',
            }}
          >
            {b.type === 'bifold' ? (
              <BiFold b={b} openPct={openPct} scrubbing={scrubbing} />
            ) : (
              <Accordion4 b={b} openPct={openPct} scrubbing={scrubbing} />
            )}
          </div>
        )}
      </div>

      {/* Thanh điều khiển linh hoạt ở đáy */}
      <div className="z-20 flex w-full max-w-4xl flex-col items-center gap-2.5" onClick={(e) => e.stopPropagation()}>
        {!zoomed2d && (
          <div className="flex w-full flex-wrap items-center justify-center gap-2.5 rounded-2xl border border-white/15 bg-[#04143a]/80 px-3.5 py-2 backdrop-blur-md sm:gap-4">
            <div className="flex items-center gap-1.5">
              {presets.map((pr) => (
                <button
                  key={pr.label}
                  type="button"
                  onClick={() => { setOpenPct(pr.val); play('swap') }}
                  className={pillCls(Math.abs(openPct - pr.val) <= 5)}
                >
                  {pr.label}
                </button>
              ))}
            </div>

            <div className="flex min-w-[200px] flex-1 items-center gap-2.5 sm:max-w-xs">
              <span className="whitespace-nowrap font-display text-[10px] font-bold uppercase tracking-wider text-sky-200">
                Độ mở cánh
              </span>
              <input
                type="range"
                min="0"
                max="100"
                value={openPct}
                aria-label="Thanh kéo độ mở cánh brochure"
                onPointerDown={() => setScrubbing(true)}
                onPointerUp={() => setScrubbing(false)}
                onChange={(e) => setOpenPct(Number(e.target.value))}
                className="h-1.5 flex-1 cursor-pointer accent-[#ffd21f]"
              />
              <span className="w-9 text-right font-display text-[11px] font-bold tabular-nums text-[#ffd21f]">
                {openPct}%
              </span>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-2">
          <GlassButtonGroup
            size="md"
            material="tinted"
            aria-label="Điều khiển mặt và chế độ đọc Brochure"
            className="bg-[#0d47c8] font-display text-xs font-semibold uppercase tracking-wider text-white"
          >
            <GlassButtonGroupItem onClick={flipFrontBack} className="px-4 text-xs font-semibold uppercase">
              ↻ Lật mặt ({zoomed2d ? (flatSide === 'inside' ? 'Mặt trong' : 'Mặt ngoài') : lookingBack3D ? 'Mặt sau' : 'Mặt trước'})
            </GlassButtonGroupItem>
            <GlassButtonGroupSeparator />
            <GlassButtonGroupItem
              onClick={() => {
                setZoomed2d((v) => {
                  const next = !v
                  setZoom(next ? 1.35 : 1)
                  setPan({ x: 0, y: 0 })
                  return next
                })
                play('click')
              }}
              className="px-4 text-xs font-semibold uppercase"
            >
              {zoomed2d ? '← Quay lại 3D' : '🔍 Đọc HD phẳng'}
            </GlassButtonGroupItem>
          </GlassButtonGroup>

          {zoomed2d && (
            <GlassButton
              size="md"
              material="tinted"
              onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); play('click') }}
              className="bg-[#ffd21f] font-display text-xs font-bold uppercase tracking-wider text-[#0a2a6e]"
            >
              Căn vừa khung
            </GlassButton>
          )}
        </div>

        <p className="text-center text-[11px] text-sky-200/80">
          {zoomed2d
            ? 'Kéo chuột để di chuyển trang - Lăn chuột để thu phóng - Bấm Lật mặt để đổi mặt trong/ngoài'
            : 'Kéo chuột để xoay 3D tự do 360° (hoặc giữ Shift + kéo để di chuyển) - Lăn chuột để Zoom - Kéo thanh trượt để gấp/mở từng góc'}
        </p>
      </div>
    </div>
  )
}
