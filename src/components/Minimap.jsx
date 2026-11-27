import { SECTIONS, useUi } from '../context/UiContext'

export default function Minimap() {
  const { active, goTo, play, hudTone } = useUi()
  return (
    <nav
      data-tone={hudTone}
      aria-label="Stage minimap"
      className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 rounded-full border border-[var(--line)] bg-[var(--glass)] px-2 py-3 backdrop-blur-md lg:flex"
    >
      {SECTIONS.map((s) => {
        const on = active === s.id
        return (
          <button
            key={s.id}
            type="button"
            aria-label={`Tới ${s.label}`}
            aria-current={on}
            onClick={() => { play('click'); goTo(s.id) }}
            className="group relative grid h-4 w-4 place-items-center"
          >
            <span className={`block rounded-full border-2 transition-all ${on ? 'h-3.5 w-3.5 border-[#ffd21f] bg-[#ffd21f] shadow-[0_0_10px_#ffd21f]' : 'h-2.5 w-2.5 border-[var(--ink)] bg-transparent opacity-70 group-hover:opacity-100'}`} />
            <span className="pointer-events-none absolute right-6 whitespace-nowrap rounded bg-black/80 px-2 py-1 font-display text-[10px] font-semibold uppercase tracking-wider text-white opacity-0 transition group-hover:opacity-100">
              {s.label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
