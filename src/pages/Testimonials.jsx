import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Testimonials() {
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
        <img className="page-hero-bg" loading="eager" src="/images/cat-vitrified-CdpwU5ZU.jpg" alt="" />
        <div className="page-hero-inner container">
          <nav className="breadcrumb"><a href="/">Home</a><span>/</span><span>Testimonials</span></nav>
          <span className="eyebrow eyebrow--dark">TESTIMONIALS</span>
          <h1>Trusted on-site, not just on paper.</h1>
          <p>Video walkthroughs and written reviews from architects, contractors and homeowners.</p>
        </div>
      </section>

      {/* ============ VIDEOS ============ */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">VIDEO TESTIMONIALS</span>
            <h2>Hear it from the site</h2>
          </div>
          <div className="testi-grid">
            <div className="video-testi reveal" style={{ opacity: 1, transform: 'none' }}>
              <img src="/images/cat-wall-DgJEtjjK.jpg" alt="" />
              <span className="play-btn">
                <svg viewBox="0 0 24 24" fill="none"><path d="M6 4l14 8-14 8V4z" fill="var(--stone-950)"/></svg>
              </span>
              <span className="video-testi-name">Ramesh Iyer, Coimbatore</span>
            </div>
            <div className="video-testi reveal" style={{ opacity: 1, transform: 'none' }}>
              <img src="/images/cat-wooden-C-IERu9Q.jpg" alt="" />
              <span className="play-btn">
                <svg viewBox="0 0 24 24" fill="none"><path d="M6 4l14 8-14 8V4z" fill="var(--stone-950)"/></svg>
              </span>
              <span className="video-testi-name">Priya Nair, Goa</span>
            </div>
            <div className="video-testi reveal" style={{ opacity: 1, transform: 'none' }}>
              <img src="/images/cat-outdoor-BOD-jnj9.jpg" alt="" />
              <span className="play-btn">
                <svg viewBox="0 0 24 24" fill="none"><path d="M6 4l14 8-14 8V4z" fill="var(--stone-950)"/></svg>
              </span>
              <span className="video-testi-name">Arvind Menon, Chennai</span>
            </div>
          </div>
        </div>
      </section>

      <div className="grout"></div>

      {/* ============ WRITTEN REVIEWS ============ */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">WRITTEN REVIEWS</span>
            <h2>2,400+ verified reviews</h2>
          </div>
          <div className="testi-grid">
            <div className="testi-card reveal" style={{ opacity: 1, transform: 'none' }}>
              <div className="testi-stars">★★★★★</div>
              <p className="testi-quote">Vitrified batch matched exactly across 4,000 sq ft.</p>
              <div className="testi-person">
                <div className="testi-avatar">
                  <img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23d6d3d1'><circle cx='12' cy='8' r='4'/><path d='M12 14c-6.1 0-8 4-8 4v2h16v-2s-1.9-4-8-4z'/></svg>" alt="" />
                </div>
                <div><div class="testi-name">Ramesh Iyer</div><div class="testi-role">Homeowner</div></div>
              </div>
            </div>
            <div className="testi-card reveal" style={{ opacity: 1, transform: 'none' }}>
              <div className="testi-stars">★★★★★</div>
              <p className="testi-quote">On-time delivery through monsoon logistics. Excellent support.</p>
              <div className="testi-person">
                <div className="testi-avatar">
                  <img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23d6d3d1'><circle cx='12' cy='8' r='4'/><path d='M12 14c-6.1 0-8 4-8 4v2h16v-2s-1.9-4-8-4z'/></svg>" alt="" />
                </div>
                <div><div class="testi-name">Priya Nair</div><div class="testi-role">Project Manager</div></div>
              </div>
            </div>
            <div className="testi-card reveal" style={{ opacity: 1, transform: 'none' }}>
              <div className="testi-stars">★★★★★</div>
              <p className="testi-quote">Anti-skid rating held up through two rainy seasons.</p>
              <div className="testi-person">
                <div className="testi-avatar">
                  <img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23d6d3d1'><circle cx='12' cy='8' r='4'/><path d='M12 14c-6.1 0-8 4-8 4v2h16v-2s-1.9-4-8-4z'/></svg>" alt="" />
                </div>
                <div><div class="testi-name">Arvind Menon</div><div class="testi-role">Facilities Head</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
