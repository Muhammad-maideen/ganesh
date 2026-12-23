import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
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

  return (
    <div ref={containerRef}>
      {/* ============ HERO ============ */}
      <section className="page-hero">
        <img className="page-hero-bg" loading="eager" src="/images/hero-1-CyejdLfP.jpg" alt="" />
        <div className="page-hero-inner container">
          <nav className="breadcrumb"><a href="/">Home</a><span>/</span><span>About Us</span></nav>
          <span className="eyebrow eyebrow--dark">OUR STORY</span>
          <h1>Engineered in India. Sourced for the world.</h1>
          <p>Since 1996, TileHaus has been manufacturing premium vitrified and ceramic architectural surfaces.</p>
        </div>
      </section>

      {/* ============ FOUNDER'S MESSAGE ============ */}
      <section className="section section--dark">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '40px' }}>
          <div className="section-head reveal">
            <span className="eyebrow eyebrow--dark">CHAIRMAN'S MESSAGE</span>
            <h2>"Quality is the only marketing that compounds."</h2>
          </div>
          <div className="reveal" style={{ display: 'flex', gap: '24px', alignItems: 'center', flexWrap: 'wrap' }}>
            <img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23d6d3d1'><circle cx='12' cy='8' r='4'/><path d='M12 14c-6.1 0-8 4-8 4v2h16v-2s-1.9-4-8-4z'/></svg>" style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'var(--stone-800)', padding: '15px', boxSize: 'border-box' }} alt="Chairman" />
            <p style={{ maxWidth: '560px', color: 'var(--stone-400)', fontSize: '15px' }}>
              "When we started, Morbi had over 300 tile units competing on price alone. We chose to compete on batch consistency instead — the thing architects actually complain about. Three decades later, that single decision is still our biggest differentiator." — Founder &amp; Chairman, TileHaus Ceramics
            </p>
          </div>
        </div>
      </section>

      <div className="grout"></div>

      {/* ============ MISSION & VISION ============ */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">MISSION &amp; VISION</span>
            <h2>What drives the kiln floor every day.</h2>
          </div>
          <div className="benefits-grid">
            <div className="benefit-card reveal">
              <h4>Batch Consistency</h4>
              <p>Ensuring that tile 1 and tile 10,000 match in shade, thickness, and slip-resistance.</p>
            </div>
            <div className="benefit-card reveal">
              <h4>Green Manufacturing</h4>
              <p>Recycling 90% of water used in cutting and using natural gas kilns to reduce footprint.</p>
            </div>
            <div className="benefit-card reveal">
              <h4>Architectural Trust</h4>
              <p>Providing CAD layouts, physical samples, and actual site load testing before shipping.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="grout"></div>

      {/* ============ LEADERSHIP ============ */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">LEADERSHIP</span>
            <h2>The team behind the batch consistency.</h2>
          </div>
          <div className="cat-grid">
            <div className="reveal" style={{ textAlign: 'center' }}>
              <img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23d6d3d1'><circle cx='12' cy='8' r='4'/><path d='M12 14c-6.1 0-8 4-8 4v2h16v-2s-1.9-4-8-4z'/></svg>" style={{ borderRadius: '4px', aspectRatio: '3/4', background: 'var(--stone-100)', padding: '40px', boxSizing: 'border-box', display: 'block', margin: '0 auto' }} alt="" />
              <h4 style={{ marginTop: '12px', fontSize: '15px' }}>Rohan Shah</h4>
              <p style={{ fontSize: '12.5px', color: 'var(--stone-400)' }}>Managing Director</p>
            </div>
            <div className="reveal" style={{ textAlign: 'center' }}>
              <img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23d6d3d1'><circle cx='12' cy='8' r='4'/><path d='M12 14c-6.1 0-8 4-8 4v2h16v-2s-1.9-4-8-4z'/></svg>" style={{ borderRadius: '4px', aspectRatio: '3/4', background: 'var(--stone-100)', padding: '40px', boxSizing: 'border-box', display: 'block', margin: '0 auto' }} alt="" />
              <h4 style={{ marginTop: '12px', fontSize: '15px' }}>Meera Patel</h4>
              <p style={{ fontSize: '12.5px', color: 'var(--stone-400)' }}>Head of Design</p>
            </div>
            <div className="reveal" style={{ textAlign: 'center' }}>
              <img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23d6d3d1'><circle cx='12' cy='8' r='4'/><path d='M12 14c-6.1 0-8 4-8 4v2h16v-2s-1.9-4-8-4z'/></svg>" style={{ borderRadius: '4px', aspectRatio: '3/4', background: 'var(--stone-100)', padding: '40px', boxSizing: 'border-box', display: 'block', margin: '0 auto' }} alt="" />
              <h4 style={{ marginTop: '12px', fontSize: '15px' }}>Arjun Nair</h4>
              <p style={{ fontSize: '12.5px', color: 'var(--stone-400)' }}>VP Manufacturing</p>
            </div>
            <div className="reveal" style={{ textAlign: 'center' }}>
              <img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23d6d3d1'><circle cx='12' cy='8' r='4'/><path d='M12 14c-6.1 0-8 4-8 4v2h16v-2s-1.9-4-8-4z'/></svg>" style={{ borderRadius: '4px', aspectRatio: '3/4', background: 'var(--stone-100)', padding: '40px', boxSizing: 'border-box', display: 'block', margin: '0 auto' }} alt="" />
              <h4 style={{ marginTop: '12px', fontSize: '15px' }}>Divya Krishnan</h4>
              <p style={{ fontSize: '12.5px', color: 'var(--stone-400)' }}>Head of Dealer Relations</p>
            </div>
            <div className="reveal" style={{ textAlign: 'center' }}>
              <img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23d6d3d1'><circle cx='12' cy='8' r='4'/><path d='M12 14c-6.1 0-8 4-8 4v2h16v-2s-1.9-4-8-4z'/></svg>" style={{ borderRadius: '4px', aspectRatio: '3/4', background: 'var(--stone-100)', padding: '40px', boxSizing: 'border-box', display: 'block', margin: '0 auto' }} alt="" />
              <h4 style={{ marginTop: '12px', fontSize: '15px' }}>Karthik Rao</h4>
              <p style={{ fontSize: '12.5px', color: 'var(--stone-400)' }}>Head of Quality Assurance</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
