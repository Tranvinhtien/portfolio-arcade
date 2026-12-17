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

/** Nền "cửa sổ": ảnh cố định (fixed) nhưng chỉ hiện trong vùng của section. */
function Window({ src, visible = true }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 [clip-path:inset(0)] transition-opacity duration-500 ${visible ? 'opacity-100' : 'opacity-0'}`}>
      <div className="fixed inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${src})` }} />
    </div>
  )
}

function Page() {
  const { bg, showcaseTone } = useUi()
  return (
    <>
      <Hud />
      <Minimap />
      <main>
        <section id="start" data-tone="dark" className="relative isolate text-[var(--ink)]">
          <Window src={assets.backgrounds.blue} />
          <Hero />
          <IntroStrip />
        </section>

        <div id="showcase" data-tone={showcaseTone} className="relative isolate -mt-[2px] text-[var(--ink)]">
          <Window src={assets.backgrounds.white} visible={bg === 'white'} />
          <Window src={assets.backgrounds.blue} visible={bg === 'blue'} />
          {stages.map((s, i) => (
            <Stage key={s.slug} stage={s} first={i === 0} />
          ))}
          <VideoShowcase />
        </div>

        <section id="finale" data-tone="dark" className="relative isolate text-[var(--ink)]">
          <Window src={assets.backgrounds.blue} />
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
    <UiProvider>
      <Page />
    </UiProvider>
  )
}
