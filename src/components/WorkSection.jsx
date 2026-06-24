import { useState, useEffect } from 'react'
import CircularGallery from './CircularGallery'

function getCurrentTheme() {
  return document.documentElement.getAttribute('data-theme') || 'light'
}

const PROJECTS = [
  {
    id: '01',
    type: 'Brand system',
    title: 'Nova Studio 视觉系统',
    year: '2026',
    img: '/assets/manuscript/brand-manuscript.png',
    alt: 'Nova Studio',
    href: 'project-nova.html',
  },
  {
    id: '02',
    type: 'Product interface',
    title: 'FlowDesk 数据看板',
    year: '2025',
    img: '/assets/manuscript/interface-manuscript.png',
    alt: 'FlowDesk',
    href: 'project-flowdesk.html',
  },
  {
    id: '03',
    type: 'Event identity',
    title: 'Orbit 2026 发布会',
    year: '2025',
    img: '/assets/manuscript/event-manuscript.png',
    alt: 'Orbit 2026',
    href: 'project-orbit.html',
  },
  {
    id: '04',
    type: 'Visual archive',
    title: '视觉实验档案',
    year: 'Ongoing',
    img: '/assets/manuscript/hero-manuscript.png',
    alt: '视觉实验档案',
    href: 'project-archive.html',
  },
  {
    id: '05',
    type: 'Editorial web',
    title: 'Editorial Lab 网页视觉',
    year: '2024',
    img: '/assets/manuscript/classical-coding.png',
    alt: 'Editorial Lab',
    href: 'project-editorial.html',
  },
  {
    id: '06',
    type: 'Campaign kit',
    title: 'Campaign Kit 活动套件',
    year: '2024',
    img: '/assets/manuscript/brand-manuscript.png',
    alt: 'Campaign Kit',
    href: 'project-campaign.html',
  },
  {
    id: '07',
    type: 'Design system',
    title: '组件系统与规范',
    year: '2023',
    img: '/assets/manuscript/interface-manuscript.png',
    alt: 'Design System',
    href: 'project-system.html',
  },
]

// 将 PROJECTS 转成 CircularGallery 需要的格式
const GALLERY_ITEMS = PROJECTS.map(p => ({
  image: p.img,
  text: p.title,
}))

export default function WorkSection() {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768)
  const [theme, setTheme] = useState(() => getCurrentTheme())

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const handler = (e) => setIsMobile(e.matches)
    mq.addEventListener('change', handler)
    setIsMobile(mq.matches)
    return () => mq.removeEventListener('change', handler)
  }, [])

  // 监听 data-theme 属性变化（MutationObserver）
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setTheme(getCurrentTheme())
    })
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    return () => observer.disconnect()
  }, [])

  // 从 CSS design token 读取实际颜色值（--ink），确保与全局主题完全同步
  const textColor = getComputedStyle(document.documentElement)
    .getPropertyValue('--ink').trim() || (theme === 'dark' ? '#fff6e5' : '#1a1108')

  return (
    <div className="card-slot" style={{ '--z': 2 }}>
      {/* 去掉 .page 类，让 section 自身就是全宽，不被 page 宽度限制截断 */}
      <section id="work" className="card work-section">
        <div className="work-gallery-fullwidth">
          <CircularGallery
            items={GALLERY_ITEMS}
            bend={isMobile ? 0 : -2}
            textColor={textColor}
            borderRadius={0.02}
            scrollEase={isMobile ? 0.08 : 0.05}
            scrollSpeed={isMobile ? 2 : 1.4}
            font="500 18px sans-serif"
            fontUrl=""
          />
        </div>
      </section>
    </div>
  )
}
