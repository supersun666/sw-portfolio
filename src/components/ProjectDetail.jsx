import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { assetUrl } from '../lib/assetUrl'

// 与 WorkSection.jsx 中的 PROJECTS 保持同步
const PROJECTS = [
  {
    id: 'nova',
    type: 'Brand system',
    title: 'Nova Studio 视觉系统',
    year: '2026',
    img: assetUrl('assets/manuscript/brand-manuscript.png'),
    alt: 'Nova Studio',
    overview: '为 Nova Studio 设计完整的视觉识别系统，涵盖标志、色彩、字体、图形语言及落地应用规范。',
    tags: ['品牌设计', '视觉系统', '排版'],
  },
  {
    id: 'flowdesk',
    type: 'Product interface',
    title: 'FlowDesk 数据看板',
    year: '2025',
    img: assetUrl('assets/manuscript/interface-manuscript.png'),
    alt: 'FlowDesk',
    overview: '为数据团队打造高密度信息展示界面，在保持视觉清晰度的同时提升数据洞察效率。',
    tags: ['UI 设计', '数据可视化', '产品设计'],
  },
  {
    id: 'orbit',
    type: 'Event identity',
    title: 'Orbit 2026 发布会',
    year: '2025',
    img: assetUrl('assets/manuscript/event-manuscript.png'),
    alt: 'Orbit 2026',
    overview: '为年度科技发布会打造完整的活动视觉体系，包括主视觉、舞台设计、物料套件与数字延展。',
    tags: ['活动设计', '动态视觉', '品牌延展'],
  },
  {
    id: 'archive',
    type: 'Visual archive',
    title: '视觉实验档案',
    year: 'Ongoing',
    img: assetUrl('assets/manuscript/hero-manuscript.png'),
    alt: '视觉实验档案',
    overview: '持续进行中的个人视觉实验集，探索排版、图形与数字媒介的边界与可能性。',
    tags: ['实验设计', '个人项目', '视觉探索'],
  },
  {
    id: 'editorial',
    type: 'Editorial web',
    title: 'Editorial Lab 网页视觉',
    year: '2024',
    img: assetUrl('assets/manuscript/classical-coding.png'),
    alt: 'Editorial Lab',
    overview: '将编辑设计语言带入 Web 端，探索长文阅读场景下的排版美学与交互节奏。',
    tags: ['网页设计', '编辑设计', '前端实现'],
  },
  {
    id: 'campaign',
    type: 'Campaign kit',
    title: 'Campaign Kit 活动套件',
    year: '2024',
    img: assetUrl('assets/manuscript/brand-manuscript.png'),
    alt: 'Campaign Kit',
    overview: '为多渠道营销活动设计统一的视觉套件，覆盖社交媒体、落地页、推送物料等场景。',
    tags: ['营销设计', '物料套件', '多渠道'],
  },
  {
    id: 'system',
    type: 'Design system',
    title: '组件系统与规范',
    year: '2023',
    img: assetUrl('assets/manuscript/interface-manuscript.png'),
    alt: 'Design System',
    overview: '从零搭建产品组件库与设计规范体系，推动设计与研发的高效协作与一致性交付。',
    tags: ['设计系统', '组件库', '规范化'],
  },
]

export default function ProjectDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const project = PROJECTS.find(p => p.id === id)

  // 找不到项目时重定向回首页
  useEffect(() => {
    if (!project) navigate('/', { replace: true })
  }, [project, navigate])

  // 进入详情页滚动到顶部
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  if (!project) return null

  // 上一个 / 下一个项目
  const currentIndex = PROJECTS.findIndex(p => p.id === id)
  const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : null
  const nextProject = currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : null

  return (
    <div className="project-detail">
      {/* 顶部导航栏 */}
      <header className="detail-header">
        <button className="detail-back" onClick={() => navigate('/', { state: { scrollTo: 'work' } })}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          返回
        </button>
        <span className="detail-header-type">{project.type}</span>
      </header>

      {/* 主图 */}
      <figure className="detail-cover">
        <img src={project.img} alt={project.alt} />
      </figure>

      {/* 内容区 */}
      <div className="detail-body page">
        {/* 项目标题与元信息 */}
        <div className="detail-meta">
          <span className="detail-year">{project.year}</span>
          <span className="detail-type">{project.type}</span>
        </div>
        <h1 className="detail-title">{project.title}</h1>

        {/* 标签 */}
        <ul className="detail-tags">
          {project.tags.map(tag => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        {/* 项目概述 */}
        <p className="detail-overview">{project.overview}</p>

        {/* 占位内容区域（待填充实际案例内容） */}
        <div className="detail-placeholder">
          <p>案例内容即将上线</p>
        </div>
      </div>

      {/* 上一个 / 下一个项目 */}
      <nav className="detail-nav page">
        <div className="detail-nav-inner">
          {prevProject ? (
            <button className="detail-nav-item detail-nav-prev" onClick={() => navigate(`/project/${prevProject.id}`)}>
              <span className="detail-nav-label">上一个</span>
              <span className="detail-nav-title">{prevProject.title}</span>
            </button>
          ) : <div />}
          {nextProject ? (
            <button className="detail-nav-item detail-nav-next" onClick={() => navigate(`/project/${nextProject.id}`)}>
              <span className="detail-nav-label">下一个</span>
              <span className="detail-nav-title">{nextProject.title}</span>
            </button>
          ) : <div />}
        </div>
      </nav>
    </div>
  )
}
