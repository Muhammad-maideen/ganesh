import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const COLLECTIONS = [
  // TILES
  {
    name: 'Calacatta Series',
    category: 'tiles',
    img: '/images/tile_calacatta-DASUkj5q.png'
  },
  {
    name: 'Urban Grey Series',
    category: 'tiles',
    img: '/images/featured_leafy_tiles-DIBmDmZg.png'
  },
  {
    name: 'Oakwood Finish',
    category: 'tiles',
    img: '/images/cat-vitrified-CdpwU5ZU.jpg'
  },
  {
    name: 'Quarry Edition',
    category: 'tiles',
    img: '/images/cat-marble-BOIuN1G7.jpg'
  },
  {
    name: 'Terra Series',
    category: 'tiles',
    img: '/images/cat-vitrified-CdpwU5ZU.jpg'
  },
  {
    name: 'Ash Series',
    category: 'tiles',
    img: '/images/cat-wall-DgJEtjjK.jpg'
  },
  {
    name: 'Statuario Edition',
    category: 'tiles',
    img: '/images/cat-marble-BOIuN1G7.jpg'
  },
  {
    name: 'Basalt Series',
    category: 'tiles',
    img: '/images/cat-wooden-C-IERu9Q.jpg'
  },
  {
    name: 'Concrete Grey',
    category: 'tiles',
    img: '/images/cat-outdoor-BOD-jnj9.jpg'
  },
  // SANITARYWARES
  {
    name: 'Jaquar Elite Closets',
    category: 'sanitarywares',
    img: '/images/interactive-process-img-2-ChL3M9LW.jpg'
  },
  {
    name: 'Kohler Intelligent Basins',
    category: 'sanitarywares',
    img: '/images/interactive-process-img-2-ChL3M9LW.jpg'
  },
  {
    name: 'Kerovit Faucets & Accessories',
    category: 'sanitarywares',
    img: '/images/hero-1-CyejdLfP.jpg'
  },
  // STUDIO
  {
    name: 'Arctec Design Studio',
    category: 'studio',
    img: '/images/hero-2-BwjPoCpB.jpg'
  },
  {
    name: 'Kajaria Eternity Display',
    category: 'studio',
    img: '/images/hero-3-C7z4UZT_.jpg'
  },
  {
    name: 'Nexion Italian Surfaces',
    category: 'studio',
    img: '/images/hero-1-CyejdLfP.jpg'
  },
  // ACCESSORIES
  {
    name: 'Kitchen Sinks Collection',
    category: 'accessories',
    img: '/images/interactive-process-img-2-ChL3M9LW.jpg'
  },
  {
    name: 'Chimneys & Hoods Booth',
    category: 'accessories',
    img: '/images/interactive-process-img-3-C8M8ywsP.jpg'
  },
  {
    name: 'Premium Home Interiors',
    category: 'accessories',
    img: '/images/interactive-process-img-4-CpBoqHgj.jpg'
  }
]

const DIRECTORY_DATA = {
  tiles: {
    title: 'TILES',
    subcategories: [
      { name: 'Wall Tiles', url: '/products?cat=wall' },
      { name: '4x2 Tiles', url: '/products?cat=4x2' },
      { name: 'Large Tiles', url: '/products?cat=large' },
      { name: 'Roof', url: '/products?cat=roof' },
      { name: 'Parking', url: '/products?cat=parking' },
      { name: 'Terracotta', url: '/products?cat=terracotta' },
      { name: 'Picture Tiles', url: '/products?cat=picture' }
    ]
  },
  sanitarywares: {
    title: 'SANITARYWARES',
    subcategories: [
      { name: 'Jaquar', url: '/products?brand=jaquar' },
      { name: 'Kerovit', url: '/products?brand=kerovit' },
      { name: 'Kohler', url: '/products?brand=kohler' },
      { name: 'Bathtubs', url: '/products?cat=bathtubs' },
      { name: 'Vanities', url: '/products?cat=vanities' },
      { name: 'Bath Accessories', url: '/products?cat=bath-accessories' },
      { name: 'Shower Partitions', url: '/products?cat=shower-partitions' }
    ]
  },
  studio: {
    title: 'STUDIO',
    subcategories: [
      { name: 'Arctec Studior', url: '/studio/arctec' },
      { name: 'Kajaria', url: '/studio/kajaria' },
      { name: 'Itaca', url: '/studio/itaca' },
      { name: 'Motto', url: '/studio/motto' },
      { name: 'Nexion', url: '/studio/nexion' }
    ]
  },
  accessories: {
    title: 'ACCESSORIES',
    subcategories: [
      { name: 'Kitchen Sinks', url: '/products?cat=kitchen-sinks' },
      { name: 'Chimneys & Hobs', url: '/products?cat=chimneys-hobs' },
      { name: 'Interiors', url: '/products?cat=interiors' }
    ]
  }
}

export default function Collections() {
  const [filter, setFilter] = useState('tiles')
  const [lightboxImg, setLightboxImg] = useState(null)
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

  const filteredCols = COLLECTIONS.filter(c => c.category === filter)

  return (
    <div ref={containerRef}>
      {/* ============ HERO ============ */}
      <section className="page-hero">
        <img className="page-hero-bg" loading="eager" src="/images/tile_calacatta-DASUkj5q.png" alt="" />
        <div className="page-hero-inner container">
          <nav className="breadcrumb"><a href="/">Home</a><span>/</span><span>Collections</span></nav>
          <span className="eyebrow eyebrow--dark">CURATED</span>
          <h1>Collections, arranged by category.</h1>
          <p>Four primary directions — Tiles, Sanitarywares, Boutique Studio, and Accessories.</p>
        </div>
      </section>

      {/* ============ GALLERY ============ */}
      <section className="section">
        <div className="container">
          <div className="category-tabs">
            <button className={`pill ${filter === 'tiles' ? 'is-active' : ''}`} onClick={() => setFilter('tiles')}>TILES</button>
            <button className={`pill ${filter === 'sanitarywares' ? 'is-active' : ''}`} onClick={() => setFilter('sanitarywares')}>SANITARYWARES</button>
            <button className={`pill ${filter === 'studio' ? 'is-active' : ''}`} onClick={() => setFilter('studio')}>STUDIO</button>
            <button className={`pill ${filter === 'accessories' ? 'is-active' : ''}`} onClick={() => setFilter('accessories')}>ACCESSORIES</button>
          </div>

          <div className="variants-list-wrap reveal" style={{ marginTop: '24px' }}>
            <span className="variants-label">Subcategories / Brands:</span>
            <div className="variants-list">
              {DIRECTORY_DATA[filter].subcategories.map((sub, idx) => (
                <a key={idx} href={sub.url} className="variant-tag-link">
                  <span>{sub.name}</span>
                  <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </a>
              ))}
            </div>
          </div>

          <div className="masonry" style={{ marginTop: '36px' }}>
            {filteredCols.map((col, idx) => (
              <div key={idx} className="masonry-item reveal" style={{ opacity: 1, transform: 'none' }}>
                <a href="#" className="masonry-link" onClick={(e) => { e.preventDefault(); setLightboxImg(col.img); }}>
                  <img loading="lazy" src={col.img} alt={col.name} />
                </a>
                <div className="masonry-overlay">
                  <p>{col.category.toUpperCase().replace('-', ' ')}</p>
                  <h4>{col.name}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ LIGHTBOX OVERLAY ============ */}
      {lightboxImg && (
        <div className="lightbox-overlay is-open" id="lightbox" onClick={() => setLightboxImg(null)}>
          <button className="lightbox-close" aria-label="Close" onClick={() => setLightboxImg(null)}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M4 4L20 20M20 4L4 20" stroke="currentColor" strokeWidth="1.6"/></svg>
          </button>
          <img src={lightboxImg} alt="" />
        </div>
      )}
      {/* ============ VARIATING DIRECTORY ============ */}
      <section className="section section--dark variant-directory-section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow eyebrow--dark">PRODUCT DIRECTORY</span>
            <h2>Explore all variants & brands.</h2>
            <p>Select any subcategory or boutique partner to browse our catalog directly.</p>
          </div>
          
          <div className="variant-grid reveal">
            {/* TILES */}
            <div className="variant-column">
              <div className="variant-header">
                <h3>TILES</h3>
                <span className="variant-line"></span>
              </div>
              <div className="variant-list">
                <a href="/products?cat=wall" className="variant-item">
                  <span>Wall Tiles</span>
                  <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </a>
                <a href="/products?cat=4x2" className="variant-item">
                  <span>4x2 Tiles</span>
                  <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </a>
                <a href="/products?cat=large" className="variant-item">
                  <span>Large Tiles</span>
                  <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </a>
                <a href="/products?cat=roof" className="variant-item">
                  <span>Roof</span>
                  <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </a>
                <a href="/products?cat=parking" className="variant-item">
                  <span>Parking</span>
                  <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </a>
                <a href="/products?cat=terracotta" className="variant-item">
                  <span>Terracotta</span>
                  <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </a>
                <a href="/products?cat=picture" className="variant-item">
                  <span>Picture Tiles</span>
                  <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </a>
              </div>
            </div>

            {/* SANITARYWARES */}
            <div className="variant-column">
              <div className="variant-header">
                <h3>SANITARYWARES</h3>
                <span className="variant-line"></span>
              </div>
              <div className="variant-list">
                <a href="/products?brand=jaquar" className="variant-item">
                  <span>Jaquar</span>
                  <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </a>
                <a href="/products?brand=kerovit" className="variant-item">
                  <span>Kerovit</span>
                  <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </a>
                <a href="/products?brand=kohler" className="variant-item">
                  <span>Kohler</span>
                  <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </a>
                <a href="/products?cat=bathtubs" className="variant-item">
                  <span>Bathtubs</span>
                  <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </a>
                <a href="/products?cat=vanities" className="variant-item">
                  <span>Vanities</span>
                  <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </a>
                <a href="/products?cat=bath-accessories" className="variant-item">
                  <span>Bath Accessories</span>
                  <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </a>
                <a href="/products?cat=shower-partitions" className="variant-item">
                  <span>Shower Partitions</span>
                  <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </a>
              </div>
            </div>

            {/* STUDIO */}
            <div className="variant-column">
              <div className="variant-header">
                <h3>STUDIO</h3>
                <span className="variant-line"></span>
              </div>
              <div className="variant-list">
                <a href="/studio/arctec" className="variant-item">
                  <span>Arctec Studior</span>
                  <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </a>
                <a href="/studio/kajaria" className="variant-item">
                  <span>Kajaria</span>
                  <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </a>
                <a href="/studio/itaca" className="variant-item">
                  <span>Itaca</span>
                  <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </a>
                <a href="/studio/motto" className="variant-item">
                  <span>Motto</span>
                  <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </a>
                <a href="/studio/nexion" className="variant-item">
                  <span>Nexion</span>
                  <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </a>
              </div>
            </div>

            {/* ACCESSORIES */}
            <div className="variant-column">
              <div className="variant-header">
                <h3>ACCESSORIES</h3>
                <span className="variant-line"></span>
              </div>
              <div className="variant-list">
                <a href="/products?cat=kitchen-sinks" className="variant-item">
                  <span>Kitchen Sinks</span>
                  <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </a>
                <a href="/products?cat=chimneys-hobs" className="variant-item">
                  <span>Chimneys & Hobs</span>
                  <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </a>
                <a href="/products?cat=interiors" className="variant-item">
                  <span>Interiors</span>
                  <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
