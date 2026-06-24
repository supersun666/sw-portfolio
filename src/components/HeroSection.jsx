import { useEffect, useRef } from 'react'
import Cube from './Cube'

export default function HeroSection() {
  const sectionRef = useRef(null)

  // Intersection Observer reveal 动效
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
      { threshold: 0.14 }
    )

    const reveals = sectionRef.current?.querySelectorAll('.reveal') ?? []
    reveals.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="card-slot" style={{ '--z': 1 }}>
      <section className="card hero page" ref={sectionRef}>
        <div className="hero-layout">
          <div className="hero-group">
            <Cube />
          <div className="hero-copy reveal">
            <p className="eyebrow">DESIGN TO SEE AI TO BE</p>
            <h1><span className="line1">设计见真</span> <span className="line2">AI成实</span></h1>
            <p className="intro" style={{fontFamily: "var(--sans)", fontWeight: "var(--font-weight-normal)", marginBottom: 0}}>
              面向 AI 时代的 PDE 转型，关注产品体验、交互设计与工程实现，
              探索从问题定义、体验设计到原型实现与快速验证的完整过程。
            </p>
          </div>
          </div>{/* hero-group */}
        </div>
      </section>
    </div>
  )
}
