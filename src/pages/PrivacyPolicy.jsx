import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function PrivacyPolicy() {
  const containerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.reveal', {
        opacity: 1,
        y: 0,
        duration: 0.8,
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
        <img className="page-hero-bg" loading="eager" src="/images/cat-vitrified-CdpwU5ZU.jpg" alt="" />
        <div className="page-hero-inner container">
          <nav className="breadcrumb"><a href="/">Home</a><span>/</span><span>Privacy Policy</span></nav>
          <span className="eyebrow eyebrow--dark">LEGAL</span>
          <h1>Privacy Policy</h1>
          <p>How TileHaus collects, uses and protects your information.</p>
        </div>
      </section>

      {/* ============ CONTENT ============ */}
      <section className="section">
        <div className="container" style={{ maxWidth: '640px' }}>
          <div className="reveal" style={{ fontSize: '15px', color: 'var(--stone-600)', lineHeight: '1.7' }}>
            <p style={{ marginBottom: '20px' }}>At TileHaus Ceramics, accessible from tilehaus.in, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by TileHaus and how we use it.</p>
            
            <h3 style={{ margin: '30px 0 12px', fontSize: '18px', color: 'var(--stone-900)' }}>Information We Collect</h3>
            <p style={{ marginBottom: '20px' }}>If you contact us directly or use our consultation forms, we may receive additional information about you such as your name, email address, phone number, and details of your request.</p>

            <h3 style={{ margin: '30px 0 12px', fontSize: '18px', color: 'var(--stone-900)' }}>How We Use Your Information</h3>
            <ul style={{ marginBottom: '20px', paddingLeft: '20px', listStyleType: 'disc' }}>
              <li style={{ marginBottom: '8px' }}>To coordinate delivery and sample shipment.</li>
              <li style={{ marginBottom: '8px' }}>To understand and analyze how you use our catalog and room visualizer.</li>
              <li style={{ marginBottom: '8px' }}>To develop new product lines and improve dealer services.</li>
            </ul>

            <h3 style={{ margin: '30px 0 12px', fontSize: '18px', color: 'var(--stone-900)' }}>Cookies and Web Beacons</h3>
            <p style={{ marginBottom: '20px' }}>Like any other website, TileHaus uses 'cookies'. These cookies are used to store information including visitors' preferences, and the pages on the website that the visitor accessed or visited.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
