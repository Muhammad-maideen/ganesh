import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Blog() {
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
          <nav className="breadcrumb"><a href="/">Home</a><span>/</span><span>Blog</span></nav>
          <span className="eyebrow eyebrow--dark">JOURNAL</span>
          <h1>Notes from the showroom floor.</h1>
          <p>Buying guides, maintenance tips and design inspiration from the TileHaus team.</p>
        </div>
      </section>

      {/* ============ FEATURED POST ============ */}
      <section className="section">
        <div className="container">
          <div className="blog-featured reveal">
            <img src="/images/cat-marble-BOIuN1G7.jpg" alt="" />
            <div>
              <span className="blog-date">18 JUL 2026</span>
              <h2 style={{ fontSize: '28px', marginTop: '10px' }}>2026 Flooring Trends: What Indian Architects Are Actually Specifying</h2>
              <p style={{ color: 'var(--stone-600)', marginTop: '14px', fontSize: '14.5px' }}>We surveyed 60 architecture firms across four cities — here's what's replacing the all-white marble era.</p>
              <Link to="/blog/1" className="blog-link" style={{ marginTop: '16px' }}>Read the Full Story <svg viewBox="0 0 12 12" fill="none"><path d="M2 6H10M10 6L6 2M10 6L6 10" stroke="currentColor" stroke-width="1.4"/></svg></Link>
            </div>
          </div>

          <div className="category-tabs" style={{ marginBottom: '32px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button className="pill is-active">All</button>
            <button className="pill">Buying Guides</button>
            <button className="pill">Maintenance</button>
            <button className="pill">Design Ideas</button>
            <button className="pill">Company News</button>
          </div>

          <div className="blog-layout">
            <div className="blog-grid">
              <Link className="blog-card reveal" to="/blog/1">
                <img loading="lazy" src="/images/cat-vitrified-CdpwU5ZU.jpg" alt="" />
                <div className="blog-card-body">
                  <span className="blog-date">12 JUL 2026</span>
                  <h4>Vitrified vs Ceramic: What actually survives Indian summers</h4>
                  <span className="blog-link">Read More <svg viewBox="0 0 12 12" fill="none"><path d="M2 6H10M10 6L6 2M10 6L6 10" stroke="currentColor" stroke-width="1.4"/></svg></span>
                </div>
              </Link>

              <Link className="blog-card reveal" to="/blog/2">
                <img loading="lazy" src="/images/cat-wall-DgJEtjjK.jpg" alt="" />
                <div className="blog-card-body">
                  <span className="blog-date">02 JUL 2026</span>
                  <h4>Choosing anti-skid ratings for parking &amp; poolside areas</h4>
                  <span className="blog-link">Read More <svg viewBox="0 0 12 12" fill="none"><path d="M2 6H10M10 6L6 2M10 6L6 10" stroke="currentColor" stroke-width="1.4"/></svg></span>
                </div>
              </Link>

              <Link className="blog-card reveal" to="/blog/3">
                <img loading="lazy" src="/images/cat-marble-BOIuN1G7.jpg" alt="" />
                <div className="blog-card-body">
                  <span className="blog-date">24 JUN 2026</span>
                  <h4>A buyer's guide to Italian marble grades before you order</h4>
                  <span className="blog-link">Read More <svg viewBox="0 0 12 12" fill="none"><path d="M2 6H10M10 6L6 2M10 6L6 10" stroke="currentColor" stroke-width="1.4"/></svg></span>
                </div>
              </Link>

              <Link className="blog-card reveal" to="/blog/4">
                <img loading="lazy" src="/images/cat-wooden-C-IERu9Q.jpg" alt="" />
                <div className="blog-card-body">
                  <span className="blog-date">15 JUN 2026</span>
                  <h4>How to clean vitrified floors without dulling the finish</h4>
                  <span className="blog-link">Read More <svg viewBox="0 0 12 12" fill="none"><path d="M2 6H10M10 6L6 2M10 6L6 10" stroke="currentColor" stroke-width="1.4"/></svg></span>
                </div>
              </Link>

              <Link className="blog-card reveal" to="/blog/5">
                <img loading="lazy" src="/images/cat-vitrified-CdpwU5ZU.jpg" alt="" />
                <div className="blog-card-body">
                  <span className="blog-date">03 JUN 2026</span>
                  <h4>Wooden-finish tiles vs real hardwood: a 5-year cost comparison</h4>
                  <span className="blog-link">Read More <svg viewBox="0 0 12 12" fill="none"><path d="M2 6H10M10 6L6 2M10 6L6 10" stroke="currentColor" stroke-width="1.4"/></svg></span>
                </div>
              </Link>

              <Link className="blog-card reveal" to="/blog/6">
                <img loading="lazy" src="/images/cat-outdoor-BOD-jnj9.jpg" alt="" />
                <div className="blog-card-body">
                  <span className="blog-date">22 MAY 2026</span>
                  <h4>Grout color guide: matching vs contrasting your tile</h4>
                  <span className="blog-link">Read More <svg viewBox="0 0 12 12" fill="none"><path d="M2 6H10M10 6L6 2M10 6L6 10" stroke="currentColor" stroke-width="1.4"/></svg></span>
                </div>
              </Link>
            </div>

            <aside>
              <div className="sidebar-widget reveal">
                <h5>Recent Posts</h5>
                <div className="sidebar-post">
                  <img src="/images/hero-1-CyejdLfP.jpg" alt="" />
                  <h6>Vitrified vs Ceramic: what survives Indian summers</h6>
                </div>
                <div className="sidebar-post">
                  <img src="/images/hero-2-BwjPoCpB.jpg" alt="" />
                  <h6>Anti-skid ratings for parking areas</h6>
                </div>
                <div className="sidebar-post">
                  <img src="/images/cat-marble-BOIuN1G7.jpg" alt="" />
                  <h6>Italian marble grades explained</h6>
                </div>
              </div>
              <div className="sidebar-widget reveal">
                <h5>Categories</h5>
                <div className="sidebar-cat"><span>Buying Guides</span><span>14</span></div>
                <div className="sidebar-cat"><span>Maintenance</span><span>9</span></div>
                <div className="sidebar-cat"><span>Design Ideas</span><span>21</span></div>
                <div className="sidebar-cat"><span>Company News</span><span>6</span></div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  )
}
