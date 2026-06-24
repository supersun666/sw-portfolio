import { useState, useEffect } from 'react'
import ThemeToggle from './ThemeToggle'
import LetterSwapLink from './LetterSwapLink'

const easing = 'cubic-bezier(0.34, 1.56, 0.64, 1)'

function LogoSvg() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="57" height="18" viewBox="0 1 57 18" fill="none" style={{display:'block'}}>
      <path d="M0.79042965,11.678516L1.4472656,11.678516Q2.0039062,14.22793,3.2452147,15.385742Q4.4865232,16.543554,6.0896482,16.543554Q7.648242,16.543554,8.3050776,15.747559Q8.9619141,14.951563,8.9619141,14.07207Q8.9619141,13.047852,8.2716799,12.402149Q7.8152342,11.979101,6.4347653,11.3L4.9541016,10.565235Q2.7498045,9.4742184,1.8480468,8.4054689Q0.946289,7.3367195,0.946289,5.7669926Q0.946289,4.0970707,2.1430664,2.6498051Q3.3398438,1.2025394,5.8113279,1.2025394Q7.0693359,1.2025394,8.2438478,1.5810556Q9.4183588,1.9595709,9.585351,1.9595709Q9.9638672,1.9595709,10.108593,1.7424812Q10.25332,1.5253916,10.342382,1.1691408L11.021484,1.1691408L11.021484,6.1343756L10.386913,6.1343756Q9.9304686,4.4087896,8.7782221,3.1619148Q7.6259761,1.91504,5.9783201,1.91504Q4.8205075,1.91504,4.1469727,2.5440435Q3.4734373,3.1730471,3.4734373,4.0748053Q3.4734373,5.1546879,4.1080079,5.6890631Q4.7314453,6.2345705,6.8800778,7.2921877L8.5945311,8.1382818Q9.7412109,8.7060547,10.420312,9.3962898Q11.689453,10.687696,11.689453,12.535742Q11.689453,14.261328,10.325684,15.792089Q8.9619141,17.322851,5.9560547,17.322851Q5.26582,17.322851,4.5588865,17.194824Q3.851953,17.066797,3.1617186,16.79961L2.7164061,16.632618Q2.5605469,16.588085,2.4158201,16.560253Q2.2710936,16.532421,2.1708984,16.532421Q1.8146484,16.532421,1.6810546,16.738379Q1.5474609,16.944336,1.4472656,17.322851L0.79042965,17.322851L0.79042965,11.678516ZM13.470703,11.678516L14.127539,11.678516Q14.684179,14.22793,15.925488,15.385742Q17.166796,16.543554,18.76992,16.543554Q20.328514,16.543554,20.985352,15.747559Q21.642187,14.951563,21.642187,14.07207Q21.642187,13.047852,20.951954,12.402149Q20.495506,11.979101,19.115038,11.3L17.634375,10.565235Q15.430078,9.4742184,14.52832,8.4054689Q13.626562,7.3367195,13.626562,5.7669926Q13.626562,4.0970707,14.823339,2.6498051Q16.020117,1.2025394,18.4916,1.2025394Q19.749609,1.2025394,20.924122,1.5810556Q22.098633,1.9595709,22.265625,1.9595709Q22.64414,1.9595709,22.788866,1.7424812Q22.933594,1.5253916,23.022655,1.1691408L23.701757,1.1691408L23.701757,6.1343756L23.067186,6.1343756Q22.610741,4.4087896,21.458496,3.1619148Q20.30625,1.91504,18.658592,1.91504Q17.50078,1.91504,16.827246,2.5440435Q16.153709,3.1730471,16.153709,4.0748053Q16.153709,5.1546879,16.78828,5.6890631Q17.411718,6.2345705,19.56035,7.2921877L21.274803,8.1382818Q22.421484,8.7060547,23.100586,9.3962898Q24.369726,10.687696,24.369726,12.535742Q24.369726,14.261328,23.005957,15.792089Q21.642187,17.322851,18.636328,17.322851Q17.946093,17.322851,17.239159,17.194824Q16.532227,17.066797,15.841991,16.79961L15.396679,16.632618Q15.24082,16.588085,15.096093,16.560253Q14.951366,16.532421,14.851171,16.532421Q14.494922,16.532421,14.361328,16.738379Q14.227734,16.944336,14.127539,17.322851L13.470703,17.322851L13.470703,11.678516ZM26.150976,11.678516L26.807812,11.678516Q27.364452,14.22793,28.605761,15.385742Q29.847069,16.543554,31.450195,16.543554Q33.008789,16.543554,33.665623,15.747559Q34.32246,14.951563,34.32246,14.07207Q34.32246,13.047852,33.632225,12.402149Q33.175781,11.979101,31.795311,11.3L30.314648,10.565235Q28.110352,9.4742184,27.208593,8.4054689Q26.306835,7.3367195,26.306835,5.7669926Q26.306835,4.0970707,27.503613,2.6498051Q28.70039,1.2025394,31.171875,1.2025394Q32.429882,1.2025394,33.604393,1.5810556Q34.778904,1.9595709,34.945896,1.9595709Q35.324413,1.9595709,35.469139,1.7424812Q35.613865,1.5253916,35.702927,1.1691408L36.38203,1.1691408L36.38203,6.1343756L35.747459,6.1343756Q35.291016,4.4087896,34.138767,3.1619148Q32.986523,1.91504,31.338867,1.91504Q30.181053,1.91504,29.507519,2.5440435Q28.833984,3.1730471,28.833984,4.0748053Q28.833984,5.1546879,29.468554,5.6890631Q30.091991,6.2345705,32.240623,7.2921877L33.955078,8.1382818Q35.101757,8.7060547,35.780857,9.3962898Q37.049999,10.687696,37.049999,12.535742Q37.049999,14.261328,35.68623,15.792089Q34.32246,17.322851,31.316601,17.322851Q30.626366,17.322851,29.919434,17.194824Q29.2125,17.066797,28.522264,16.79961L28.076952,16.632618Q27.921093,16.588085,27.776367,16.560253Q27.631639,16.532421,27.531445,16.532421Q27.175194,16.532421,27.041601,16.738379Q26.908007,16.944336,26.807812,17.322851L26.150976,17.322851L26.150976,11.678516ZM38.831245,11.678516L39.488083,11.678516Q40.044724,14.22793,41.286034,15.385742Q42.52734,16.543554,44.130466,16.543554Q45.68906,16.543554,46.345894,15.747559Q47.002731,14.951563,47.002731,14.07207Q47.002731,13.047852,46.312496,12.402149Q45.856052,11.979101,44.475582,11.3L42.994919,10.565235Q40.790623,9.4742184,39.888863,8.4054689Q38.987106,7.3367195,38.987106,5.7669926Q38.987106,4.0970707,40.183884,2.6498051Q41.380661,1.2025394,43.852146,1.2025394Q45.110153,1.2025394,46.284664,1.5810556Q47.459175,1.9595709,47.626167,1.9595709Q48.004684,1.9595709,48.14941,1.7424812Q48.294136,1.5253916,48.383202,1.1691408L49.062302,1.1691408L49.062302,6.1343756L48.427731,6.1343756Q47.971287,4.4087896,46.819038,3.1619148Q45.666794,1.91504,44.019138,1.91504Q42.861324,1.91504,42.18779,2.5440435Q41.514256,3.1730471,41.514256,4.0748053Q41.514256,5.1546879,42.148827,5.6890631Q42.772263,6.2345705,44.920895,7.2921877L46.635349,8.1382818Q47.782028,8.7060547,48.461128,9.3962898Q49.73027,10.687696,49.73027,12.535742Q49.73027,14.261328,48.366501,15.792089Q47.002731,17.322851,43.996872,17.322851Q43.306637,17.322851,42.599705,17.194824Q41.892769,17.066797,41.202538,16.79961L40.757225,16.632618Q40.601364,16.588085,40.456638,16.560253Q40.311913,16.532421,40.211716,16.532421Q39.855465,16.532421,39.72187,16.738379Q39.58828,16.944336,39.488083,17.322851L38.831245,17.322851L38.831245,11.678516ZM52.53574,15.396875Q52.53574,14.595312,53.097946,14.033106Q53.660156,13.470899,54.461716,13.470899Q55.263279,13.470899,55.825485,14.033106Q56.387695,14.595312,56.387695,15.396875Q56.387695,16.198437,55.825485,16.760645Q55.263279,17.322851,54.461716,17.322851Q53.660156,17.322851,53.097946,16.760645Q52.53574,16.198437,52.53574,15.396875Z" fill="currentColor"/>
    </svg>
  )
}

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isVideo, setIsVideo] = useState(false)
  const [isTransparent, setIsTransparent] = useState(false)
  const [navOpen, setNavOpen] = useState(false)
  const [logoHovered, setLogoHovered] = useState(false)

  useEffect(() => {
    let isVideoPinned = false

    // 检测是否处于 hero 或 work 区域（导航透明，PC 和移动端均生效）
    function checkTransparent() {
      const workSection = document.querySelector('#work')
      const heroSection = document.querySelector('.hero')
      let inTransparentZone = false

      if (heroSection) {
        const rect = heroSection.getBoundingClientRect()
        // hero 卡片的底部还在视口内：处于首页区域
        if (rect.bottom > 0) inTransparentZone = true
      }
      if (!inTransparentZone && workSection) {
        const rect = workSection.getBoundingClientRect()
        // work section 吸顶且底部在视口内：处于作品集区域
        if (rect.top <= 1 && rect.bottom > 0) inTransparentZone = true
      }

      setIsTransparent(inTransparentZone)
    }

    function update() {
      const y = window.scrollY
      // 滚动超过 10px 即显示导航背景
      const inExpZone = y > 10 && !isVideoPinned
      setIsScrolled(inExpZone)
    }

    // 直接用 getBoundingClientRect 检测视频卡片是否吸顶，不依赖 is-pinned 类名
    function checkVideo() {
      const videoSlot = document.querySelector('.video-card-slot')
      if (!videoSlot) return
      const rect = videoSlot.getBoundingClientRect()
      // 卡片顶部 <= 64px 且底部在视口内：吸顶中
      const pinned = rect.top <= 64 && rect.bottom > 64
      if (pinned !== isVideoPinned) {
        isVideoPinned = pinned
        setIsVideo(pinned)
        if (pinned) setIsScrolled(false)
        else update()
      }
    }

    function onScrollFull() {
      update()
      checkVideo()
      checkTransparent()
    }

    window.addEventListener('scroll', onScrollFull, { passive: true })
    onScrollFull()

    return () => {
      window.removeEventListener('scroll', onScrollFull)
    }
  }, [])

  // 菜单展开时锁定底层滚动（移动端）
  useEffect(() => {
    if (navOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [navOpen])

  const handleNavLinkClick = () => setNavOpen(false)

  const handleContactClick = (e) => {
    e.preventDefault()
    setNavOpen(false)
    const videoSlot = document.querySelector('.video-card-slot')
    if (!videoSlot) return

    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches

    if (isTouchDevice) {
      // 移动端：滚动到视频区域，然后从头完整播放到结尾
      videoSlot.scrollIntoView({ behavior: 'smooth', block: 'start' })
      // 稍等滚动动画完成后再触发播放，避免滚动打断
      setTimeout(() => {
        if (window.playVideoToEnd) window.playVideoToEnd()
      }, 600)
    } else {
      // 桌面端：原有滚动逻辑
      if (window.setVideoPlaybackSpeed) window.setVideoPlaybackSpeed(0.5)
      const slotBottom = videoSlot.offsetTop + videoSlot.offsetHeight - window.innerHeight / 2
      window.scrollTo({ top: slotBottom, behavior: 'smooth' })
    }
  }

  const headerClass = [
    'site-header',
    isScrolled && !isTransparent ? 'is-scrolled' : '',
    isVideo ? 'is-video' : '',
    isTransparent ? 'is-transparent' : '',
  ].filter(Boolean).join(' ')

  return (
    <header className={headerClass}>
      <a
        className="brand"
        href="#top"
        aria-label="返回顶部"
        onMouseEnter={() => setLogoHovered(true)}
        onMouseLeave={() => setLogoHovered(false)}
        style={{ overflow: 'hidden', display: 'inline-flex', position: 'relative', alignSelf: 'center' }}
      >
        {/* 主层：默认可见，hover 时向上飞出 */}
        <span style={{
          display: 'block',
          transform: logoHovered ? 'translateY(-100%)' : 'translateY(0%)',
          transition: `transform 0.6s ${easing}`,
        }}>
          <LogoSvg />
        </span>
        {/* 副层：默认在下方，hover 时从下滑入 */}
        <span style={{
          position: 'absolute',
          top: 0,
          left: 0,
          display: 'block',
          transform: logoHovered ? 'translateY(0%)' : 'translateY(100%)',
          transition: `transform 0.6s ${easing}`,
        }}>
          <LogoSvg />
        </span>
      </a>

      <div className="header-actions">
        <ThemeToggle />
        <button
          className="nav-toggle"
          aria-label={navOpen ? '关闭菜单' : '打开菜单'}
          aria-expanded={navOpen}
          aria-controls="nav-menu"
          onClick={() => setNavOpen((v) => !v)}
        >
          <span /><span /><span />
        </button>
      </div>

      <nav
        className={`nav-links${navOpen ? ' is-open' : ''}`}
        id="nav-menu"
        aria-label="主要导航"
      >
        <ThemeToggle />
        <LetterSwapLink href="#work" onClick={handleNavLinkClick}>过往项目</LetterSwapLink>
        <LetterSwapLink href="#experience" onClick={handleNavLinkClick}>个人履历</LetterSwapLink>
        <LetterSwapLink href="#video-contact" onClick={handleContactClick}>联系方式</LetterSwapLink>
      </nav>
    </header>
  )
}
