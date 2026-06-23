import { useEffect, useRef, useState } from 'react'

const EXP_ITEMS = [
  {
    period: '2024 — Present',
    title: 'Independent Designer',
    desc: '为品牌、产品和活动项目提供视觉系统、界面结构、落地页面与动态资产设计。',
  },
  {
    period: '2022 — 2024',
    title: 'Visual / UI Designer',
    desc: '参与产品界面、运营活动、品牌视觉延展和设计规范维护，负责从概念到交付的完整设计流程。',
  },
  {
    period: '2020 — 2022',
    title: 'Junior Designer',
    desc: '完成页面视觉、社媒物料、基础品牌应用和项目提案版式，建立对商业设计节奏的判断。',
  },
  {
    period: '2018 — 2020',
    title: 'Design Intern',
    desc: '协助完成品牌视觉识别、印刷物料及数字内容的设计执行，对商业项目工作流程有了初步认知。',
  },
  {
    period: '2016 — 2018',
    title: 'Graphic Design Student',
    desc: '系统学习平面设计原理、版式排版、导视设计与数字媒体制作，建立视觉思维基础。',
  },
  {
    period: '2014 — 2016',
    title: 'Art Direction Exploration',
    desc: '尝试平面排版、摄影后期与手工绘制，开始建立自己的视觉语言和审美假设。',
  },
  {
    period: '2012 — 2014',
    title: 'Visual Curiosity',
    desc: '对图像、色彩与版式产生兴趣，开始自学系列视觉创作工具，尝试将想法转化为可见的图像语言。',
  },
  {
    period: '2011',
    title: 'The Beginning',
    desc: '第一次拿起画笔，第一次意识到视觉可以传递不能言说的东西。从那一刻起，设计成为了探索世界的方式。',
  },
]

const MOBILE_INITIAL = 3

export default function ExperienceSection() {
  const rightRef = useRef(null)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.2 }
    )

    const items = rightRef.current?.querySelectorAll('.exp-item, .exp-more-btn') ?? []
    items.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [expanded]) // expanded 变化时重新绑定，让新显示的条目也能触发动效

  return (
    <div className="card-slot" style={{ '--z': 3 }}>
      <section id="experience" className="card experience-section">
        <div className="exp-inner">
          <div className="exp-left">
            <p className="eyebrow">Experience</p>
            <h2>初心未改，<br />那股劲儿<br />还在。</h2>
          </div>
          <div
            className={`exp-right${expanded ? ' exp-right--expanded' : ''}`}
            ref={rightRef}
          >
            {EXP_ITEMS.map((item, i) => (
              <article
                key={i}
                className={`exp-item${i >= MOBILE_INITIAL ? ' exp-item--extra' : ''}`}
              >
                <span className="exp-period">{item.period}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
            {/* 按钮：CSS 控制只在移动端且未展开时显示 */}
            <button
              className="exp-more-btn"
              onClick={() => {
                setExpanded(true)
                // 双层 rAF：确保 React 完成 DOM 更新后再通知 card-stack 重新测量
                requestAnimationFrame(() => {
                  requestAnimationFrame(() => {
                    window.dispatchEvent(new CustomEvent('card-stack-refresh'))
                  })
                })
              }}
            >
              展开更多
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
