import { useEffect } from 'react'

/**
 * PC 端 section snap 滚动（触控板友好 + 平滑动画版）
 *
 * 策略：
 * 1. 用 rAF 自己做缓动动画（ease-in-out），动画期间 scrollY 精确可控
 * 2. 动画进行中拦截所有 wheel 事件，彻底防止触控板惯性触发二次 snap
 * 3. deltaY 累积阈值，过滤触控板小幅惯性
 */
export function useSectionSnap() {
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return

    let isAnimating = false
    let rafId = null
    let accumY = 0
    let accumTimer = null

    const TRIGGER = 50      // 累积 deltaY 阈值
    const DURATION = 600    // 动画时长 ms
    const LOCK_EXTRA = 400  // 动画结束后额外锁定 ms（等惯性消退）

    // ease-in-out 缓动函数
    function easeInOut(t) {
      return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t
    }

    function animateTo(target) {
      if (isAnimating) return
      isAnimating = true
      window.__snapLock = true   // 通知 CircularGallery 忽略 wheel
      accumY = 0

      const start = window.scrollY
      const diff = target - start
      if (Math.abs(diff) < 1) {
        isAnimating = false
        window.__snapLock = false
        return
      }

      // 临时禁用 CSS scroll-behavior: smooth，让 rAF 完全控制每帧位置
      document.documentElement.style.scrollBehavior = 'auto'

      const startTime = performance.now()

      function step(now) {
        const elapsed = now - startTime
        const t = Math.min(elapsed / DURATION, 1)
        const eased = easeInOut(t)
        window.scrollTo(0, start + diff * eased)

        if (t < 1) {
          rafId = requestAnimationFrame(step)
        } else {
          // 动画结束，精确落点
          window.scrollTo(0, target)
          // 恢复 CSS scroll-behavior
          document.documentElement.style.scrollBehavior = ''
          // 额外锁定，等触控板惯性消退后再解锁 gallery 的 wheel
          setTimeout(() => {
            isAnimating = false
            window.__snapLock = false
            accumY = 0
          }, LOCK_EXTRA)
        }
      }

      rafId = requestAnimationFrame(step)
    }

    function getSlots() {
      return Array.from(document.querySelectorAll('.card-slot:not(.video-card-slot)'))
    }

    function getSnapPoints(slots) {
      return slots.map(slot => slot.offsetTop)
    }

    function onWheel(e) {
      // 动画进行中：拦截所有 wheel，彻底屏蔽触控板惯性
      if (isAnimating) {
        e.preventDefault()
        return
      }

      const slots = getSlots()
      if (slots.length < 2) return

      const snapPoints = getSnapPoints(slots)
      const scrollY = window.scrollY
      const dy = e.deltaY
      const THRESHOLD = 4

      let currentIdx = 0
      for (let i = snapPoints.length - 1; i >= 0; i--) {
        if (scrollY >= snapPoints[i] - THRESHOLD) {
          currentIdx = i
          break
        }
      }

      const slotStart = snapPoints[currentIdx]
      const atSlotStart = Math.abs(scrollY - slotStart) <= THRESHOLD

      // 累积 deltaY，超阈值才触发
      function trySnap(targetY) {
        accumY += dy
        clearTimeout(accumTimer)
        accumTimer = setTimeout(() => { accumY = 0 }, 300)
        if (Math.abs(accumY) >= TRIGGER) {
          accumY = 0
          animateTo(targetY)
        }
      }

      // ── hero（slot 0）────────────────────────────────────────────────
      if (currentIdx === 0) {
        e.preventDefault()
        if (dy > 0) trySnap(snapPoints[1])
        else if (dy < 0) trySnap(0)
        return
      }

      // ── work section（slot 1）────────────────────────────────────────
      if (currentIdx === 1) {
        const workSlotHeight = slots[1].offsetHeight
        const workSlotEnd = slotStart + workSlotHeight
        const atWorkBottom = scrollY >= workSlotEnd - window.innerHeight - THRESHOLD

        if (atWorkBottom && dy > 0 && slots.length > 2) {
          e.preventDefault()
          trySnap(snapPoints[2])
          return
        }

        if (atSlotStart && dy < 0) {
          e.preventDefault()
          trySnap(0)
          return
        }

        // work 内部自由滚动
        accumY = 0
        return
      }

      // ── experience 及以后（slot 2+）──────────────────────────────────
      if (currentIdx >= 2 && atSlotStart && dy < 0) {
        e.preventDefault()
        trySnap(snapPoints[currentIdx - 1])
        return
      }

      accumY = 0
    }

    window.addEventListener('wheel', onWheel, { passive: false })

    return () => {
      window.removeEventListener('wheel', onWheel)
      if (rafId) cancelAnimationFrame(rafId)
      clearTimeout(accumTimer)
    }
  }, [])
}
