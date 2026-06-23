import { useEffect } from 'react'

/**
 * Letter Swap PingPong Hook
 * 移植自 letter-swap-web.js，对指定选择器的链接应用双层字母滑动动效
 * 支持 React StrictMode（mount→unmount→remount），cleanup 时完整还原 DOM
 */
export function useLetterSwap(selector, options = {}) {
  useEffect(() => {
    const {
      reverse = true,
      duration = 0.6,
      staggerDuration = 0.03,
      staggerFrom = 'first',
    } = options

    const elements = document.querySelectorAll(selector)
    if (!elements.length) return

    const cleanups = []

    elements.forEach((el) => {
      // 已初始化过则跳过（防止同一次 mount 重复调用）
      if (el.dataset.lsInit) return
      el.dataset.lsInit = '1'

      // 保存原始文本，用于 cleanup 还原
      const originalText = el.textContent.trim()
      if (!originalText) return

      // 保存原始 style，cleanup 时还原
      const originalStyle = el.getAttribute('style') || ''

      // 构建双层字母结构
      el.style.cssText =
        'display:inline-flex;align-items:center;justify-content:center;overflow:hidden;position:relative;'

      const wrapper = document.createElement('span')
      wrapper.setAttribute('aria-hidden', 'true')
      wrapper.style.cssText = 'display:inline-flex;overflow:hidden;position:relative;'

      // 无障碍隐藏原文
      const srOnly = document.createElement('span')
      srOnly.className = 'sr-only'
      srOnly.style.cssText =
        'position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;'
      srOnly.textContent = originalText
      wrapper.appendChild(srOnly)

      const chars = Array.from(originalText)
      const letterEls = []
      const secondaryEls = []

      chars.forEach((char) => {
        const slot = document.createElement('span')
        slot.style.cssText = 'position:relative;display:inline-flex;white-space:pre;'

        const primary = document.createElement('span')
        primary.className = 'ls-letter'
        primary.style.cssText =
          'position:relative;display:inline-block;top:0;transform:translateY(0%);'
        primary.textContent = char

        const secondary = document.createElement('span')
        secondary.className = 'ls-letter-secondary'
        secondary.style.cssText =
          'position:absolute;display:inline-block;left:0;top:-100%;'
        secondary.textContent = char

        slot.appendChild(primary)
        slot.appendChild(secondary)
        wrapper.appendChild(slot)
        letterEls.push(primary)
        secondaryEls.push(secondary)
      })

      el.textContent = ''
      el.appendChild(wrapper)

      // spring 缓动近似
      const easing = 'cubic-bezier(0.34, 1.56, 0.64, 1)'

      function getDelay(i, total) {
        if (staggerFrom === 'last') return (total - 1 - i) * staggerDuration
        if (staggerFrom === 'center') {
          const center = (total - 1) / 2
          return Math.abs(i - center) * staggerDuration
        }
        return i * staggerDuration // 'first' default
      }

      function animateIn() {
        const dir = reverse ? -1 : 1
        letterEls.forEach((letter, i) => {
          const delay = getDelay(i, letterEls.length)
          letter.style.transition = `transform ${duration}s ${easing} ${delay}s`
          letter.style.transform = `translateY(${dir * 100}%)`
        })
        secondaryEls.forEach((letter, i) => {
          const delay = getDelay(i, secondaryEls.length)
          letter.style.transition = `transform ${duration}s ${easing} ${delay}s`
          letter.style.transform = `translateY(${dir * 100}%)`
        })
      }

      function animateOut() {
        letterEls.forEach((letter, i) => {
          const delay = getDelay(i, letterEls.length)
          letter.style.transition = `transform ${duration}s ${easing} ${delay}s`
          letter.style.transform = 'translateY(0%)'
        })
        secondaryEls.forEach((letter, i) => {
          const delay = getDelay(i, secondaryEls.length)
          letter.style.transition = `transform ${duration}s ${easing} ${delay}s`
          letter.style.transform = 'translateY(0%)'
        })
      }

      el.addEventListener('mouseenter', animateIn)
      el.addEventListener('mouseleave', animateOut)

      cleanups.push(() => {
        el.removeEventListener('mouseenter', animateIn)
        el.removeEventListener('mouseleave', animateOut)
        // 完整还原 DOM，让下一次 mount 能从干净状态重新初始化
        el.textContent = originalText
        if (originalStyle) {
          el.setAttribute('style', originalStyle)
        } else {
          el.removeAttribute('style')
        }
        delete el.dataset.lsInit
      })
    })

    return () => cleanups.forEach((fn) => fn())
  }, [selector]) // eslint-disable-line react-hooks/exhaustive-deps
}
