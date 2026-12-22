import { MotionConfig } from 'motion/react'
import { assets, stages } from './data/portfolioData'
import { UiProvider, useUi } from './context/UiContext'
import Hud from './components/Hud'
import Minimap from './components/Minimap'
import Hero from './components/Hero'
import IntroStrip from './components/IntroStrip'
import Stage from './components/Stage'
import VideoShowcase from './components/VideoShowcase'
import Finale from './components/Finale'
import PlayerStatsModal from './components/PlayerStatsModal'
import FullscreenViewer from './components/FullscreenViewer'
import BrochureViewer from './components/BrochureViewer'
import HrQuickView from './components/HrQuickView'
import Toast from './components/Toast'

/** Nền lưới trắng cố định cho vùng trưng bày, có mép trên chuyển mờ mượt từ nền xanh sang trắng. */
function ShowcaseWhiteBg({ visible = true }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 [clip-path:inset(0)] transition-opacity duration-500 ${visible ? 'opacity-100' : 'opacity-0'}`}
      style={{
        WebkitMaskImage: 'linear-gradient(to bottom, transparent 0px, transparent 100px, #000 260px)',
        maskImage: 'linear-gradient(to bottom, transparent 0px, transparent 100px, #000 260px)',
      }}
    >
      <div className="fixed inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${assets.backgrounds.white})` }} />
    </div>
  )
}

function Page() {
  const { bg, showcaseTone } = useUi()
  return (
    <>
      {/* Một lớp nền xanh cố định liền mạch cho toàn trang - không còn đường cắt clip-path giữa các section */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${assets.backgrounds.blue})` }}
      />
      <Hud />
      <Minimap />
      <main>
        <section id="start" data-tone="dark" className="relative isolate text-[var(--ink)]">
          <Hero />
          <IntroStrip />
        </section>

        <div id="showcase" data-tone={showcaseTone} className="relative isolate text-[var(--ink)]">
          <ShowcaseWhiteBg visible={bg === 'white'} />
          {stages.map((s, i) => (
            <Stage key={s.slug} stage={s} first={i === 0} />
          ))}
          <VideoShowcase />
        </div>

        <section id="finale" data-tone="dark" className="relative isolate text-[var(--ink)]">
          <Finale />
        </section>
      </main>
      <HrQuickView />
      <PlayerStatsModal />
      <FullscreenViewer />
      <BrochureViewer />
      <Toast />
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <UiProvider>
        <Page />
      </UiProvider>
    </MotionConfig>
  )
}
