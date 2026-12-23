import { useEffect, useRef } from 'react'
import { useParams, Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function BlogSingle() {
  const { id } = useParams()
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
  }, [id])

  return (
    <div ref={containerRef}>
      {/* ============ HERO ============ */}
      <section className="page-hero" style={{ minHeight: '42vh' }}>
        <img className="page-hero-bg" loading="eager" src="/images/hero-1-CyejdLfP.jpg" alt="" />
        <div className="page-hero-inner container">
          <nav className="breadcrumb"><Link to="/">Home</Link><span>/</span><Link to="/blog">Blog</Link><span>/</span><span>Vitrified vs Ceramic</span></nav>
          <span className="eyebrow eyebrow--dark">BUYING GUIDES &middot; 12 JUL 2026</span>
          <h1>Vitrified vs Ceramic: What Actually Survives Indian Summers</h1>
        </div>
      </section>

      {/* ============ BODY ============ */}
      <section className="section">
        <div className="container">
          <div className="article-layout">
            <aside className="article-toc">
              <h5>On This Page</h5>
              <a href="#s1">Water Absorption Matters Most</a>
              <a href="#s2">Where Ceramic Still Wins</a>
              <a href="#s3">Our Recommendation</a>
            </aside>
            <div className="article-body reveal">
              <p>Every second buyer walking into a TileHaus showroom in April asks the same question: vitrified or ceramic? After three decades of manufacturing both, here's the honest, unsponsored answer.</p>
              <img src="/images/hero-3-C7z4UZT_.jpg" alt="" />
              <h2 id="s1">Water Absorption Matters Most</h2>
              <p>Vitrified tiles absorb less than 0.5% water compared to ceramic's 3–10%, which is the real reason they outperform in humid coastal cities and during monsoon-heavy summers. That single spec explains almost every durability complaint we've logged over 30 years.</p>
              <h2 id="s2">Where Ceramic Still Wins</h2>
              <p>Ceramic remains lighter, cheaper, and easier to cut on-site — which is why it's still the right call for wall tiling in bathrooms and kitchens where load-bearing isn't a concern.</p>
              <h2 id="s3">Our Recommendation</h2>
              <p>For floors in direct sun or high-moisture zones, vitrified is worth the premium. For vertical surfaces, ceramic does the job for less. Mixing both by zone — not by budget alone — is what we'd tell our own family.</p>
              <div className="author-box">
                <img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23d6d3d1'><circle cx='12' cy='8' r='4'/><path d='M12 14c-6.1 0-8 4-8 4v2h16v-2s-1.9-4-8-4z'/></svg>" alt="" />
                <div><h5>Meera Patel</h5><p>Head of Design, TileHaus</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="grout"></div>

      {/* ============ RELATED ============ */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal"><span className="eyebrow">RELATED ARTICLES</span><h2>More from the journal</h2></div>
          <div className="blog-grid">
            <Link className="blog-card reveal" to="/blog/2">
              <img loading="lazy" src="/images/interactive-process-img-2-ChL3M9LW.jpg" alt="" />
              <div className="blog-card-body">
                <span className="blog-date">02 JUL 2026</span>
                <h4>Choosing anti-skid ratings for parking &amp; poolside areas</h4>
              </div>
            </Link>
            <Link className="blog-card reveal" to="/blog/3">
              <img loading="lazy" src="/images/cat-marble-BOIuN1G7.jpg" alt="" />
              <div className="blog-card-body">
                <span className="blog-date">24 JUN 2026</span>
                <h4>A buyer's guide to Italian marble grades</h4>
              </div>
            </Link>
            <Link className="blog-card reveal" to="/blog/4">
              <img loading="lazy" src="/images/interactive-process-img-3-C8M8ywsP.jpg" alt="" />
              <div className="blog-card-body">
                <span className="blog-date">15 JUN 2026</span>
                <h4>How to clean vitrified floors without dulling the finish</h4>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
