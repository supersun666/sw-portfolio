import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import WorkSection from './components/WorkSection'
import ExperienceSection from './components/ExperienceSection'
import ScrollVideoSection from './components/ScrollVideoSection'
import ProjectDetail from './components/ProjectDetail'
import { useCardStack } from './hooks/useCardStack'
import { useSectionSnap } from './hooks/useSectionSnap'
import { assetUrl } from './lib/assetUrl'

const backgroundAssets = {
  '--stack-bg-desktop': `url("${assetUrl('assets/bg.png')}")`,
  '--stack-bg-desktop-dark': `url("${assetUrl('assets/bbg.png')}")`,
  '--stack-bg-tablet': `url("${assetUrl('assets/bgp.png')}")`,
  '--stack-bg-tablet-dark': `url("${assetUrl('assets/bbgp.png')}")`,
  '--stack-bg-mobile': `url("${assetUrl('assets/bgm.png')}")`,
  '--stack-bg-mobile-dark': `url("${assetUrl('assets/bbgm.png')}")`,
}

function HomePage() {
  useCardStack()
  useSectionSnap()

  const location = useLocation()

  // 从详情页返回时，滚动到指定 section
  useEffect(() => {
    const target = location.state?.scrollTo
    if (!target) return
    // 等 DOM 渲染稳定后再滚动
    const timer = setTimeout(() => {
      const el = document.getElementById(target)
      if (el) el.scrollIntoView({ behavior: 'instant' })
    }, 50)
    return () => clearTimeout(timer)
  }, [location.state])

  return (
    <>
      <Header />
      <div className="stack-bg" style={backgroundAssets} aria-hidden="true" />
      <main id="top" className="stack-main">
        <HeroSection />
        <WorkSection />
        <ExperienceSection />
        <ScrollVideoSection />
      </main>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/project/:id" element={<ProjectDetail />} />
      </Routes>
    </BrowserRouter>
  )
}
