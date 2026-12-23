import { useState, useEffect, useRef } from 'react'
import { useParams, Link } from 'react-router-dom'
import { PRODUCT_DATA } from './Products'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ProductDetails() {
  const { id } = useParams()
  const product = PRODUCT_DATA.find(p => p.id === parseInt(id))

  const [activeImg, setActiveImg] = useState('')
  const [activeSize, setActiveSize] = useState('800x800mm')
  const [activeFinish, setActiveFinish] = useState('Glossy')
  const [activeTab, setActiveTab] = useState('pd-specs')
  const [screenshotStatus, setScreenshotStatus] = useState('idle')
  const containerRef = useRef(null)

  useEffect(() => {
    if (product) {
      setActiveImg(product.image)
    }
  }, [product])

  const handleScreenshot = async (e) => {
    e.preventDefault()
    e.stopPropagation()

    if (screenshotStatus !== 'idle') return

    setScreenshotStatus('loading')

    const tryDownload = async (url) => {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Accept': 'image/*'
        }
      })
      if (!response.ok) throw new Error('Fetch failed')
      const blob = await response.blob()
      const blobUrl = window.URL.createObjectURL(blob)

      const link = document.createElement('a')
      link.href = blobUrl
      const extension = activeImg.split('.').pop().split(/[?#]/)[0] || 'jpg'
      const fileName = `${product.name.replace(/\s+/g, '-').toLowerCase()}-screenshot.${extension}`
      link.download = fileName
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(blobUrl)
    }

    try {
      // Method 1: Direct fetch (for same-origin or CORS-supporting servers)
      await tryDownload(activeImg)
      setScreenshotStatus('success')
    } catch (err) {
      console.warn('Direct download failed, trying via corsproxy.io:', err)
      try {
        // Method 2: CORS proxy (general bypass)
        const proxyUrl = `https://corsproxy.io/?url=${encodeURIComponent(activeImg)}`
        await tryDownload(proxyUrl)
        setScreenshotStatus('success')
      } catch (proxyErr) {
        console.warn('corsproxy.io failed, trying via weserv.nl image proxy:', proxyErr)
        try {
          // Method 3: Special image proxy (dedicated image delivery cache)
          const imageProxyUrl = `https://images.weserv.nl/?url=${encodeURIComponent(activeImg)}`
          await tryDownload(imageProxyUrl)
          setScreenshotStatus('success')
        } catch (imgProxyErr) {
          console.error('All proxies failed, falling back to opening in a new tab:', imgProxyErr)
          
          // Method 4: Absolute backup (opens image in a new tab)
          const link = document.createElement('a')
          link.href = activeImg
          link.target = '_blank'
          link.rel = 'noopener noreferrer'
          document.body.appendChild(link)
          link.click()
          document.body.removeChild(link)
          setScreenshotStatus('success')
        }
      }
    } finally {
      setTimeout(() => {
        setScreenshotStatus('idle')
      }, 2000)
    }
  }

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.reveal', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.pd-layout',
          start: 'top 90%'
        }
      })

      gsap.to('.blog-grid .reveal', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.07,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.blog-grid',
          start: 'top 90%'
        }
      })
    }, containerRef)
    return () => ctx.revert()
  }, [id])

  if (!product) {
    return (
      <div className="container" style={{ padding: '160px 20px', textAlign: 'center' }}>
        <h2>Product not found</h2>
        <p style={{ marginTop: '16px', color: 'var(--stone-400)' }}>The product you are looking for does not exist or has been removed.</p>
        <Link to="/products" className="btn btn--brass btn--sm" style={{ marginTop: '24px' }}>Back to Products</Link>
      </div>
    )
  }

  // Get related products (same category or finish)
  const relatedProducts = PRODUCT_DATA.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3)

  // Generate thumbnail set (use the main product image and some other similar ones)
  const thumbs = [
    product.image,
    '/images/cat-wall-DgJEtjjK.jpg',
    '/images/cat-marble-BOIuN1G7.jpg',
    '/images/cat-wall-DgJEtjjK.jpg'
  ]

  return (
    <div ref={containerRef}>
      <section className="section" style={{ paddingTop: '130px' }}>
        <div className="container">
          <nav className="breadcrumb" style={{ marginBottom: '28px', color: 'var(--stone-400)' }}>
            <Link to="/">Home</Link>
            <span style={{ color: 'var(--stone-400)' }}>/</span>
            <Link to="/products">Products</Link>
            <span style={{ color: 'var(--stone-400)' }}>/</span>
            <span style={{ color: 'var(--brass)' }}>{product.name}</span>
          </nav>

          <div className="pd-layout">
            <div className="reveal">
              <div className="pd-main-image" id="pdMainImage">
                <img src={activeImg} alt={product.name} />
                <button
                  className={`pd-screenshot-btn ${screenshotStatus === 'loading' ? 'is-loading' : ''} ${screenshotStatus === 'success' ? 'is-success' : ''}`}
                  onClick={handleScreenshot}
                  title="Download Product Image"
                >
                  {screenshotStatus === 'idle' && (
                    <>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                        <circle cx="12" cy="13" r="4" />
                      </svg>
                      <span>Take Screenshot</span>
                    </>
                  )}
                  {screenshotStatus === 'loading' && (
                    <>
                      <svg className="spinner" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="12" y1="2" x2="12" y2="6" />
                        <line x1="12" y1="18" x2="12" y2="22" />
                        <line x1="4.93" y1="4.93" x2="7.76" y2="7.76" />
                        <line x1="16.24" y1="16.24" x2="19.07" y2="19.07" />
                        <line x1="2" y1="12" x2="6" y2="12" />
                        <line x1="18" y1="12" x2="22" y2="12" />
                        <line x1="4.93" y1="19.07" x2="7.76" y2="16.24" />
                        <line x1="16.24" y1="7.76" x2="19.07" y2="4.93" />
                      </svg>
                      <span>Downloading...</span>
                    </>
                  )}
                  {screenshotStatus === 'success' && (
                    <>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span>Downloaded!</span>
                    </>
                  )}
                </button>
              </div>
              <div className="pd-thumbs">
                {thumbs.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    className={activeImg === img ? 'is-active' : ''}
                    onClick={() => setActiveImg(img)}
                    alt=""
                  />
                ))}
              </div>
            </div>

            <div className="pd-info reveal">
              <span className="cat">{product.finish}</span>
              <h1>{product.name}</h1>
              <p className="pd-price">₹145 <span>/ sq.ft &middot; inclusive of taxes</span></p>
              <p className="pd-desc">Full-body vitrified marble-finish tile with deep gold veining on a soft white base. Rectified edges for near-invisible grout lines. Rated for high-traffic residential and hospitality floors.</p>

              <div className="pd-option-group">
                <label>Size</label>
                <div className="size-pills">
                  <span className={`size-pill ${activeSize === '600x600mm' ? 'is-active' : ''}`} onClick={() => setActiveSize('600x600mm')}>600x600mm</span>
                  <span className={`size-pill ${activeSize === '800x800mm' ? 'is-active' : ''}`} onClick={() => setActiveSize('800x800mm')}>800x800mm</span>
                  <span className={`size-pill ${activeSize === '600x1200mm' ? 'is-active' : ''}`} onClick={() => setActiveSize('600x1200mm')}>600x1200mm</span>
                </div>
              </div>

              <div className="pd-option-group">
                <label>Finish</label>
                <div className="size-pills">
                  <span className={`size-pill ${activeFinish === 'Glossy' ? 'is-active' : ''}`} onClick={() => setActiveFinish('Glossy')}>Glossy</span>
                  <span className={`size-pill ${activeFinish === 'Matte' ? 'is-active' : ''}`} onClick={() => setActiveFinish('Matte')}>Matte</span>
                  <span className={`size-pill ${activeFinish === 'Satin' ? 'is-active' : ''}`} onClick={() => setActiveFinish('Satin')}>Satin</span>
                </div>
              </div>

              <div className="pd-actions">
                <Link to="/contact" className="btn btn--brass">Get Quote</Link>
                <Link to="/download-catalogue" className="btn btn--ghost">Download Catalogue (PDF)</Link>
                <a href="#" className="btn btn--outline" style={{ borderColor: 'var(--line-dark)', color: 'var(--stone-900)' }}>WhatsApp Inquiry</a>
              </div>

              <div className="share-row">
                <a href="#" aria-label="Share on Facebook"><svg viewBox="0 0 24 24" fill="none"><path d="M14 9h3V6h-3c-2 0-3 1.3-3 3v2H9v3h2v6h3v-6h3l1-3h-4V9c0-.5.2-1 1-1z" stroke="currentColor" stroke-width="1.2" /></svg></a>
                <a href="#" aria-label="Share on Pinterest"><svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.3" /></svg></a>
                <a href="#" aria-label="Share via WhatsApp"><svg viewBox="0 0 24 24" fill="none"><path d="M12 2a10 10 0 00-8.5 15.2L2 22l4.9-1.4A10 10 0 1012 2z" stroke="currentColor" stroke-width="1.3" /></svg></a>
              </div>
            </div>
          </div>

          <div className="pd-tabs" style={{ marginTop: '64px' }}>
            <div className="tab-btns">
              <button className={`tab-btn ${activeTab === 'pd-specs' ? 'is-active' : ''}`} onClick={() => setActiveTab('pd-specs')}>Specifications</button>
              <button className={`tab-btn ${activeTab === 'pd-reviews' ? 'is-active' : ''}`} onClick={() => setActiveTab('pd-reviews')}>Reviews (48)</button>
              <button className={`tab-btn ${activeTab === 'pd-faq' ? 'is-active' : ''}`} onClick={() => setActiveTab('pd-faq')}>FAQs</button>
            </div>

            <div id="pd-specs" className={`tab-panel ${activeTab === 'pd-specs' ? 'is-open is-active' : ''}`}>
              <table className="spec-table">
                <tbody>
                  <tr><td>Material</td><td>Full-body vitrified porcelain</td></tr>
                  <tr><td>Water Absorption</td><td>&lt; 0.08%</td></tr>
                  <tr><td>Thickness</td><td>9mm ± 0.3mm</td></tr>
                  <tr><td>PEI Rating</td><td>Class 4 (heavy residential/light commercial)</td></tr>
                  <tr><td>Slip Resistance</td><td>R9</td></tr>
                  <tr><td>Warranty</td><td>10 years surface warranty</td></tr>
                </tbody>
              </table>
            </div>

            <div id="pd-reviews" className={`tab-panel ${activeTab === 'pd-reviews' ? 'is-open is-active' : ''}`}>
              <div className="review-item">
                <div className="testi-stars">★★★★★</div>
                <p style={{ marginTop: '8px', fontSize: '14px' }}>Matched perfectly across 6 boxes — zero shade variation. Highly recommend for large floor areas. — Sanjay K.</p>
              </div>
            </div>

            <div id="pd-faq" className={`tab-panel ${activeTab === 'pd-faq' ? 'is-open is-active' : ''}`}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div>
                  <h4 style={{ fontSize: '15px', color: 'var(--stone-900)' }}>Can this tile be used in outdoor bathrooms?</h4>
                  <p style={{ marginTop: '6px', fontSize: '14px', color: 'var(--stone-600)' }}>Yes, as long as an anti-slip variant is chosen for floor application.</p>
                </div>
                <div>
                  <h4 style={{ fontSize: '15px', color: 'var(--stone-900)' }}>Do you ship samples before ordering?</h4>
                  <p style={{ marginTop: '6px', fontSize: '14px', color: 'var(--stone-600)' }}>Yes, contact our sales consultants or find your nearest showroom to request physical samples.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="grout"></div>

      {/* ============ RELATED PRODUCTS ============ */}
      {relatedProducts.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head reveal"><span class="eyebrow">CURATED</span><h2>Related Products</h2></div>
            <div className="blog-grid" style={{ marginTop: '36px' }}>
              {relatedProducts.map(prod => (
                <Link key={prod.id} className="blog-card reveal" to={`/products/${prod.id}`}>
                  <img loading="lazy" src={prod.image} alt={prod.name} />
                  <div className="blog-card-body">
                    <span className="blog-date">{prod.finish}</span>
                    <h4>{prod.name}</h4>
                    <span className="blog-link">View Details</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
