import Header from './components/Header'
import HeroSection from './components/HeroSection'
import WorkSection from './components/WorkSection'
import ExperienceSection from './components/ExperienceSection'
import ScrollVideoSection from './components/ScrollVideoSection'
import { useCardStack } from './hooks/useCardStack'
import { useSectionSnap } from './hooks/useSectionSnap'

export default function App() {
  // 卡片堆叠高度计算
  useCardStack()
  // PC 端 hero ↔ work section snap 滚动
  useSectionSnap()

  return (
    <>
      <Header />

      {/* 全局固定背景，hero 透明时透出此背景 */}
      <div className="stack-bg" aria-hidden="true" />

      <main id="top" className="stack-main">
        <HeroSection />
        <WorkSection />
        <ExperienceSection />
        <ScrollVideoSection />
      </main>
    </>
  )
}
