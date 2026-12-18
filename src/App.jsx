import { useState, useEffect, useRef } from 'react'
import './App.css'

const features = [
  {
    icon: '📄',
    color: 'green',
    status: 'Updated',
    title: 'Previous Year Papers',
    description: 'Access PYQs from various universities to ace your exams.',
    tags: ['#PYQs', '#Exam Prep'],
    link: 'Explore Papers →',
    wide: false
  },
  {
    icon: '📖',
    color: 'blue',
    status: 'Available',
    title: 'Semester Notes',
    description: 'Comprehensive notes organized by semester and subject for all BCA courses.',
    tags: ['#Notes', '#Syllabus'],
    link: 'Start Reading →',
    wide: true
  },
  {
    icon: '👥',
    color: 'purple',
    status: 'Active',
    title: 'Study Resources',
    description: 'Curated tutorials, coding platforms, and learning materials.',
    tags: ['#Tutorials', '#References'],
    link: 'Explore Resources →',
    wide: false
  },
  {
    icon: '⬆️',
    color: 'orange',
    status: 'Open',
    title: 'Contribute',
    description: 'Share your notes with fellow students and help the community grow.',
    tags: ['#Community', '#Sharing'],
    link: 'Contribute Now →',
    wide: false
  }
]

function StarBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationId

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const stars = Array.from({ length: 110 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.4 + 0.3,
      alpha: Math.random() * 0.8 + 0.1,
      speed: (Math.random() * 0.012 + 0.003) * (Math.random() > 0.5 ? 1 : -1)
    }))

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (const s of stars) {
        s.alpha += s.speed
        if (s.alpha >= 0.95 || s.alpha <= 0.08) s.speed *= -1
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`
        ctx.fill()
      }
      animationId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return <canvas ref={canvasRef} className="star-canvas" />
}

function InteractiveBubbles({ reloadKey }) {
  const bubbleRefs = useRef([])
  const baseAngles = [22, -28, 25, -16]

  useEffect(() => {
    const offsets = baseAngles.map(() => ({ x: 0, y: 0, tx: 0, ty: 0 }))
    let rafId

    const onMove = (e) => {
      bubbleRefs.current.forEach((el, idx) => {
        if (!el) return
        const rect = el.getBoundingClientRect()
        const cx = rect.left + rect.width / 2
        const cy = rect.top + rect.height / 2
        const dx = cx - e.clientX
        const dy = cy - e.clientY
        const dist = Math.hypot(dx, dy)
        const radius = 220

        if (dist < radius && dist > 1) {
          const force = ((radius - dist) / radius) * 36
          offsets[idx].tx = (dx / dist) * force
          offsets[idx].ty = (dy / dist) * force
        } else {
          offsets[idx].tx = 0
          offsets[idx].ty = 0
        }
      })
    }

    const animate = () => {
      bubbleRefs.current.forEach((el, idx) => {
        if (!el) return
        offsets[idx].x += (offsets[idx].tx - offsets[idx].x) * 0.085
        offsets[idx].y += (offsets[idx].ty - offsets[idx].y) * 0.085
        el.style.setProperty('--hover-x', `${offsets[idx].x.toFixed(1)}px`)
        el.style.setProperty('--hover-y', `${offsets[idx].y.toFixed(1)}px`)
      })
      rafId = requestAnimationFrame(animate)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    rafId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div key={`bubbles-${reloadKey}`} className="ambient-capsules" aria-hidden="true">
      {[1, 2, 3, 4].map((num, i) => (
        <span
          key={num}
          ref={(node) => {
            bubbleRefs.current[i] = node
          }}
          className={`capsule c${num} drop-from-top`}
        />
      ))}
    </div>
  )
}

function SiteFooter({ navigateTo, openProtectedContent }) {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <a
            href="#home"
            className="footer-logo"
            onClick={(e) => {
              e.preventDefault()
              navigateTo('home')
            }}
          >
            <span className="rocket">🚀</span>
            <span className="brand-gradient">BCA Mentor</span>
          </a>
          <p>
            Empowering BCA students with comprehensive resources, notes, and tools for
            academic excellence.
          </p>
          <small>© 2026 BCA Mentor. All rights reserved.</small>
        </div>

        <div className="footer-col">
          <h3>Features</h3>
          <a
            href="#features"
            onClick={(e) => {
              e.preventDefault()
              openProtectedContent('📖 Semester Notes opened!')
            }}
          >
            Semester Notes
          </a>
          <a
            href="#features"
            onClick={(e) => {
              e.preventDefault()
              openProtectedContent('📄 Previous Year Papers opened!')
            }}
          >
            Previous Year Papers
          </a>
          <a
            href="#features"
            onClick={(e) => {
              e.preventDefault()
              openProtectedContent('👥 Study Resources opened!')
            }}
          >
            Study Resources
          </a>
        </div>

        <div className="footer-col">
          <h3>Company</h3>
          <a href="#about" onClick={(e) => { e.preventDefault(); navigateTo('about') }}>
            About Us
          </a>
          <a href="#contact" onClick={(e) => { e.preventDefault(); navigateTo('contact') }}>
            Privacy Policy
          </a>
          <a href="#contact" onClick={(e) => { e.preventDefault(); navigateTo('contact') }}>
            Contributions
          </a>
        </div>

        <div className="footer-col">
          <h3>Resources</h3>
          <a
            href="#features"
            onClick={(e) => {
              e.preventDefault()
              openProtectedContent('📚 Syllabus opened!')
            }}
          >
            Syllabus
          </a>
          <a href="#contact" onClick={(e) => { e.preventDefault(); navigateTo('contact') }}>
            Community
          </a>
          <a href="#contact" onClick={(e) => { e.preventDefault(); navigateTo('contact') }}>
            Help Center
          </a>
        </div>

        <div className="footer-col">
          <h3>Connect</h3>
          <a
            href="#facebook"
            onClick={(e) => {
              e.preventDefault()
              openProtectedContent('Facebook link opened')
            }}
          >
            f Facebook
          </a>
          <a
            href="#instagram"
            onClick={(e) => {
              e.preventDefault()
              openProtectedContent('Instagram link opened')
            }}
          >
            ◎ Instagram
          </a>
          <a
            href="#youtube"
            onClick={(e) => {
              e.preventDefault()
              openProtectedContent('YouTube link opened')
            }}
          >
            ▶ Youtube
          </a>
          <a
            href="#linkedin"
            onClick={(e) => {
              e.preventDefault()
              openProtectedContent('LinkedIn link opened')
            }}
          >
            in LinkedIn
          </a>
        </div>
      </div>
    </footer>
  )
}

function getBottomRightPos() {
  if (typeof window === 'undefined') return { x: 24, y: 24 }
  return {
    x: Math.max(16, window.innerWidth - 82),
    y: Math.max(16, window.innerHeight - 82)
  }
}

function App() {
  const [activeTab, setActiveTab] = useState('home')
  const [reloadKey, setReloadKey] = useState(0)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [isPasswordFocused, setIsPasswordFocused] = useState(false)
  const [isHoveringLogin, setIsHoveringLogin] = useState(false)
  const [isLoggingIn, setIsLoggingIn] = useState(false)
  const [leanDir, setLeanDir] = useState('neutral')
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 })
  const [toast, setToast] = useState('')

  // About media showcase & profile state
  const [mediaMode, setMediaMode] = useState('effect')
  const customImageSrc = '/SUJITKUMAR.jpg'
  const customVideoSrc = ''
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false)

  // Starts at exact bottom-right corner and remains draggable anywhere
  const [widgetPos, setWidgetPos] = useState(getBottomRightPos)
  const [isDragging, setIsDragging] = useState(false)

  // Starting mein keval logo dikhe; touch/click ke baad smooth show ho
  const [showTeaserCard, setShowTeaserCard] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)
  const [chatInput, setChatInput] = useState('')
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'mentor',
      text: 'Radhe Radhe! 🙏 Mai hu Mentor Bhaiya! Pehle login kar le bhai, phir maze se baat karenge! 😊',
      showLoginCta: true
    }
  ])

  const dragStateRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0
  })

  const showToast = (message) => {
    setToast(message)
    window.clearTimeout(window.__bcaToastTimer)
    window.__bcaToastTimer = window.setTimeout(() => setToast(''), 3000)
  }

  const navigateTo = (tab) => {
    setActiveTab(tab)
    setReloadKey((k) => k + 1)
    setShowTeaserCard(false)
    setChatOpen(false)
    setIsHoveringLogin(false)
    setLeanDir('neutral')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openProtectedContent = (successMessage) => {
    if (!isLoggedIn) {
      navigateTo('login')
      showToast('🔒 Pehle Login karein, phir Notes / PYQs access honge!')
      return
    }
    showToast(successMessage)
  }

  useEffect(() => {
    const onResize = () => {
      setWidgetPos((prev) => ({
        x: Math.min(prev.x, Math.max(16, window.innerWidth - 76)),
        y: Math.min(prev.y, Math.max(16, window.innerHeight - 76))
      }))
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (activeTab !== 'login') return
      const ratioX = e.clientX / window.innerWidth - 0.5
      const ratioY = e.clientY / window.innerHeight - 0.5
      setEyeOffset({ x: ratioX * 9, y: ratioY * 6.5 })

      if (ratioX > 0.05) {
        setLeanDir('right')
      } else if (ratioX < -0.05) {
        setLeanDir('left')
      } else {
        setLeanDir('neutral')
      }
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [activeTab])

  const handleDragStart = (e) => {
    setIsDragging(true)
    dragStateRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      originX: widgetPos.x,
      originY: widgetPos.y
    }
  }

  useEffect(() => {
    const onPointerMove = (e) => {
      if (!dragStateRef.current.active) return
      const dx = e.clientX - dragStateRef.current.startX
      const dy = e.clientY - dragStateRef.current.startY
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
        dragStateRef.current.moved = true
      }

      const maxX = Math.max(12, window.innerWidth - 74)
      const maxY = Math.max(12, window.innerHeight - 74)
      const nextX = Math.min(Math.max(12, dragStateRef.current.originX + dx), maxX)
      const nextY = Math.min(Math.max(12, dragStateRef.current.originY + dy), maxY)

      setWidgetPos({ x: nextX, y: nextY })
    }

    const onPointerUp = () => {
      if (!dragStateRef.current.active) return
      dragStateRef.current.active = false
      setIsDragging(false)
    }

    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
    }
  }, [])

  const handleLogoTouchOrClick = () => {
    if (chatOpen) {
      setChatOpen(false)
      setShowTeaserCard(false)
      return
    }
    if (!showTeaserCard) {
      setShowTeaserCard(true)
    } else {
      setShowTeaserCard(false)
      setChatOpen(true)
    }
  }

  const handleOpenChat = () => {
    setShowTeaserCard(false)
    setChatOpen(true)
  }

  const handleSendChat = (e) => {
    e.preventDefault()
    const trimmed = chatInput.trim()
    if (!trimmed) return

    const userMsg = { id: Date.now(), sender: 'user', text: trimmed, showLoginCta: false }
    const replyMsg = {
      id: Date.now() + 1,
      sender: 'mentor',
      text: isLoggedIn
        ? 'Bilkul bhai! Batao kaunse semester ke Notes ya PYQs chahiye? 😊'
        : 'Pehle login kar le bhai, phir maze se baat karenge! 😊',
      showLoginCta: !isLoggedIn
    }

    setMessages((prev) => [...prev, userMsg, replyMsg])
    setChatInput('')
  }

  const handleContactSubmit = (e) => {
    e.preventDefault()
    showToast('✅ Feedback submitted to BCA Mentor!')
    e.target.reset()
  }

  const handleLoginSubmit = (e) => {
    e.preventDefault()
    setIsLoggingIn(true)
    setLeanDir('right')
    window.setTimeout(() => {
      setIsLoggedIn(true)
      setIsLoggingIn(false)
      showToast('🚀 Welcome back! Ab aap saare Notes & PYQs access kar sakte hain.')
      navigateTo('home')
    }, 680)
  }

  const popupVisible = chatOpen || showTeaserCard
  const effectiveLean =
    isLoggingIn || isHoveringLogin || isPasswordFocused ? 'right' : leanDir

  const getClampedPopupStyle = () => {
    if (typeof window === 'undefined') return {}
    const popupW = chatOpen ? 310 : 256
    const popupH = chatOpen ? 410 : 175
    const pad = 16

    const left = Math.min(
      Math.max(pad, widgetPos.x + 58 - popupW),
      Math.max(pad, window.innerWidth - popupW - pad)
    )

    const aboveTop = widgetPos.y - popupH - 12
    const belowTop = widgetPos.y + 70
    const top =
      aboveTop >= pad
        ? aboveTop
        : Math.min(Math.max(pad, belowTop), Math.max(pad, window.innerHeight - popupH - pad))

    return {
      position: 'fixed',
      left: `${left}px`,
      top: `${top}px`,
      zIndex: 65
    }
  }

  return (
    <div className="app">
      <StarBackground />
      <InteractiveBubbles reloadKey={reloadKey} />

      {/* Floating Glassmorphic Pill Navbar */}
      <header className="navbar-wrapper">
        <nav className="pill-navbar" aria-label="Primary Navigation">
          <button
            type="button"
            className={`nav-item ${activeTab === 'home' ? 'active' : ''}`}
            onClick={() => navigateTo('home')}
          >
            ⌂ Home
          </button>
          <button
            type="button"
            className={`nav-item ${activeTab === 'about' ? 'active' : ''}`}
            onClick={() => navigateTo('about')}
          >
            👥 About
          </button>
          <button
            type="button"
            className={`nav-item ${activeTab === 'contact' ? 'active' : ''}`}
            onClick={() => navigateTo('contact')}
          >
            💬 Contact
          </button>
          <button
            type="button"
            className={`nav-item ${activeTab === 'login' ? 'active' : ''}`}
            onMouseEnter={() => {
              if (activeTab === 'login') setIsHoveringLogin(true)
            }}
            onMouseLeave={() => setIsHoveringLogin(false)}
            onClick={() => navigateTo('login')}
          >
            👤 {isLoggedIn ? 'Logged In' : 'Login'}
          </button>
        </nav>
      </header>

      {/* HOME SECTION */}
      {activeTab === 'home' && (
        <div key={`home-${reloadKey}`} className="reload-anim-wrap">
          <main className="home-main">
            <section className="hero-banner">
              <div className="hero-badge">
                <span className="badge-dot">◉</span>
                <span>BCA Mentor</span>
              </div>

              <h1 className="hero-title">
                Your Ultimate
                <br />
                <span className="grad-blue-purple">BCA Study</span>
                <br />
                <span className="grad-pink-coral">Companion</span>
              </h1>

              <p className="hero-subtitle">
                Access comprehensive notes, previous year papers, and
                <br className="desktop-br" />
                curated study resources for all BCA semesters.
              </p>

              <div className="hero-cta-row">
                <button
                  type="button"
                  className="btn-browse-notes"
                  onClick={() => openProtectedContent('📖 Browsing BCA Semester Notes...')}
                >
                  Browse Notes
                </button>
                <button
                  type="button"
                  className="btn-practice-pyq"
                  onClick={() => openProtectedContent('📄 Opening Previous Year Questions (PYQs)...')}
                >
                  Practice PYQ
                </button>
              </div>
            </section>

            <section className="features" id="features">
              <div className="feature-grid">
                {features.map((item) => (
                  <a
                    key={item.title}
                    href="#features"
                    onClick={(e) => {
                      e.preventDefault()
                      if (item.title === 'Contribute') {
                        navigateTo('contact')
                      } else {
                        openProtectedContent(`${item.title} — Opened!`)
                      }
                    }}
                    className={`feature-card ${item.wide ? 'wide' : ''}`}
                  >
                    <div className="card-top">
                      <div className={`feature-icon ${item.color}`}>{item.icon}</div>
                      <span className="status">{item.status}</span>
                    </div>

                    <div className="card-content">
                      <h2>{item.title}</h2>
                      <p>{item.description}</p>
                    </div>

                    <div className="card-bottom">
                      <div className="tags">
                        {item.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                      {item.wide && <strong className="card-action">{item.link}</strong>}
                    </div>
                  </a>
                ))}
              </div>
            </section>

            <section className="cta">
              <div className="cta-box">
                <h2>Ready to Boost Your BCA Journey?</h2>
                <p>
                  Join thousands of BCA students who are already using BCA Mentor to excel in
                  their studies and secure their future.
                </p>
                <button
                  type="button"
                  className="cta-btn"
                  onClick={() => navigateTo('contact')}
                >
                  Contribute Now
                </button>
              </div>
            </section>
          </main>

          <SiteFooter navigateTo={navigateTo} openProtectedContent={openProtectedContent} />
        </div>
      )}

      {/* ABOUT SECTION */}
      {activeTab === 'about' && (
        <div key={`about-${reloadKey}`} className="reload-anim-wrap">
          <main className="page-container">
            <div className="page-header">
              <h1>❤️ About Us — BCA Mentor</h1>
              <p>Built by a student, for the students 🎓💡</p>
            </div>

            <div className="about-stack">
              <section className="panel-card">
                <h2>👥 🙏 Who Are We?</h2>
                <p>
                  We're not some big company or faceless platform.{' '}
                  <a href="#about" className="link-accent" onClick={(e) => e.preventDefault()}>
                    BCA Mentor
                  </a>{' '}
                  is a personal student initiative — built by a student, for the students.
                </p>
                <p>
                  I've walked the same road — struggling to find clear notes, reliable PYQs,
                  practical project help, and meaningful academic guidance. That's why I created
                  BCA Mentor — to be the support system I wish I had.
                </p>
              </section>

              <section className="panel-card media-showcase-card">
                <div className="media-card-top">
                  <h2>🎬 Creator Showcase — Image &amp; Video Effect</h2>
                  <div className="media-switch-pills">
                    <button
                      type="button"
                      className={`media-pill ${mediaMode === 'effect' ? 'active' : ''}`}
                      onClick={() => setMediaMode('effect')}
                    >
                      ✨ Motion Effect
                    </button>
                    <button
                      type="button"
                      className={`media-pill ${mediaMode === 'image' ? 'active' : ''}`}
                      onClick={() => setMediaMode('image')}
                    >
                      🖼️ Image
                    </button>
                    <button
                      type="button"
                      className={`media-pill ${mediaMode === 'video' ? 'active' : ''}`}
                      onClick={() => setMediaMode('video')}
                    >
                      🎥 Video
                    </button>
                  </div>
                </div>

                <div className="showcase-stage">
                  {mediaMode === 'effect' && (
                    <div className="video-reel-effect">
                      <div className="reel-scanline" />
                      <div className="reel-badge">LIVE REEL EFFECT • BCA MENTOR</div>
                      <div className="reel-center-avatar">🎓</div>
                      <h3>Building Helpful Tech for BCA Students</h3>
                      <p>
                        Hover karke glow aur motion preview dekho — yahan aap apni image ya video
                        aasaani se laga sakte hain.
                      </p>
                    </div>
                  )}

                  {mediaMode === 'image' && (
                    <div className="showcase-media-box">
                      {customImageSrc ? (
                        <img src={customImageSrc} alt="Sujit Singh" className="showcase-img" />
                      ) : (
                        <div className="placeholder-media-slot">
                          <span>🖼️</span>
                          <p>
                            Apni image ko <code>public/SUJITKUMAR.jpg</code> mein rakhein aur{' '}
                            <code>customImageSrc</code> mein path daal dein.
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {mediaMode === 'video' && (
                    <div className="showcase-media-box">
                      {customVideoSrc ? (
                        <video
                          src={customVideoSrc}
                          className="showcase-video"
                          controls
                          autoPlay
                          muted
                          loop
                        />
                      ) : (
                        <div className="placeholder-media-slot">
                          <span>🎥</span>
                          <p>
                            Apni video ko <code>public/my-intro.mp4</code> mein rakhein aur{' '}
                            <code>customVideoSrc</code> mein path daal dein.
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </section>

              <section className="panel-card">
                <h2>🌐 🌱 Our Vision</h2>
                <blockquote className="vision-box">
                  "Empowering every BCA student across India with the right academic tools,
                  resources, and real-world tech exposure — without the overwhelm."
                </blockquote>
                <p>
                  We envision a world where students from tier-2 or tier-3 colleges don't feel left
                  behind. Everyone deserves quality content, support, and smart solutions — whether
                  it's for notes, projects, or career planning.
                </p>
              </section>

              <section className="panel-card">
                <h2>☆ 🎯 Our Mission</h2>
                <div className="mission-grid">
                  <div><span className="dot purple" />Clean, syllabus-aligned notes semester-wise</div>
                  <div><span className="dot orange" />Tech tools and guidance introduction</div>
                  <div><span className="dot blue" />Curated previous year question papers (PYQs)</div>
                  <div><span className="dot pink" />Community of BCA students helping each other</div>
                  <div><span className="dot green" />Affordable, complete project packages</div>
                </div>
              </section>

              <section className="panel-card">
                <h2>🎭 Our Intention (niyat &gt; hype)</h2>
                <p className="sub-label">We're not here to sell dreams. We're here to:</p>
                <div className="intention-grid">
                  <div className="intent-item blue">☑️ Make your college life easier</div>
                  <div className="intent-item green">☑️ Reduce stress around exams &amp; projects</div>
                  <div className="intent-item purple">☑️ Help you learn the tech that matters</div>
                  <div className="intent-item amber">☑️ Keep it simple, direct, and student-first</div>
                </div>
                <p className="center-note">
                  No fluff. No jargon. Just helpful content, pure intention, and clarity.
                </p>
              </section>

              <section className="panel-card center-card">
                <h2>🌸 Closing Words</h2>
                <p className="bold-line">BCA Mentor is not just a tool — it's a movement.</p>
                <p>A path for self-reliance. A stand against confusion. A soft light for those stuck in academic chaos.</p>
                <p>We're just starting. But together — we'll make BCA easier, smarter, and stronger than ever before.</p>
                <div className="closing-banner">
                  "Study smart, build real projects, and grow together with the BCA community."
                </div>
                <div className="closing-tag">🚀 BCA Mentor</div>
                <small className="muted-caption">— Team BCA Mentor</small>
              </section>
            </div>
          </main>

          <SiteFooter navigateTo={navigateTo} openProtectedContent={openProtectedContent} />
        </div>
      )}

      {/* CONTACT SECTION */}
      {activeTab === 'contact' && (
        <div key={`contact-${reloadKey}`} className="reload-anim-wrap">
          <main className="page-container">
            <div className="page-header">
              <h1>Get in Touch &amp; Help Us Improve</h1>
              <p>
                Have a suggestion, found a bug, or just want to share your experience? We're all
                ears! Your feedback directly shapes BCA Mentor.
              </p>
            </div>

            <form className="panel-card contact-form-card" onSubmit={handleContactSubmit}>
              <h2>💬 Contact Form</h2>
              <p className="sub-label">
                Fill out the form below. All entries are saved directly to our feedback sheet.
              </p>

              <div className="form-grid-2">
                <div className="field">
                  <label htmlFor="contact-name">Name</label>
                  <input id="contact-name" type="text" placeholder="Your Name" required />
                </div>
                <div className="field">
                  <label htmlFor="contact-email">Email (Optional)</label>
                  <input id="contact-email" type="email" placeholder="your@email.com" />
                </div>
              </div>

              <div className="field">
                <label htmlFor="contact-topic">What's this about?</label>
                <select id="contact-topic" defaultValue="" required>
                  <option value="" disabled>Select a topic</option>
                  <option value="notes">Semester Notes &amp; PYQs</option>
                  <option value="bug">Bug Report / Issue</option>
                  <option value="contribution">Contribute Notes</option>
                  <option value="feedback">General Feedback</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="contact-exp">How was your experience so far?</label>
                <input
                  id="contact-exp"
                  type="text"
                  placeholder="e.g., Smooth, Confusing, Helpful..."
                />
              </div>

              <div className="field">
                <label htmlFor="contact-msg">Message / Details</label>
                <textarea
                  id="contact-msg"
                  rows="4"
                  placeholder="Tell us more about your issue, suggestion, or query..."
                  required
                />
              </div>

              <button type="submit" className="send-btn">
                ➤ Send Message
              </button>
            </form>
          </main>

          <SiteFooter navigateTo={navigateTo} openProtectedContent={openProtectedContent} />
        </div>
      )}

      {/* LOGIN SECTION */}
      {activeTab === 'login' && (
        <div
          key={`login-${reloadKey}`}
          className="reload-anim-wrap"
          onMouseEnter={() => setIsHoveringLogin(true)}
          onMouseLeave={() => {
            setIsHoveringLogin(false)
            setLeanDir('neutral')
          }}
        >
          <main className="login-split">
            <div className="login-left">
              <div className="login-top-brand">✨ BCA Mentor</div>

              <svg
                viewBox="0 0 460 370"
                className={`login-characters lean-${effectiveLean} ${isLoggingIn ? 'logging-in' : ''}`}
                aria-hidden="true"
              >
                {/* Apna existing login SVG content yahan rakhein */}
              </svg>
            </div>

            <div className="login-right">
              <form className="login-box" onSubmit={handleLoginSubmit}>
                <h1>Welcome Back!</h1>
                <p className="login-subtitle">
                  Sign in to access your BCA notes, PYQs, and study resources
                </p>

                <div className="field">
                  <label htmlFor="login-email">Email</label>
                  <input
                    id="login-email"
                    type="email"
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <div className="field">
                  <label htmlFor="login-password">Password</label>
                  <div className="password-field">
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      onFocus={() => setIsPasswordFocused(true)}
                      onBlur={() => setIsPasswordFocused(false)}
                      required
                    />
                    <button
                      type="button"
                      className="toggle-eye"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? '🙈' : '👁️'}
                    </button>
                  </div>
                </div>

                <label className="remember-row">
                  <input type="checkbox" />
                  <span>Remember me</span>
                </label>

                <button type="submit" className="login-submit" disabled={isLoggingIn}>
                  {isLoggingIn ? 'Signing in...' : 'Sign In'}
                </button>

                <div className="or-divider">OR CONTINUE WITH</div>

                <button
                  type="button"
                  className="google-signin"
                  onClick={() => showToast('Google Sign-In coming soon!')}
                >
                  <svg
                    className="google-logo-svg"
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    aria-hidden="true"
                  >
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.54-1.14 2.85-2.4 3.72v3.05h3.88c2.27-2.09 3.665-5.17 3.665-8.26z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
                    />
                  </svg>
                  <span>Continue with Google</span>
                </button>

                <p className="signup-row">
                  Don't have an account?{' '}
                  <a
                    href="#signup"
                    onClick={(e) => {
                      e.preventDefault()
                      showToast('Sign Up coming soon!')
                    }}
                  >
                    Sign Up
                  </a>
                </p>
              </form>
            </div>
          </main>

          <SiteFooter navigateTo={navigateTo} openProtectedContent={openProtectedContent} />
        </div>
      )}

      {/* Popup Clamped Cleanly Inside Viewport */}
      {popupVisible && !chatOpen && showTeaserCard && (
        <div className="teaser-card popup-reveal" style={getClampedPopupStyle()}>
          <button
            type="button"
            className="widget-close-btn"
            onClick={() => setShowTeaserCard(false)}
            aria-label="Dismiss greeting"
          >
            ×
          </button>
          <div className="teaser-header">
            <div
              className="avatar-circle"
              role="button"
              tabIndex={0}
              onClick={() => setIsProfileModalOpen(true)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') setIsProfileModalOpen(true)
              }}
              aria-label="Open Sujit Singh profile"
            >
              <img
                src={customImageSrc}
                alt="Sujit Singh"
                className="header-avatar-img"
              />
            </div>
            <strong>Radhe Radhe! 🙏</strong>
          </div>
          <p className="teaser-text">
            Mai hu Mentor Bhaiya! Kya help chahiye?
            <br />
            PYQ, Notes ya kuch aur? 😊
          </p>
          <button
            type="button"
            className="chat-karo-btn"
            onClick={handleOpenChat}
          >
            Chat karo →
          </button>
        </div>
      )}

      {popupVisible && chatOpen && (
        <div
          className="chat-drawer popup-reveal"
          style={getClampedPopupStyle()}
          role="dialog"
          aria-label="Chat with Mentor Bhaiya"
        >
          <div className="chat-drawer-header">
            <div className="chat-user-info">
              <div
                className="avatar-circle with-dot"
                role="button"
                tabIndex={0}
                onClick={() => setIsProfileModalOpen(true)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setIsProfileModalOpen(true)
                }}
                aria-label="Open Sujit Singh profile"
              >
                <img
                  src={customImageSrc}
                  alt="Sujit Singh"
                  className="header-avatar-img"
                />
                <span className="status-dot" />
              </div>
              <div>
                <div className="chat-name">Mentor Bhaiya 🙏</div>
                <div className="chat-status">● Online • Always here for you</div>
              </div>
            </div>
            <button
              type="button"
              className="widget-close-btn"
              onClick={() => setChatOpen(false)}
              aria-label="Close chat"
            >
              ×
            </button>
          </div>

          <div className="chat-drawer-body">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`chat-bubble ${m.sender === 'user' ? 'user-bubble' : 'mentor-bubble'}`}
              >
                <p>{m.text}</p>
                {m.showLoginCta && (
                  <button
                    type="button"
                    className="login-karo-btn"
                    onClick={() => {
                      setChatOpen(false)
                      navigateTo('login')
                    }}
                  >
                    Login karo →
                  </button>
                )}
              </div>
            ))}
          </div>

          <form className="chat-drawer-footer" onSubmit={handleSendChat}>
            <input
              type="text"
              className="chat-input"
              placeholder="Type karo bhai..."
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
            />
            <button type="submit" className="chat-send-btn" aria-label="Send message">
              ➤
            </button>
          </form>
        </div>
      )}

      {/* Draggable Logo */}
      <aside
        className={`movable-mentor-widget reload-pop ${isDragging ? 'dragging' : ''}`}
        style={{
          left: `${widgetPos.x}px`,
          top: `${widgetPos.y}px`
        }}
        aria-label="Draggable Mentor Assistant"
      >
        <button
          type="button"
          className={`movable-fab ${chatOpen ? 'open-mode' : ''}`}
          onPointerDown={handleDragStart}
          onClick={() => {
            if (dragStateRef.current.moved) {
              dragStateRef.current.moved = false
              return
            }
            handleLogoTouchOrClick()
          }}
          aria-label="Drag or touch mentor logo"
        >
          {chatOpen ? (
            <span className="fab-close-x">×</span>
          ) : (
            <span className="fab-logo-inner">
              {customImageSrc ? (
                <img src={customImageSrc} alt="Sujit Singh" className="fab-avatar-img" />
              ) : (
                '🎓'
              )}
            </span>
          )}
          {!chatOpen && <span className="fab-online-dot" />}
        </button>
      </aside>

     {/* Profile Click Popup Modal */}
      {isProfileModalOpen && (
        <div
          className="profile-modal-backdrop"
          onClick={() => setIsProfileModalOpen(false)}
        >
          <div
            className="profile-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="profile-modal-close"
              onClick={() => setIsProfileModalOpen(false)}
              aria-label="Close profile preview"
            >
              ×
            </button>

            {/* Alag Photo Frame Box (Cursor ke saath RGB border rotate) */}
            <div
              className="profile-photo-frame"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect()
                const cx = rect.left + rect.width / 2
                const cy = rect.top + rect.height / 2
                const angle =
                  (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI + 90
                e.currentTarget.style.setProperty('--rgb-angle', `${angle.toFixed(1)}deg`)
              }}
            >
              <img
                src={customImageSrc}
                alt="Sujit Singh"
                className="profile-modal-img"
              />
            </div>

            {/* Alag Niche Meta Box (Cursor ke saath RGB border rotate) */}
            <div
              className="profile-modal-meta"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect()
                const cx = rect.left + rect.width / 2
                const cy = rect.top + rect.height / 2
                const angle =
                  (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI + 90
                e.currentTarget.style.setProperty('--rgb-angle', `${angle.toFixed(1)}deg`)
              }}
            >
              <div className="profile-modal-name">SUJIT SINGH 🙏</div>
              <div className="profile-modal-sub">
                <span className="college-logo" aria-hidden="true">🎓</span>
                <span>AISECT University, Hazaribagh</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </div>
  )
}

export default App