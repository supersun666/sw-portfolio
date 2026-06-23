import { useEffect, useRef } from 'react'

const FACES = [
  { rx: 0,   ry: 0,    label: 'Brand · Visual Systems' },
  { rx: 0,   ry: -90,  label: 'Interface · UX Structure' },
  { rx: 0,   ry: -180, label: 'Motion · Time & Rhythm' },
  { rx: 0,   ry: -270, label: 'System · Design Language' },
  { rx: 90,  ry: 0,    label: 'Identity · First Impression' },
  { rx: -90, ry: 0,    label: 'Research · Proportion & Force' },
]

export default function Cube() {
  const cubeRef = useRef(null)
  const sceneRef = useRef(null)
  const stageRef = useRef(null)

  useEffect(() => {
    const cube = cubeRef.current
    const scene = sceneRef.current
    const stage = stageRef.current
    if (!cube || !scene || !stage) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    let currentFace = 0
    let angleX = -18, angleY = -18
    let targetX = -18, targetY = -18
    let autoTimer = null
    let paused = false
    let dragging = false
    let dragStartX = 0, dragStartY = 0
    let dragBaseX = 0, dragBaseY = 0
    let dragMoved = false
    let rafId = null

    function goToFace(index) {
      const face = FACES[index]
      const diffY = ((face.ry - (angleY + 18)) % 360 + 540) % 360 - 180
      const diffX = ((face.rx - (angleX + 18)) % 360 + 540) % 360 - 180
      targetY = angleY + diffY
      targetX = angleX + diffX
    }

    function nextFace() {
      currentFace = (currentFace + 1) % FACES.length
      goToFace(currentFace)
    }

    function scheduleNext() {
      clearTimeout(autoTimer)
      autoTimer = setTimeout(() => {
        if (!paused) { nextFace(); scheduleNext() }
      }, 2800)
    }

    function tick() {
      const ease = dragging ? 1 : 0.072
      angleX += (targetX - angleX) * ease
      angleY += (targetY - angleY) * ease
      cube.style.transform = `rotateX(${angleX}deg) rotateY(${angleY}deg)`
      rafId = requestAnimationFrame(tick)
    }

    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches

    if (!isTouchDevice) {
      scene.style.cursor = 'grab'
    }

    const onPointerDown = (e) => {
      dragging = true
      dragMoved = false
      dragStartX = e.clientX
      dragStartY = e.clientY
      dragBaseX = angleX
      dragBaseY = angleY
      scene.style.cursor = 'grabbing'
      scene.setPointerCapture(e.pointerId)
      paused = true
      clearTimeout(autoTimer)
    }

    const onPointerMove = (e) => {
      if (!dragging) return
      const dx = e.clientX - dragStartX
      const dy = e.clientY - dragStartY
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) dragMoved = true
      targetY = dragBaseY + dx * 0.5
      targetX = Math.max(-85, Math.min(85, dragBaseX - dy * 0.5))
      angleX = targetX
      angleY = targetY
    }

    const onDragEnd = () => {
      if (!dragging) return
      dragging = false
      if (!isTouchDevice) scene.style.cursor = 'grab'
      autoTimer = setTimeout(() => {
        paused = false
        nextFace()
        scheduleNext()
      }, 2000)
    }

    const onMouseEnter = () => { if (!dragging) { paused = true; clearTimeout(autoTimer) } }
    const onMouseLeave = () => { if (!dragging) { paused = false; scheduleNext() } }

    if (!isTouchDevice) {
      scene.addEventListener('pointerdown', onPointerDown)
      scene.addEventListener('pointermove', onPointerMove)
      scene.addEventListener('pointerup', onDragEnd)
      scene.addEventListener('pointercancel', onDragEnd)
      stage.addEventListener('mouseenter', onMouseEnter)
      stage.addEventListener('mouseleave', onMouseLeave)
    }

    function startTick() {
      // 移动端强制启动，忽略 reduceMotion（微信/部分安卓浏览器会误报 reduce）
      if (!isTouchDevice && reduceMotion.matches) return
      cancelAnimationFrame(rafId)
      rafId = null
      tick()
    }

    // 用 IntersectionObserver 确保立方体进入视口后才启动，离开视口暂停节省性能
    let tickStarted = false
    let observer = null
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            if (!tickStarted) {
              tickStarted = true
              startTick()
              scheduleNext()
            } else {
              // 重新进入视口：重启 tick（rAF 在后台会被暂停）
              startTick()
              if (!paused) scheduleNext()
            }
          } else {
            // 离开视口：暂停 rAF
            cancelAnimationFrame(rafId)
            rafId = null
            clearTimeout(autoTimer)
          }
        })
      }, { threshold: 0.1 })
      observer.observe(stage)
    } else {
      // 不支持 IntersectionObserver 的旧环境直接启动
      startTick()
      scheduleNext()
    }

    // 切回前台时重启 tick
    function onVisibilityChange() {
      if (document.visibilityState === 'visible') {
        startTick()
        if (!paused) scheduleNext()
      } else {
        cancelAnimationFrame(rafId)
        rafId = null
      }
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    return () => {
      cancelAnimationFrame(rafId)
      clearTimeout(autoTimer)
      if (observer) observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
      if (!isTouchDevice) {
        scene.removeEventListener('pointerdown', onPointerDown)
        scene.removeEventListener('pointermove', onPointerMove)
        scene.removeEventListener('pointerup', onDragEnd)
        scene.removeEventListener('pointercancel', onDragEnd)
        stage.removeEventListener('mouseenter', onMouseEnter)
        stage.removeEventListener('mouseleave', onMouseLeave)
      }
    }
  }, [])

  return (
    <div className="cube-stage reveal" ref={stageRef} aria-label="设计关键词立方体">
      <div className="cube-scene" ref={sceneRef}>
        <div className="cube" ref={cubeRef}>
          <div className="cube-face cube-face--front cube-face--photo">
            <img src="/assets/mona-crew.png" alt="Mona Crew" className="cube-photo" draggable="false" />
          </div>
          <div className="cube-face cube-face--back cube-face--photo">
            <img src="/assets/creation-of-adam.png" alt="Creation of Adam" className="cube-photo" draggable="false" />
          </div>
          <div className="cube-face cube-face--right cube-face--photo">
            <img src="/assets/vangogh-portrait.png" alt="Van Gogh Portrait" className="cube-photo" draggable="false" />
          </div>
          <div className="cube-face cube-face--left cube-face--photo">
            <img src="/assets/napoleon-rocking.png" alt="Napoleon Rocking Horse" className="cube-photo" draggable="false" />
          </div>
          <div className="cube-face cube-face--top cube-face--photo">
            <img src="/assets/classical-coding.png" alt="Classical Coding" className="cube-photo" draggable="false" />
          </div>
          <div className="cube-face cube-face--bottom cube-face--photo">
            <img src="/assets/pc-coding.png" alt="PC Coding" className="cube-photo" draggable="false" />
          </div>
        </div>
      </div>
    </div>
  )
}
