import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function TermsConditions() {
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
        <img className="page-hero-bg" loading="eager" src="/images/cat-marble-BOIuN1G7.jpg" alt="" />
        <div className="page-hero-inner container">
          <nav className="breadcrumb"><a href="/">Home</a><span>/</span><span>Terms &amp; Conditions</span></nav>
          <span className="eyebrow eyebrow--dark">LEGAL</span>
          <h1>Terms &amp; Conditions</h1>
          <p>The terms that govern your use of the TileHaus website and services.</p>
        </div>
      </section>

      {/* ============ CONTENT ============ */}
      <section className="section">
        <div className="container" style={{ maxWidth: '640px' }}>
          <div className="reveal" style={{ fontSize: '15px', color: 'var(--stone-600)', lineHeight: '1.7' }}>
            <p style={{ marginBottom: '20px' }}>These terms and conditions outline the rules and regulations for the use of TileHaus Ceramics' Website, located at tilehaus.in.</p>
            
            <h3 style={{ margin: '30px 0 12px', fontSize: '18px', color: 'var(--stone-900)' }}>License</h3>
            <p style={{ marginBottom: '20px' }}>Unless otherwise stated, TileHaus and/or its licensors own the intellectual property rights for all material on TileHaus. All intellectual property rights are reserved. You may access this from TileHaus for your own personal use subjected to restrictions set in these terms and conditions.</p>

            <h3 style={{ margin: '30px 0 12px', fontSize: '18px', color: 'var(--stone-900)' }}>Disclaimer of Warranties</h3>
            <p style={{ marginBottom: '20px' }}>While we take care to maintain absolute batch consistency across our double-charge vitrified and ceramic tiles, shade variations of up to 5% may occur due to standard raw material properties and clay baking conditions. Buyers are advised to inspect tile crates on delivery prior to floor installation.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
