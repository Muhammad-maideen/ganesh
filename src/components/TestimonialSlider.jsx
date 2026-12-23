import { useState, useEffect, useRef } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import './TestimonialSlider.css'

const TESTIMONIALS_DATA = [
  {
    stars: 5,
    quote: "Vitrified batch matched exactly across 4,000 sq ft. Superior glaze finish that looks stunning under ambient lighting.",
    name: "Ramesh Iyer",
    role: "Homeowner",
    location: "Coimbatore"
  },
  {
    stars: 5,
    quote: "On-time delivery through heavy monsoon logistics. The edge packaging was robust — zero breakages on site.",
    name: "Priya Nair",
    role: "Project Manager",
    location: "Goa"
  },
  {
    stars: 5,
    quote: "Our facility anti-skid ratings held up through two severe rainy seasons. Extremely safe and reliable surfaces.",
    name: "Arvind Menon",
    role: "Facilities Head",
    location: "Chennai"
  },
  {
    stars: 5,
    quote: "Bespoke stone profiling calibrated perfectly to our CAD drawings. Flawless cutting and zero tolerance errors.",
    name: "Vikram Seth",
    role: "Principal Architect",
    location: "Mumbai"
  },
  {
    stars: 5,
    quote: "The shade consistency across different shipments is remarkable. Never had to worry about color variations.",
    name: "Anjali Gupta",
    role: "Interior Designer",
    location: "Delhi"
  }
]

export default function TestimonialSlider() {
  const [activeIndex, setActiveIndex] = useState(2)
  const touchStartRef = useRef(null)
  const isDraggingRef = useRef(false)

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS_DATA.length - 1 ? 0 : prev + 1))
  }

  const getCardClass = (idx) => {
    const diff = idx - activeIndex
    const len = TESTIMONIALS_DATA.length
    
    // Normalize index difference for looping
    let normDiff = ((diff % len) + len) % len
    if (normDiff > len / 2) normDiff -= len

    if (normDiff === 0) return 'testi-3d-card active'
    if (normDiff === -1) return 'testi-3d-card prev'
    if (normDiff === 1) return 'testi-3d-card next'
    if (normDiff < -1) return 'testi-3d-card hidden-left'
    return 'testi-3d-card hidden-right'
  }

  // Handle drag/swipe interactions
  const handleTouchStart = (e) => {
    touchStartRef.current = e.touches ? e.touches[0].clientX : e.clientX
    isDraggingRef.current = true
  }

  const handleTouchMove = (e) => {
    if (!isDraggingRef.current || touchStartRef.current === null) return
    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    const diff = touchStartRef.current - clientX

    if (Math.abs(diff) > 70) {
      if (diff > 0) {
        handleNext()
      } else {
        handlePrev()
      }
      isDraggingRef.current = false
      touchStartRef.current = null
    }
  }

  const handleTouchEnd = () => {
    isDraggingRef.current = false
    touchStartRef.current = null
  }

  return (
    <section className="section testimonials-3d-section" id="testimonials" style={{ background: 'var(--porcelain-dim)' }}>
      <div className="container">
        <div className="section-head reveal" style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span className="eyebrow">REVIEWS / EXPERIENCES</span>
          <h2>Client Testimonials</h2>
        </div>

        <div className="testi-3d-wrapper">
          <div 
            className="testi-3d-track"
            onMouseDown={handleTouchStart}
            onMouseMove={handleTouchMove}
            onMouseUp={handleTouchEnd}
            onMouseLeave={handleTouchEnd}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {TESTIMONIALS_DATA.map((item, idx) => (
              <div key={idx} className={getCardClass(idx)} onClick={() => idx !== activeIndex && setActiveIndex(idx)}>
                <span className="border-line border-top"></span>
                <span className="border-line border-right"></span>
                <span className="border-line border-bottom"></span>
                <span className="border-line border-left"></span>
                <div className="testi-3d-stars">
                  {Array.from({ length: item.stars }).map((_, i) => (
                    <svg key={i} viewBox="0 0 24 24" fill="currentColor" className="star-icon">
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                  ))}
                </div>
                <p className="testi-3d-quote">"{item.quote}"</p>
                <div className="testi-3d-info">
                  <div className="testi-3d-avatar">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <circle cx="12" cy="8" r="4" />
                      <path d="M12 14c-6.1 0-8 4-8 4v2h16v-2s-1.9-4-8-4z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="testi-3d-name">{item.name}</h4>
                    <span className="testi-3d-role">{item.role} &middot; {item.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Controls */}
          <button className="testi-3d-nav prev" onClick={handlePrev} aria-label="Previous review">
            <FiChevronLeft />
          </button>
          <button className="testi-3d-nav next" onClick={handleNext} aria-label="Next review">
            <FiChevronRight />
          </button>
        </div>

        {/* Indicators */}
        <div className="testi-3d-dots">
          {TESTIMONIALS_DATA.map((_, idx) => (
            <button
              key={idx}
              className={`testi-3d-dot ${idx === activeIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
