import { useEffect, useRef, useState } from 'react'
import QRCode from './QRCode'
import Signature from './Signature'

export default function ScrollVideoSection() {
  const slotRef = useRef(null)
  const cardSlotRef = useRef(null)
  const videoRef = useRef(null)
  const hintRef = useRef(null)
  const contactRef = useRef(null)
  const videoCardRef = useRef(null)
  const replayRef = useRef(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // 禁止背后滚动
  useEffect(() => {
    if (isModalOpen) {
      document.body.classList.add('modal-open')
    } else {
      document.body.classList.remove('modal-open')
    }
    return () => {
      document.body.classList.remove('modal-open')
    }
  }, [isModalOpen])

  useEffect(() => {
    const slot = slotRef.current
    const cardSlot = cardSlotRef.current
    const video = videoRef.current
    const hint = hintRef.current
    const contact = contactRef.current
    const videoCard = videoCardRef.current
    const replayBtn = replayRef.current
    if (!slot || !video) return

    // 检测是否为触摸设备（移动端）
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches

    video.controls = false

    // 微信 WebView：必须通过 WeixinJSBridgeReady 触发才能加载视频
    function tryLoad() {
      video.load()
      // 移动端不自动播放，只 load
      if (!isTouchDevice) {
        video.play().catch(() => {})
      }
    }

    if (typeof window.WeixinJSBridge !== 'undefined') {
      window.WeixinJSBridge.invoke('getNetworkType', {}, tryLoad)
    } else {
      document.addEventListener('WeixinJSBridgeReady', tryLoad, { once: true })
    }
    tryLoad()

    // ── 桌面端：滚动控制播放 ──────────────────────────────
    if (!isTouchDevice) {
      const VH_PER_SEC = 40
      let playbackSpeed = 1

      function setSlotHeight() {
        if (!video.duration) return
        const h = (video.duration * VH_PER_SEC * playbackSpeed + 100) + 'vh'
        slot.style.height = h
        if (cardSlot) cardSlot.style.height = h
      }

      video.addEventListener('loadedmetadata', setSlotHeight)
      if (video.readyState >= 1) setSlotHeight()

      let targetTime = 0
      let rafId = null

      function rafLoop() {
        if (!video.duration) { rafId = requestAnimationFrame(rafLoop); return }
        const diff = targetTime - video.currentTime
        if (Math.abs(diff) > 0.01) {
          video.currentTime += diff * 0.3 * playbackSpeed
        }
        rafId = requestAnimationFrame(rafLoop)
      }
      rafId = requestAnimationFrame(rafLoop)

      window.setVideoPlaybackSpeed = (speed) => {
        playbackSpeed = speed
        setSlotHeight()
      }

      function onScroll() {
        if (!video.duration) return
        const rect = slot.getBoundingClientRect()
        const scrolled = -rect.top
        const totalScroll = slot.offsetHeight - window.innerHeight
        const progress = Math.max(0, Math.min(1, scrolled / totalScroll))
        targetTime = progress * video.duration

        if (videoCard && cardSlot) {
          const cardRect = cardSlot.getBoundingClientRect()
          videoCard.classList.toggle('is-pinned', cardRect.top <= 74)
        }

        if (hint) hint.classList.toggle('is-hidden', progress >= 0.9)
        if (contact) contact.classList.toggle('is-visible', progress >= 0.9)
      }

      function onWheel(e) {
        const rect = slot.getBoundingClientRect()
        const isAtTop = rect.top >= 0
        const isAtBottom = rect.bottom <= window.innerHeight
        if ((isAtTop && e.deltaY < 0) || (isAtBottom && e.deltaY > 0)) {
          e.preventDefault()
        }
      }

      window.addEventListener('scroll', onScroll, { passive: true })
      slot.addEventListener('wheel', onWheel, { passive: false })
      onScroll()

      return () => {
        cancelAnimationFrame(rafId)
        window.removeEventListener('scroll', onScroll)
        slot.removeEventListener('wheel', onWheel)
        video.removeEventListener('loadedmetadata', setSlotHeight)
        document.removeEventListener('WeixinJSBridgeReady', tryLoad)
        delete window.setVideoPlaybackSpeed
      }
    }

    // ── 移动端：按住播放 ──────────────────────────────────
    slot.style.height = '100vh'
    if (cardSlot) cardSlot.style.height = '100vh'

    // 是否处于"自动播放到结尾"模式（由联系方式导航触发）
    let isAutoPlaying = false

    // 视频播放完后显示联系方式
    function onEnded() {
      isAutoPlaying = false
      if (contact) contact.classList.add('is-visible')
      if (hint) hint.classList.add('is-hidden')
    }
    video.addEventListener('ended', onEnded)

    // 重新播放按钮：只回首帧，不自动播放
    function onReplay() {
      isAutoPlaying = false
      video.currentTime = 0
      video.pause()
      if (contact) contact.classList.remove('is-visible')
      if (hint) hint.classList.remove('is-hidden')
    }
    if (replayBtn) replayBtn.addEventListener('click', onReplay)

    // 暴露给 Header：从头以正常速度播放到结尾，播完显示联系方式
    window.playVideoToEnd = () => {
      isAutoPlaying = true
      video.currentTime = 0
      video.playbackRate = 8
      if (hint) hint.classList.add('is-hidden')
      if (contact) contact.classList.remove('is-visible')
      video.play().catch(() => {})
    }

    // 按住播放：区分滑动（滚动页面）和按住（播放视频）
    let holdTimer = null
    let touchStartY = 0
    let isHolding = false
    const HOLD_DELAY = 150   // ms，超过此时间且位移小才算"按住"
    const MOVE_THRESHOLD = 8 // px，超过此位移认为是滑动

    function startHold() {
      if (video.ended || isAutoPlaying) return // 自动播放中或已结束，不响应按住
      isHolding = true
      video.playbackRate = 3
      video.play().catch(() => {})
      if (hint) hint.classList.add('is-hidden')
    }

    function stopHold() {
      clearTimeout(holdTimer)
      holdTimer = null
      if (isHolding) {
        isHolding = false
        if (!isAutoPlaying) {
          video.pause()
          if (!video.ended && hint) hint.classList.remove('is-hidden')
        }
      }
    }

    function onTouchStart(e) {
      touchStartY = e.touches[0].clientY
      isHolding = false
      holdTimer = setTimeout(startHold, HOLD_DELAY)
    }

    function onTouchMove(e) {
      if (isHolding) return // 已进入按住状态，不处理移动

      const currentY = e.touches[0].clientY
      const dy = Math.abs(currentY - touchStartY)
      if (dy > MOVE_THRESHOLD) {
        // 判定为滑动，取消按住计时
        clearTimeout(holdTimer)
        holdTimer = null
      }

      // 底部边界锁定：已到页面底部时，阻止继续向上滑（手指上移 = currentY < touchStartY）
      const atBottom =
        window.innerHeight + window.scrollY >= document.body.scrollHeight - 2
      if (atBottom && currentY < touchStartY) {
        e.preventDefault()
      }
    }

    function onTouchEnd() {
      stopHold()
    }

    // 吸顶逻辑：进入视口后 is-pinned
    function onScroll() {
      if (videoCard && cardSlot) {
        const cardRect = cardSlot.getBoundingClientRect()
        videoCard.classList.toggle('is-pinned', cardRect.top <= 74)
      }
    }

    const sticky = slot.closest('.video-scroll-sticky') || slot.parentElement

    // 阻止 iOS 长按震动和系统上下文菜单
    function onContextMenu(e) { e.preventDefault() }
    sticky.addEventListener('contextmenu', onContextMenu)

    sticky.addEventListener('touchstart', onTouchStart, { passive: true })
    sticky.addEventListener('touchmove', onTouchMove, { passive: false })
    sticky.addEventListener('touchend', onTouchEnd)
    sticky.addEventListener('touchcancel', onTouchEnd)
    window.addEventListener('scroll', onScroll, { passive: true })

    // 更新提示文字为"按住播放"
    const hintSpan = hint?.querySelector('span')
    if (hintSpan) hintSpan.textContent = '按住播放'

    return () => {
      sticky.removeEventListener('contextmenu', onContextMenu)
      sticky.removeEventListener('touchstart', onTouchStart)
      sticky.removeEventListener('touchmove', onTouchMove)
      sticky.removeEventListener('touchend', onTouchEnd)
      sticky.removeEventListener('touchcancel', onTouchEnd)
      clearTimeout(holdTimer)
      window.removeEventListener('scroll', onScroll)
      video.removeEventListener('ended', onEnded)
      if (replayBtn) replayBtn.removeEventListener('click', onReplay)
      delete window.playVideoToEnd
      document.removeEventListener('WeixinJSBridgeReady', tryLoad)
    }
  }, [])

  return (
    <div className="card-slot video-card-slot" style={{ '--z': 4 }} ref={cardSlotRef}>
      <div className="card video-card" ref={videoCardRef}>
        <div className="video-scroll-slot" ref={slotRef}>
          <div className="video-scroll-sticky">
            <video
              id="scroll-video"
              ref={videoRef}
              src="/assets/callback-scrub.mp4"
              muted
              playsInline
              preload="auto"
              webkit-playsinline="true"
              x5-playsinline="true"
              x5-video-player-type="h5"
              x5-video-player-fullscreen="false"
              className="scroll-video"
            />

            <div className="video-scroll-hint" ref={hintRef}>
              <svg
                className="hint-icon"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="5" y="2" width="14" height="20" rx="7" />
                <path d="M12 6v4" />
              </svg>
              <span>滚动控制播放</span>
            </div>

            <div
              className="video-contact"
              aria-label="联系方式"
              id="video-contact"
              ref={contactRef}
            >
              <button
                className="vc-trigger-btn"
                aria-label="联系我"
                onClick={() => setIsModalOpen(true)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z"/>
                  <path d="M16 8 2 22"/>
                  <path d="M17.5 15H9"/>
                </svg>
                <span>联系我</span>
              </button>
            </div>

            {/* 重新播放：与"按住播放"位置一致，图标+文字 */}
            <button className="video-replay-btn" ref={replayRef} aria-label="重新播放">
              <svg
                className="hint-icon"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
              </svg>
              <span>重新播放</span>
            </button>

            {/* 联系弹窗 */}
            {isModalOpen && (
              <div className="vc-modal-backdrop" onClick={() => setIsModalOpen(false)}>
                <div className="vc-modal" onClick={(e) => e.stopPropagation()}>
                  <button className="vc-modal-close" onClick={() => setIsModalOpen(false)} aria-label="关闭">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 6 6 18" />
                      <path d="m6 6 12 12" />
                    </svg>
                  </button>
                  <div className="vc-modal-content">
                    <div className="vc-modal-signature">
                      <Signature
                        text="Thanks!"
                        fontSize={16}
                        color="rgba(255, 246, 229, 0.9)"
                        inView={isModalOpen}
                        once={false}
                      />
                    </div>
                    <div className="vc-modal-body">
                      <div className="vc-modal-left">
                        <div className="vc-modal-qrcode">
                          <div className="qr-code-placeholder" style={{
                            width: '120px',
                            height: '120px',
                            background: 'rgba(255, 246, 229, 0.15)',
                            borderRadius: '8px',
                          }} />
                        </div>
                      </div>
                      <div className="vc-modal-right">
                        <div className="vc-modal-contact-section">
                          <div className="vc-modal-item">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                            </svg>
                            <span className="vc-modal-value">18600277202</span>
                          </div>
                          <div className="vc-modal-item">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <rect width="20" height="16" x="2" y="4" rx="2" />
                              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                            </svg>
                            <span className="vc-modal-value">w.supersun@gmail.com</span>
                          </div>
                          <div className="vc-modal-item">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M17.5 19c0-1.7-1.1-2.9-2.5-2.9H9A2.5 2.5 0 0 0 6.5 19c0 1.7 1.1 2.9 2.5 2.9h6c1.4 0 2.5-1.2 2.5-2.9z" />
                              <path d="M9 19v-5.5c0-.8.7-1.5 1.5-1.5h3c.8 0 1.5.7 1.5 1.5V19" />
                              <path d="M12 6.5v-3" />
                              <path d="M8 6.5h8" />
                              <path d="M7 9.5h10" />
                            </svg>
                            <span className="vc-modal-value">18600277202</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
