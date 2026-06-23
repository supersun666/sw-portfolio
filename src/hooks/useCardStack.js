import { useEffect } from 'react'

/**
 * 卡片堆叠高度计算
 * 等字体 + 图片就绪后测量，避免二次修正导致的移动端卡顿跳位
 */
export function useCardStack() {
  useEffect(() => {
    function setup() {
      const vh = window.innerHeight
      const slots = Array.from(document.querySelectorAll('.card-slot'))
      if (!slots.length) return

      slots.forEach((slot, i) => {
        const card = slot.querySelector('.card')
        if (!card) return
        // video-card-slot 高度由 ScrollVideoSection 自己管理
        if (slot.classList.contains('video-card-slot')) return

        // Hero slot 固定 100vh
        if (i === 0) {
          slot.style.height = vh + 'px'
          return
        }

        // 其余 slot：克隆测量真实内容高度
        const cardWidth = card.getBoundingClientRect().width || window.innerWidth
        const clone = card.cloneNode(true)
        Object.assign(clone.style, {
          position: 'fixed',
          visibility: 'hidden',
          pointerEvents: 'none',
          transform: 'none',
          overflow: 'visible',
          height: 'auto',
          top: '-9999px',
          left: '0',
          width: cardWidth + 'px',
          zIndex: '-1',
        })
        document.body.appendChild(clone)
        const h = Math.max(clone.scrollHeight, vh)
        document.body.removeChild(clone)

        // 只在高度真正变化时才更新，避免无意义的重排
        if (slot.style.height !== h + 'px') {
          slot.style.height = h + 'px'
        }
      })
    }

    // 等字体加载完再做第一次测量，避免字体回流导致高度二次修正
    const firstMeasure = () => requestAnimationFrame(setup)

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(firstMeasure)
    } else {
      firstMeasure()
    }

    // load 事件兜底（图片等资源加载完后重新测量）
    window.addEventListener('load', setup)

    // ResizeObserver 监听每张卡片内容变化，实时修正 slot 高度
    let roTimer = null
    const ro = new ResizeObserver(() => {
      clearTimeout(roTimer)
      roTimer = setTimeout(setup, 100)
    })
    document.querySelectorAll('.card-slot:not(.video-card-slot) .card').forEach(card => {
      ro.observe(card)
    })

    let resizeTimer
    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(setup, 150)
    }
    window.addEventListener('resize', onResize)

    // 外部可通过 dispatchEvent(new CustomEvent('card-stack-refresh')) 触发重算
    const onRefresh = () => requestAnimationFrame(setup)
    window.addEventListener('card-stack-refresh', onRefresh)

    return () => {
      clearTimeout(resizeTimer)
      clearTimeout(roTimer)
      ro.disconnect()
      window.removeEventListener('load', setup)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('card-stack-refresh', onRefresh)
    }
  }, [])
}
