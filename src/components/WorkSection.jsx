import { useEffect, useRef } from 'react'

const PROJECTS = [
  {
    id: '01',
    type: 'Brand system',
    title: 'Nova Studio 视觉系统',
    role: 'Creative Direction',
    year: '2026',
    img: '/assets/manuscript/brand-manuscript.png',
    alt: 'Nova Studio',
    href: 'project-nova.html',
  },
  {
    id: '02',
    type: 'Product interface',
    title: 'FlowDesk 数据看板',
    role: 'UX Structure',
    year: '2025',
    img: '/assets/manuscript/interface-manuscript.png',
    alt: 'FlowDesk',
    href: 'project-flowdesk.html',
  },
  {
    id: '03',
    type: 'Event identity',
    title: 'Orbit 2026 发布会',
    role: 'Motion Identity',
    year: '2025',
    img: '/assets/manuscript/event-manuscript.png',
    alt: 'Orbit 2026',
    href: 'project-orbit.html',
  },
  {
    id: '04',
    type: 'Visual archive',
    title: '视觉实验档案',
    role: 'Visual Exploration',
    year: 'Ongoing',
    img: '/assets/manuscript/hero-manuscript.png',
    alt: '视觉实验档案',
    href: 'project-archive.html',
  },
  {
    id: '05',
    type: 'Editorial web',
    title: 'Editorial Lab 网页视觉',
    role: 'Web Visual',
    year: '2024',
    img: '/assets/manuscript/classical-coding.png',
    alt: 'Editorial Lab',
    href: 'project-editorial.html',
  },
  {
    id: '06',
    type: 'Campaign kit',
    title: 'Campaign Kit 活动套件',
    role: 'Launch Assets',
    year: '2024',
    img: '/assets/manuscript/brand-manuscript.png',
    alt: 'Campaign Kit',
    href: 'project-campaign.html',
  },
  {
    id: '07',
    type: 'Design system',
    title: '组件系统与规范',
    role: 'Design System',
    year: '2023',
    img: '/assets/manuscript/interface-manuscript.png',
    alt: 'Design System',
    href: 'project-system.html',
  },
]

export default function WorkSection() {
  const railRef = useRef(null)

  useEffect(() => {
    const rail = railRef.current
    if (!rail) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.14 }
    )

    observer.observe(rail)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="card-slot" style={{ '--z': 2 }}>
      <section id="work" className="card work-section page">
        <div ref={railRef} className="project-rail reveal" aria-label="作品列表">
          {PROJECTS.map((p) => (
            <a key={p.id} className="project-card" href={p.href}>
              <figure className="project-cover">
                <img src={p.img} alt={p.alt} />
              </figure>
              <span className="case-id">{p.id} / {p.type}</span>
              <h3>{p.title}</h3>
              <div className="project-meta">
                <span>{p.year}</span>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}
