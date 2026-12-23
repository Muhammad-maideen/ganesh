import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const FAQ_DATA = [
  {
    question: 'What is the difference between vitrified and ceramic tiles?',
    answer: 'Vitrified tiles are made by clay mixed with silica and feldspar and baked at extremely high temperatures, resulting in low water absorption (<0.5%) and high strength. Ceramic tiles are made from red or white clay and are lighter and easier to cut, but absorb more water (3-10%). Vitrified is recommended for floors, and ceramic for walls.'
  },
  {
    question: 'How do I choose the correct slip resistance rating?',
    answer: 'For bathrooms, kitchens, and wet indoor areas, select tiles rated R9 or R10. For outdoor pool decks and terrace areas exposed to direct rain, R11 or higher anti-skid tiles are highly recommended to prevent slipping.'
  },
  {
    question: 'What is a rectified tile?',
    answer: 'A rectified tile is one that has been mechanically ground or cut to exact size on all four sides. This allows the tile edges to be perfectly square (90 degrees), enabling close installation with very minimal grout lines (less than 1.5mm).'
  },
  {
    question: 'What is double-charge vitrified flooring?',
    answer: 'Double-charge tiles are vitrified tiles made by infusing two layers of pigment during manufacturing. The top wear layer is about 3-4mm thick, making the tiles extremely durable and ideal for heavy-traffic residential and commercial spaces.'
  },
  {
    question: 'Do you ship samples directly to our site?',
    answer: 'Yes! We ship cut tiles and full-size samples directly to architectural firms and construction sites. Contact our design consultants or request catalog samples through the form.'
  }
]

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(null)
  const containerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.reveal', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%'
        }
      })
    }, containerRef)
    return () => ctx.revert()
  }, [])

  const toggleAccordion = (idx) => {
    setOpenIdx(openIdx === idx ? null : idx)
  }

  return (
    <div ref={containerRef}>
      {/* ============ HERO ============ */}
      <section className="page-hero">
        <img className="page-hero-bg" loading="eager" src="/images/hero-2-BwjPoCpB.jpg" alt="" />
        <div className="page-hero-inner container">
          <nav className="breadcrumb"><a href="/">Home</a><span>/</span><span>FAQ</span></nav>
          <span className="eyebrow eyebrow--dark">FAQ</span>
          <h1>Answers before you order.</h1>
          <p>The questions our sales team hears most, answered plainly.</p>
        </div>
      </section>

      {/* ============ ACCORDION ============ */}
      <section className="section">
        <div className="container" style={{ maxWidth: '720px' }}>
          <div className="accordion-list">
            {FAQ_DATA.map((item, idx) => (
              <div key={idx} className={`accordion-item reveal ${openIdx === idx ? 'is-open' : ''}`} style={{ opacity: 1, transform: 'none' }}>
                <button className="accordion-header" onClick={() => toggleAccordion(idx)}>
                  <span>{item.question}</span>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="1.6"/></svg>
                </button>
                <div
                  className="accordion-body"
                  style={{
                    height: openIdx === idx ? 'auto' : '0px',
                    overflow: 'hidden',
                    transition: 'height 0.35s ease'
                  }}
                >
                  <p style={{ paddingBottom: '20px', color: 'var(--stone-600)', fontSize: '14.5px', lineHeight: '1.6' }}>
                    {item.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
