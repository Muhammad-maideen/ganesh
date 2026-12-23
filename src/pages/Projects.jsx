import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PROJECTS = [
  {
    title: 'The Ashwood Residence',
    location: 'RESIDENTIAL · COIMBATORE',
    category: 'residential',
    img: '/images/hero-1-CyejdLfP.jpg'
  },
  {
    title: 'Marriott Poolside Deck',
    location: 'HOSPITALITY · GOA',
    category: 'hospitality',
    img: '/images/interactive-process-img-3-C8M8ywsP.jpg'
  },
  {
    title: 'Phoenix Business Park',
    location: 'COMMERCIAL · CHENNAI',
    category: 'commercial',
    img: '/images/interactive-process-img-4-CpBoqHgj.jpg'
  },
  {
    title: 'Sunrise Multispecialty',
    location: 'HEALTHCARE · PUNE',
    category: 'healthcare',
    img: '/images/tile_calacatta-DASUkj5q.png'
  },
  {
    title: 'Palm Meadows Villa 14',
    location: 'RESIDENTIAL · BENGALURU',
    category: 'residential',
    img: '/images/hero-1-CyejdLfP.jpg'
  },
  {
    title: 'Cosmos Corporate Tower',
    location: 'COMMERCIAL · MUMBAI',
    category: 'commercial',
    img: '/images/hero-1-CyejdLfP.jpg'
  }
]

export default function Projects() {
  const [filter, setFilter] = useState('all')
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
  }, [filter])

  const filteredProjects = PROJECTS.filter(p => filter === 'all' || p.category === filter)

  return (
    <div ref={containerRef}>
      {/* ============ HERO ============ */}
      <section className="page-hero">
        <img className="page-hero-bg" loading="eager" src="/images/featured_leafy_tiles-DIBmDmZg.png" alt="" />
        <div className="page-hero-inner container">
          <nav className="breadcrumb"><a href="/">Home</a><span>/</span><span>Projects</span></nav>
          <span className="eyebrow eyebrow--dark">PORTFOLIO</span>
          <h1>Where our tiles actually live.</h1>
          <p>Villas, hotels, hospitals and commercial spaces — finished, occupied, and still holding up.</p>
        </div>
      </section>

      {/* ============ PROJECTS ============ */}
      <section className="section">
        <div className="container">
          <div className="projects-filter">
            <button className={`pill ${filter === 'all' ? 'is-active' : ''}`} onClick={() => setFilter('all')}>All</button>
            <button className={`pill ${filter === 'residential' ? 'is-active' : ''}`} onClick={() => setFilter('residential')}>Residential</button>
            <button className={`pill ${filter === 'commercial' ? 'is-active' : ''}`} onClick={() => setFilter('commercial')}>Commercial</button>
            <button className={`pill ${filter === 'hospitality' ? 'is-active' : ''}`} onClick={() => setFilter('hospitality')}>Hospitality</button>
            <button className={`pill ${filter === 'healthcare' ? 'is-active' : ''}`} onClick={() => setFilter('healthcare')}>Healthcare</button>
          </div>

          <div className="projects-grid" style={{ marginTop: '36px' }}>
            {filteredProjects.map((project, idx) => (
              <div key={idx} className="project-card reveal" style={{ opacity: 1, transform: 'none' }}>
                <img loading="lazy" src={project.img} alt={project.title} />
                <span className="project-card-info">
                  <span>{project.location}</span>
                  <h4>{project.title}</h4>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="grout"></div>

      {/* ============ CLIENT VOICE ============ */}
      <section className="section section--dark">
        <div className="container">
          <div className="section-head reveal"><span className="eyebrow eyebrow--dark">CLIENT VOICE</span><h2>From the site engineer's notebook.</h2></div>
          <div className="testi-card reveal" style={{ maxWidth: '640px', background: 'var(--stone-900)', borderColor: 'var(--line)' }}>
            <div className="testi-stars">★★★★★</div>
            <p className="testi-quote" style={{ color: 'var(--porcelain-dim)' }}>4,000 sq ft across three floors, delivered in matched batches with zero on-site rejection. That's the number that matters to a contractor.</p>
            <div className="testi-person">
              <div className="testi-avatar">
                <img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23d6d3d1'><circle cx='12' cy='8' r='4'/><path d='M12 14c-6.1 0-8 4-8 4v2h16v-2s-1.9-4-8-4z'/></svg>" alt="" />
              </div>
              <div><div className="testi-name" style={{ color: 'var(--porcelain)' }}>Suresh Babu</div><div className="testi-role">Site Engineer, Ashwood Residence</div></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
