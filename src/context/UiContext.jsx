import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { beep } from '../hooks/useSfx'

export const SECTIONS = [
  { id: 'start', label: 'Start Screen' },
  ...[1, 2, 3, 4, 5].map((n) => ({ id: `stage-0${n}`, label: `Stage 0${n}` })),
  { id: 'videos', label: 'Video Showcase' },
  { id: 'finale', label: 'Stage Clear' },
]

const Ctx = createContext(null)
export const useUi = () => useContext(Ctx)

const reduced = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

export function UiProvider({ children }) {
  const [bg, setBg] = useState('blue') // nền khu trưng bày mặc định: 'blue' (không cần shape trắng) | 'white'
  const [sfx, setSfx] = useState(() => localStorage.getItem('sfx') === 'on')
  const [hr, setHr] = useState(false)
  const [statsOpen, setStatsOpen] = useState(false)
  const [viewer, setViewer] = useState(null) // { items: string[], index }
  const [brochure, setBrochure] = useState(null) // 'atropine' | 'orthok' | null
  const [toast, setToast] = useState(null)
  const [active, setActive] = useState('start')
  const [pct, setPct] = useState(0)
  const [hudTone, setHudTone] = useState('dark')

  const sfxRef = useRef(sfx)
  const hrRef = useRef(hr)
  sfxRef.current = sfx
  hrRef.current = hr

  useEffect(() => {
    localStorage.setItem('sfx', sfx ? 'on' : 'off')
  }, [sfx])

  const play = useCallback((name) => {
    if (sfxRef.current) beep(name)
  }, [])

  const showToast = useCallback((msg) => setToast({ msg, id: Date.now() }), [])

  const copy = useCallback(
    (text) => {
      showToast('Đã copy!')
      play('click')
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(text).catch(() => {})
      } else {
        const ta = document.createElement('textarea')
        ta.value = text
        ta.style.position = 'fixed'
        ta.style.opacity = '0'
        document.body.appendChild(ta)
        ta.select()
        try { document.execCommand('copy') } catch { /* noop */ }
        ta.remove()
      }
    },
    [play, showToast],
  )

  const goTo = useCallback((id) => {
    const run = () => document.getElementById(id)?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' })
    if (hrRef.current) {
      setHr(false)
      setTimeout(run, 80)
    } else run()
  }, [])

  const scrollTop = useCallback(() => {
    setHr(false)
    window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' })
  }, [])

  const openViewer = useCallback(
    (items, index = 0) => {
      setViewer({ items, index })
      play('open')
    },
    [play],
  )

  const openBrochure = useCallback(
    (id) => {
      setBrochure(id)
      play('open')
    },
    [play],
  )

  // Theo dõi cuộn: % tiến độ, section đang xem, tone cho HUD
  useEffect(() => {
    let raf = 0
    const calc = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      setPct(max > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / max) * 100))) : 0)
      let cur = 'start'
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) cur = s.id
      }
      if (max - window.scrollY < 8) cur = 'finale'
      setActive(cur)
      const sc = document.getElementById('showcase')
      if (sc) {
        const r = sc.getBoundingClientRect()
        setHudTone(r.top <= 40 && r.bottom >= 40 ? 'showcase' : 'dark')
      }
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(calc)
    }
    calc()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    window.addEventListener('load', on)
    const ro = new ResizeObserver(on)
    ro.observe(document.body)
    return () => {
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
      window.removeEventListener('load', on)
      ro.disconnect()
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  // Khóa cuộn nền khi có lớp phủ
  useEffect(() => {
    document.body.style.overflow = hr || viewer || statsOpen || brochure ? 'hidden' : ''
  }, [hr, viewer, statsOpen, brochure])

  const value = useMemo(
    () => ({
      bg, setBg, sfx, setSfx, hr, setHr, statsOpen, setStatsOpen, viewer, setViewer, openViewer,
      brochure, setBrochure, openBrochure,
      toast, setToast, showToast, copy, play, goTo, scrollTop, active, pct,
      showcaseTone: bg === 'white' ? 'light' : 'dark',
      hudTone: hr ? (bg === 'white' ? 'light' : 'dark') : hudTone === 'showcase' ? (bg === 'white' ? 'light' : 'dark') : 'dark',
    }),
    [bg, sfx, hr, statsOpen, viewer, brochure, toast, active, pct, hudTone, openViewer, openBrochure, showToast, copy, play, goTo, scrollTop],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
