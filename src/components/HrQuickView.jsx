import { useEffect, useMemo, useRef, useState } from 'react'
import { assets, contact, stages, thumbOf, videoGroups } from '../data/portfolioData'
import { useUi } from '../context/UiContext'
import { MailIcon, PhoneIcon, PlayIcon } from './Icons'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

export default function HrQuickView() {
  const { hr, setHr, bg, openViewer, openBrochure, viewer, brochure, copy, play } = useUi()
  const [group, setGroup] = useState('all')
  const box = useRef(null)

  // Chỉ cuộn lên đầu khi vừa mở HR Quick View (không cuộn lại khi đóng/mở ảnh viewer)
  useEffect(() => {
    if (hr) box.current?.scrollTo({ top: 0 })
  }, [hr])

  useEffect(() => {
    if (!hr) return
    const onKey = (e) => {
      if (e.key === 'Escape' && !viewer && !brochure) { setHr(false); play('close') }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [hr, viewer, brochure, setHr, play])

  const lists = useMemo(
    () =>
      stages.map((s) => ({
        stage: s,
        items: s.layouts.flatMap((l) => (l.originals.length ? l.originals.map((o) => o.src) : [l.image])),
      })),
    [],
  )
  const allVideos = useMemo(() => videoGroups.flatMap((g) => g.items.map((v) => v.src)), [])
  const visible = group === 'all' ? lists : group === 'videos' ? [] : lists.filter((x) => x.stage.slug === group)
  const showVideos = group === 'all' || group === 'videos'
  const flat = visible.flatMap((x) => x.items)
  const totalCount = flat.length + (showVideos ? allVideos.length : 0)

  if (!hr) return null
  const tone = bg === 'white' ? 'light' : 'dark'
  const chip = (on) =>
    `shrink-0 whitespace-nowrap rounded-full border px-3 py-1.5 font-display text-[11px] font-semibold uppercase tracking-wide transition sm:text-xs ${on ? 'border-[#ffd21f] bg-[#ffd21f] text-[#0a2a6e]' : 'border-[var(--line)] text-[var(--ink)] hover:bg-[var(--ink)]/10'}`

  return (
    <div
      ref={box}
      data-tone={tone}
      role="dialog"
      aria-label="HR Quick View"
      className="fixed inset-0 z-40 overflow-y-auto bg-cover bg-center pt-24 text-[var(--ink)] md:pt-24"
      style={{ backgroundImage: `url(${bg === 'white' ? assets.backgrounds.white : assets.backgrounds.blue})` }}
    >
      <div className="mx-auto max-w-[1400px] px-3.5 pb-16 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-display text-xs font-bold uppercase tracking-[0.3em] text-[var(--accent-ink)]">HR Quick View</p>
            <h2 className="mt-2 font-display text-2xl font-bold uppercase leading-snug sm:text-4xl">Trần Vĩnh Tiến - Graphic Designer</h2>
            <p className="mt-1.5 text-sm font-semibold text-[var(--ink-soft)]">Xem nhanh {totalCount} ấn phẩm &amp; video theo nhóm dự án. Bấm vào từng thẻ để xem toàn màn hình.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <GlassButton
              size="sm"
              material={bg === 'white' ? 'tinted' : 'clear'}
              onClick={() => copy(contact.email)}
              icon={<MailIcon className="h-3.5 w-3.5" />}
              iconPosition="start"
              className={`font-display text-[11px] font-semibold uppercase ${bg === 'white' ? 'bg-white text-[#07225c] shadow-sm' : 'text-white'}`}
            >
              {contact.email}
            </GlassButton>
            <GlassButton
              size="sm"
              material={bg === 'white' ? 'tinted' : 'clear'}
              onClick={() => copy(contact.phone)}
              icon={<PhoneIcon className="h-3.5 w-3.5" />}
              iconPosition="start"
              className={`font-display text-[11px] font-semibold uppercase ${bg === 'white' ? 'bg-white text-[#07225c] shadow-sm' : 'text-white'}`}
            >
              {contact.phone}
            </GlassButton>
            <GlassButton size="sm" material="tinted" onClick={() => { setHr(false); play('close') }} className="bg-[#ffd21f] font-display text-[11px] font-bold uppercase tracking-wide text-[#0a2a6e]">
              ✕ Thoát
            </GlassButton>
          </div>
        </div>

        <div className="no-scrollbar -mx-3.5 mt-5 overflow-x-auto px-3.5 pb-1 sm:mx-0 sm:mt-6 sm:px-0">
          <GlassTabs
            aria-label="Lọc theo nhóm dự án"
            size="md"
            value={group}
            onValueChange={(v) => { setGroup(v); play('swap') }}
            highlightClassName="bg-[#ffd21f] text-[#0a2a6e]"
            className={`font-display uppercase tracking-wide ${bg === 'white' ? 'bg-[#07225c]/10 text-[#07225c]' : 'bg-white/15 text-white'}`}
            options={[
              { value: 'all', label: 'Tất cả' },
              ...stages.map((s) => ({ value: s.slug, label: `${s.number} · ${s.short}` })),
              { value: 'videos', label: 'Video', icon: <PlayIcon className="h-3 w-3" /> },
            ]}
          />
        </div>

        {visible.map(({ stage, items }) => (
          <section key={stage.slug} className="mt-10">
            <div className="mb-4 flex items-baseline justify-between border-b border-[var(--line)] pb-2">
              <h3 className="font-display text-sm font-bold uppercase tracking-widest sm:text-base">
                Stage {stage.number} - {stage.title}
              </h3>
              <span className="font-display text-xs uppercase tracking-wider text-[var(--ink-soft)]">
                {items.length} ấn phẩm
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
              {items.map((src) => {
                const brochureId =
                  src.includes('stage-03/01-01') || src.includes('stage-03/01-02')
                    ? 'atropine'
                    : src.includes('stage-03/01-03') || src.includes('stage-03/01-04')
                      ? 'orthok'
                      : null
                return (
                  <button
                    key={src}
                    type="button"
                    onClick={() => (brochureId ? openBrochure(brochureId) : openViewer(flat, flat.indexOf(src)))}
                    className={`flare-glow-card group relative flex aspect-[4/3] w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl border p-2 hover:-translate-y-1 hover:scale-[1.04] hover:border-white/75 ${bg === 'white' ? 'border-[var(--line)] bg-white/90 shadow-sm' : 'border-white/20 bg-[#041a56]/65'}`}
                  >
                    <span aria-hidden="true" className="sheen-bar pointer-events-none absolute inset-y-0 left-0 z-10 w-1/3 bg-gradient-to-r from-transparent via-white/55 to-transparent opacity-0 blur-sm transition-opacity group-hover:opacity-100" />
                    <img
                      src={thumbOf(src)}
                      alt={`Ấn phẩm - ${stage.title}`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.03]"
                    />
                    {brochureId && (
                      <span className="absolute right-2 top-2 rounded-full bg-[#ffd21f] px-2 py-0.5 font-display text-[10px] font-bold uppercase tracking-wider text-[#0a2a6e] shadow">
                        3D
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </section>
        ))}

        {showVideos &&
          videoGroups.map((vg) => (
            <section key={vg.id} className="mt-10">
              <div className="mb-4 flex items-baseline justify-between border-b border-[var(--line)] pb-2">
                <h3 className="font-display text-sm font-bold uppercase tracking-widest sm:text-base">
                  Video - {vg.brand}
                </h3>
                <span className="font-display text-xs uppercase tracking-wider text-[var(--ink-soft)]">
                  {vg.items.length} video
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
                {vg.items.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => openViewer(allVideos, allVideos.indexOf(v.src))}
                    className={`flare-glow-card group cursor-pointer overflow-hidden rounded-xl border text-left hover:-translate-y-1 hover:scale-[1.04] hover:border-white/75 ${bg === 'white' ? 'border-[var(--line)] bg-white/90 shadow-sm' : 'border-white/20 bg-[#041a56]/65'}`}
                  >
                    <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-black">
                      <img src={v.poster} alt={v.title} loading="lazy" decoding="async" className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.03]" />
                      <span className="absolute grid h-10 w-10 place-items-center rounded-full border border-white/60 bg-[#041a56]/80 text-white shadow-md transition duration-300 group-hover:scale-110 group-hover:border-white group-hover:bg-[#0d47c8] group-hover:shadow-[0_0_18px_rgba(255,255,255,0.65)]">
                        <PlayIcon className="h-4 w-4 translate-x-0.5" />
                      </span>
                    </div>
                    <p className="truncate px-2.5 py-2 font-display text-[11px] font-semibold uppercase tracking-wide">{v.title}</p>
                  </button>
                ))}
              </div>
            </section>
          ))}
      </div>
    </div>
  )
}
