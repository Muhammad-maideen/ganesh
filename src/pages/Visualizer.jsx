import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SWATCHES = [
  {
    name: 'Calacatta',
    thumb: '/images/hero-1-CyejdLfP.jpg',
    full: '/images/hero-2-BwjPoCpB.jpg'
  },
  {
    name: 'Ash Stone',
    thumb: '/images/cat-wall-DgJEtjjK.jpg',
    full: '/images/cat-wall-DgJEtjjK.jpg'
  },
  {
    name: 'Oakwood',
    thumb: '/images/cat-vitrified-CdpwU5ZU.jpg',
    full: '/images/cat-vitrified-CdpwU5ZU.jpg'
  },
  {
    name: 'Terra',
    thumb: '/images/hero-3-C7z4UZT_.jpg',
    full: '/images/interactive-process-img-2-ChL3M9LW.jpg'
  },
  {
    name: 'Carbon Grey',
    thumb: '/images/cat-marble-BOIuN1G7.jpg',
    full: '/images/cat-marble-BOIuN1G7.jpg'
  }
]

export default function Visualizer() {
  const [sliderVal, setSliderVal] = useState(50)
  const [activeSwatch, setActiveSwatch] = useState(SWATCHES[0])
  const containerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal animations
      gsap.to('.viz-shell.reveal', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.viz-shell',
          start: 'top 90%'
        }
      })

      gsap.to('.benefits-grid .reveal', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.07,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.benefits-grid',
          start: 'top 88%'
        }
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef}>
      {/* ============ HERO ============ */}
      <section className="page-hero">
        <img className="page-hero-bg" loading="eager" src="/images/interactive-process-img-3-C8M8ywsP.jpg" alt="" />
        <div className="page-hero-inner container">
          <nav className="breadcrumb"><a href="/">Home</a><span>/</span><span>Room Visualizer</span></nav>
          <span className="eyebrow eyebrow--dark">VISUALIZE</span>
          <h1>See it on your floor before you order.</h1>
          <p>Upload a photo of your room, slide to compare, and try our finishes in real time.</p>
        </div>
      </section>

      {/* ============ VISUALIZER INTERACTIVE ============ */}
      <section className="section">
        <div className="container">
          <div className="viz-shell reveal">
            <div className="viz-slider">
              <img className="after-img" src={activeSwatch.full} alt="Room with new tile applied" />
              <img
                className="before-img"
                src="/images/interactive-process-img-4-CpBoqHgj.jpg"
                alt="Room before"
                style={{ clipPath: `inset(0 ${100 - sliderVal}% 0 0)` }}
              />
              <div className="viz-handle" style={{ left: `${sliderVal}%` }}></div>
              <input
                type="range"
                className="viz-range"
                min="0"
                max="100"
                value={sliderVal}
                onChange={(e) => setSliderVal(e.target.value)}
                aria-label="Compare before and after"
              />
              <span className="viz-tag before">BEFORE</span>
              <span className="viz-tag after">AFTER</span>
            </div>
            <p style={{ marginTop: '18px', fontSize: '13px', color: 'var(--stone-400)' }}>
              Drag the slider to compare — or upload your own room photo below.
            </p>
            <div className="dropzone">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" style={{ margin: '0 auto 10px' }}>
                <path d="M12 16V4M12 4L7 9M12 4L17 9" stroke="currentColor" stroke-width="1.5" />
                <path d="M4 16v3a1 1 0 001 1h14a1 1 0 001-1v-3" stroke="currentColor" stroke-width="1.5" />
              </svg>
              Drag &amp; drop a room photo, or <span style={{ color: 'var(--brass-light)', textDecoration: 'underline', cursor: 'pointer' }}>browse files</span> (JPG, PNG up to 10MB)
            </div>
            <div className="viz-swatches">
              {SWATCHES.map((swatch, idx) => (
                <div
                  key={idx}
                  className={`viz-swatch ${activeSwatch.name === swatch.name ? 'is-active' : ''}`}
                  onClick={() => setActiveSwatch(swatch)}
                >
                  <img src={swatch.thumb} alt={swatch.name} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="grout"></div>

      {/* ============ HOW IT WORKS ============ */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">HOW IT WORKS</span>
            <h2>Three steps to your new floor.</h2>
          </div>
          <div className="benefits-grid">
            <div className="benefit-card reveal">
              <h4>1. Upload</h4>
              <p>A clean, well-lit photo of your room works best — top-down or eye-level both work.</p>
            </div>
            <div className="benefit-card reveal">
              <h4>2. Compare</h4>
              <p>Drag the before/after slider to see the tile mapped onto your actual floor.</p>
            </div>
            <div className="benefit-card reveal">
              <h4>3. AI Recommendations</h4>
              <p>We suggest 3 finishes based on your room's lighting and existing wall tone.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
