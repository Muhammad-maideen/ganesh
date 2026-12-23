import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const CATALOGUES = [
  {
    title: '2026 Master Catalogue',
    size: 'PDF · 48 MB',
    img: '/images/cat-vitrified-CdpwU5ZU.jpg'
  },
  {
    title: 'Italian Marble Collection',
    size: 'PDF · 22 MB',
    img: '/images/cat-marble-BOIuN1G7.jpg'
  },
  {
    title: 'Vitrified Tiles Price List',
    size: 'PDF · 6 MB',
    img: '/images/cat-wall-DgJEtjjK.jpg'
  },
  {
    title: 'Outdoor & Parking Range',
    size: 'PDF · 18 MB',
    img: '/images/cat-wooden-C-IERu9Q.jpg'
  },
  {
    title: 'Sanitaryware Spec Sheet',
    size: 'PDF · 9 MB',
    img: '/images/cat-outdoor-BOD-jnj9.jpg'
  },
  {
    title: 'Bathroom Collection 2026',
    size: 'PDF · 14 MB',
    img: '/images/interactive-process-img-2-ChL3M9LW.jpg'
  }
]

export default function DownloadCatalogue() {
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
          <nav className="breadcrumb"><a href="/">Home</a><span>/</span><span>Download Catalogue</span></nav>
          <span className="eyebrow eyebrow--dark">DOWNLOADS</span>
          <h1>Every catalogue, one place.</h1>
          <p>Full-resolution PDFs of our latest collections, spec sheets and price lists.</p>
        </div>
      </section>

      {/* ============ GRID ============ */}
      <section className="section">
        <div className="container">
          <div className="search-inline" style={{ maxWidth: '420px', marginBottom: '36px' }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="1.6"/><path d="M21 21L16.5 16.5" stroke="currentColor" stroke-width="1.6"/></svg>
            <input type="text" placeholder="Search catalogues…" />
          </div>
          <div className="catalogue-grid">
            {CATALOGUES.map((cat, idx) => (
              <div key={idx} className="catalogue-card reveal" style={{ opacity: 1, transform: 'none' }}>
                <img loading="lazy" src={cat.img} alt={cat.title} />
                <div className="catalogue-card-body">
                  <h4>{cat.title}</h4>
                  <p>{cat.size}</p>
                  <a href="#" className="btn btn--ghost btn--sm btn--full" onClick={(e) => e.preventDefault()}>Download PDF</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
