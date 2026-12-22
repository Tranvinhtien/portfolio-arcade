import { motion } from 'motion/react'
import { videoGroups } from '../data/portfolioData'
import { useUi } from '../context/UiContext'
import { PlayIcon } from './Icons'

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
}
const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 240, damping: 22 } },
}

export default function VideoShowcase() {
  const { openViewer, bg } = useUi()
  const allSrcs = videoGroups.flatMap((g) => g.items.map((v) => v.src))
  const isBlue = bg === 'blue'

  return (
    <section id="videos" className="scroll-mt-16 pb-16 pt-8 text-[var(--ink)] sm:pb-28 sm:pt-16" aria-label="Video Showcase">
      <header className={`mx-auto max-w-[1100px] px-4 pb-6 sm:px-6 sm:pb-8 ${isBlue ? '[text-shadow:0_1px_10px_rgba(4,26,86,.35)]' : ''}`}>
        <p className="inline-block rounded bg-[#ffd21f] px-2.5 py-0.5 font-display text-xs font-bold uppercase tracking-[0.25em] text-[#0a2a6e]">
          Video Showcase
        </p>
        <h2 className="mt-2.5 font-display text-xl font-bold uppercase leading-tight sm:mt-3 sm:text-4xl">
          Motion &amp; Product Videos
        </h2>
        <p className="mt-2 max-w-2xl text-sm font-semibold leading-relaxed text-[var(--ink-soft)] sm:text-base">
          Các video sản phẩm và thương mại được phân theo từng thương hiệu. Bấm vào từng thẻ để phát toàn màn hình.
        </p>
      </header>

      <div className="mx-auto max-w-[1200px] space-y-10 px-4 sm:space-y-12 sm:px-6">
        {videoGroups.map((group) => (
          <div key={group.id}>
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--line)] pb-2">
              <div className="flex items-baseline gap-3">
                <h3 className="font-display text-lg font-bold uppercase tracking-wider sm:text-xl">{group.brand}</h3>
                <span className="text-xs text-[var(--ink-soft)] sm:text-sm">{group.subtitle}</span>
              </div>
              <span className="font-display text-xs uppercase tracking-wider text-[var(--accent-ink)]">
                {group.items.length} video
              </span>
            </div>

            <motion.div
              variants={gridVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              className={`grid gap-4 ${group.id === 'vin' ? 'max-w-xl grid-cols-1' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6'}`}
            >
              {group.items.map((v) => (
                <motion.button
                  key={v.id}
                  variants={cardVariants}
                  whileHover={{ y: -5, scale: 1.045 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                  type="button"
                  onClick={() => openViewer(allSrcs, allSrcs.indexOf(v.src))}
                  className={`flare-glow-card group relative cursor-pointer overflow-hidden rounded-xl border text-left hover:border-white/75 ${bg === 'white' ? 'border-[var(--line)] bg-white/90 shadow-sm' : 'border-white/20 bg-[#041a56]/70'}`}
                >
                  <span aria-hidden="true" className="sheen-bar pointer-events-none absolute inset-y-0 left-0 z-10 w-1/3 bg-gradient-to-r from-transparent via-white/55 to-transparent opacity-0 blur-sm transition-opacity group-hover:opacity-100" />
                  <div className={`relative w-full overflow-hidden bg-black ${group.id === 'vin' ? 'aspect-video' : 'aspect-[9/16]'}`}>
                    <img
                      src={v.poster}
                      alt={v.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition group-hover:bg-black/5">
                      <span className="grid h-12 w-12 place-items-center rounded-full border border-white/60 bg-[#041a56]/80 text-white shadow-md transition duration-300 group-hover:scale-110 group-hover:border-white group-hover:bg-[#0d47c8] group-hover:shadow-[0_0_22px_rgba(255,255,255,0.65)]">
                        <PlayIcon className="h-5 w-5 translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                  <div className="px-3 py-2.5">
                    <p className="truncate font-display text-xs font-semibold uppercase tracking-wide">{v.title}</p>
                    <p className="mt-0.5 text-[11px] text-[var(--ink-soft)]">{group.brand} · MP4</p>
                  </div>
                </motion.button>
              ))}
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  )
}
