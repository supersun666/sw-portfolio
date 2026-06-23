import { useState } from 'react'

/**
 * Letter Swap PingPong — 纯 React 组件实现
 * 直接在 JSX 里渲染双层字母，彻底避免 DOM 操作和 StrictMode 问题
 *
 * reverse=true  → 主层向上飞出，副层从下方滑入（原版默认行为）
 * reverse=false → 主层向下飞出，副层从上方滑入
 */
export default function LetterSwapLink({
  href,
  children,
  onClick,
  duration = 0.6,
  staggerDuration = 0.03,
  reverse = true,
}) {
  const [hovered, setHovered] = useState(false)

  // 移动端（不支持 hover）不触发字母动画
  const canHover = typeof window !== 'undefined'
    ? window.matchMedia('(hover: hover)').matches
    : true

  const text = typeof children === 'string' ? children : ''
  const chars = Array.from(text)
  const easing = 'cubic-bezier(0.34, 1.56, 0.64, 1)'

  // reverse=true: 主层向上(-100%)飞出，副层从下(+100%)滑入
  // reverse=false: 主层向下(+100%)飞出，副层从上(-100%)滑入
  const exitDir = reverse ? '-100%' : '100%'
  const enterStart = reverse ? '100%' : '-100%'

  return (
    <a
      href={href}
      onClick={onClick}
      onMouseEnter={() => canHover && setHovered(true)}
      onMouseLeave={() => canHover && setHovered(false)}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        position: 'relative',
        verticalAlign: 'middle',
      }}
    >
      {/* 无障碍：屏幕阅读器读原文 */}
      <span style={{
        position: 'absolute', width: 1, height: 1, padding: 0,
        margin: -1, overflow: 'hidden', clip: 'rect(0,0,0,0)',
        whiteSpace: 'nowrap', border: 0,
      }}>
        {text}
      </span>

      {/* 可见字母层 */}
      <span aria-hidden="true" style={{ display: 'inline-flex' }}>
        {chars.map((char, i) => {
          const delay = `${i * staggerDuration}s`

          return (
            <span
              key={i}
              style={{ position: 'relative', display: 'inline-block', whiteSpace: 'pre' }}
            >
              {/* 主层：默认可见，hover 时飞出 */}
              <span style={{
                display: 'block',
                transform: hovered ? `translateY(${exitDir})` : 'translateY(0%)',
                transition: `transform ${duration}s ${easing} ${delay}`,
              }}>
                {char}
              </span>

              {/* 副层：默认在视口外，hover 时滑入 */}
              <span style={{
                position: 'absolute',
                top: 0,
                left: 0,
                display: 'block',
                transform: hovered ? 'translateY(0%)' : `translateY(${enterStart})`,
                transition: `transform ${duration}s ${easing} ${delay}`,
              }}>
                {char}
              </span>
            </span>
          )
        })}
      </span>
    </a>
  )
}
