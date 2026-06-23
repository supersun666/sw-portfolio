import { useState, useCallback, useRef } from 'react'

function getCurrentTheme() {
  const saved = localStorage.getItem('theme')
  if (saved) return saved
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function applyThemeToDom(theme) {
  document.documentElement.setAttribute('data-theme', theme)
  document.documentElement.style.colorScheme = theme
  localStorage.setItem('theme', theme)
}

// 移动端（触摸设备）检测：View Transition 在 iOS Safari 会导致页面上滚，跳过
const isTouchDevice = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches

export function useTheme() {
  const [theme, setTheme] = useState(() => getCurrentTheme())
  const isTransitioning = useRef(false)

  const toggleTheme = useCallback(async (toggleEl) => {
    // 防止并发：上一次还没结束就忽略新点击
    if (isTransitioning.current) return
    isTransitioning.current = true

    const currentTheme = getCurrentTheme()
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark'

    // 移动端 / 不支持 View Transition：直接切换，无动画
    if (isTouchDevice || !document.startViewTransition) {
      applyThemeToDom(newTheme)
      setTheme(newTheme)
      isTransitioning.current = false
      return
    }

    const transition = document.startViewTransition(() => {
      applyThemeToDom(newTheme)
      setTheme(newTheme)
    })

    try {
      await transition.ready

      if (toggleEl) {
        const { top, left, width, height } = toggleEl.getBoundingClientRect()
        const x = left + width / 2
        const y = top + height / 2
        const maxRadius = Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y)
        )

        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${maxRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 400,
            easing: 'ease-in-out',
            pseudoElement: '::view-transition-new(root)',
          }
        )
      }

      await transition.finished
    } finally {
      isTransitioning.current = false
    }
  }, [])

  return { theme, toggleTheme }
}
