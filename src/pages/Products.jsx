import { useState, useEffect, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const BRANDS = ['Harsha', 'Nitco', 'Simpolo', 'Somany', 'Johnson', 'Kajaria']

const TILE_SIZES = [
  '200 x 200 mm',
  '600 x 300 mm',
  '1600 x 1200 mm',
  '300 x 300 mm',
  '1200 x 600 mm',
  '1200 x 2400 mm',
  '1600 x 800 mm',
  '1800 x 1200 mm',
  '2400 x 800 mm'
]

const PRODUCT_DATA = [
  {
    id: 1,
    name: 'Omega Cotto',
    brand: 'Harsha',
    size: '200 x 200 mm',
    category: 'floor',
    subCategory: 'marble',
    finish: 'Matte Finish',
    image: '/images/cat-wooden-C-IERu9Q.jpg',
    featured: true,
    color: 'brown'
  },
  {
    id: 2,
    name: 'Spectral German Blue',
    brand: 'Harsha',
    size: '200 x 200 mm',
    category: 'floor',
    subCategory: 'marble',
    finish: 'Polished Finish',
    image: '/images/cat-marble-BOIuN1G7.jpg',
    featured: true,
    color: 'blue'
  },
  {
    id: 3,
    name: 'Vintage Copper',
    brand: 'Harsha',
    size: '200 x 200 mm',
    category: 'wall',
    subCategory: 'contemporary',
    finish: 'Carved Ceramic',
    image: '/images/cat-wall-DgJEtjjK.jpg',
    featured: false,
    color: 'orange'
  },
  {
    id: 4,
    name: 'Statuario Royal',
    brand: 'Nitco',
    size: '1200 x 1200 mm',
    category: 'floor',
    subCategory: 'marble',
    finish: 'Satin Finish',
    image: '/images/cat-vitrified-CdpwU5ZU.jpg',
    featured: true,
    color: 'white'
  },
  {
    id: 5,
    name: 'Oakwood Natural',
    brand: 'Simpolo',
    size: '600 x 300 mm',
    category: 'floor',
    subCategory: 'wooden',
    finish: 'Textured Matte',
    image: '/images/cat-outdoor-BOD-jnj9.jpg',
    featured: false,
    color: 'brown'
  },
  {
    id: 6,
    name: 'Quarry Slate Gray',
    brand: 'Somany',
    size: '1600 x 1200 mm',
    category: 'outdoor',
    subCategory: 'stone',
    finish: 'Structured Matte',
    image: '/images/hero-1-CyejdLfP.jpg',
    featured: false,
    color: 'grey'
  },
  {
    id: 7,
    name: 'Terrazzo Pearl',
    brand: 'Johnson',
    size: '300 x 300 mm',
    category: 'bathroom',
    subCategory: 'contemporary',
    finish: 'Satin Finish',
    image: '/images/interactive-process-img-2-ChL3M9LW.jpg',
    featured: false,
    color: 'beige'
  },
  {
    id: 8,
    name: 'Classic Alabaster',
    brand: 'Kajaria',
    size: '1200 x 600 mm',
    category: 'vitrified',
    subCategory: 'marble',
    finish: 'Mirror Polished',
    image: '/images/hero-2-BwjPoCpB.jpg',
    featured: true,
    color: 'white'
  },
  {
    id: 9,
    name: 'Calacatta Platinum',
    brand: 'Nitco',
    size: '1200 x 2400 mm',
    category: 'vitrified',
    subCategory: 'marble',
    finish: 'Glossy Finish',
    image: '/images/interactive-process-img-2-ChL3M9LW.jpg',
    featured: false,
    color: 'white'
  },
  {
    id: 10,
    name: 'Basalt Outdoor Gray',
    brand: 'Simpolo',
    size: '1600 x 800 mm',
    category: 'parking',
    subCategory: 'stone',
    finish: 'Structured Anti-Skid',
    image: '/images/hero-3-C7z4UZT_.jpg',
    featured: false,
    color: 'grey'
  },
  {
    id: 11,
    name: 'Urban Sand Dune',
    brand: 'Somany',
    size: '1800 x 1200 mm',
    category: 'vitrified',
    subCategory: 'marble',
    finish: 'Matte Finish',
    image: '/images/cat-vitrified-CdpwU5ZU.jpg',
    featured: false,
    color: 'beige'
  },
  {
    id: 12,
    name: 'Earthy Clay Terracotta',
    brand: 'Kajaria',
    size: '2400 x 800 mm',
    category: 'terracotta',
    subCategory: 'stone',
    finish: 'Natural Matte',
    image: '/images/interactive-process-img-2-ChL3M9LW.jpg',
    featured: false,
    color: 'orange'
  }
]

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCats, setSelectedCats] = useState([])
  const [selectedBrands, setSelectedBrands] = useState([])
  const [selectedSizes, setSelectedSizes] = useState([])
  const [showMobileFilters, setShowMobileFilters] = useState(false)
  const containerRef = useRef(null)

  // Sync category state with search parameters (from header links)
  useEffect(() => {
    const catParam = searchParams.get('cat')
    if (catParam) {
      setSelectedCats([catParam])
    } else {
      setSelectedCats([])
    }
  }, [searchParams])

  useEffect(() => {
    // GSAP Scroll reveals on grid loading
    const ctx = gsap.context(() => {
      gsap.to('.product-grid .reveal', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.05,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.product-grid',
          start: 'top 90%'
        }
      })
    }, containerRef)
    return () => ctx.revert()
  }, [])


  const resetFilters = () => {
    setSelectedCats([])
    setSelectedBrands([])
    setSelectedSizes([])
    setSearchQuery('')
    searchParams.delete('cat')
    setSearchParams(searchParams)
  }

  const toggleBrand = (brand) => {
    if (selectedBrands.includes(brand)) {
      setSelectedBrands(selectedBrands.filter(b => b !== brand))
    } else {
      setSelectedBrands([...selectedBrands, brand])
    }
  }

  const toggleSize = (size) => {
    if (selectedSizes.includes(size)) {
      setSelectedSizes(selectedSizes.filter(s => s !== size))
    } else {
      setSelectedSizes([...selectedSizes, size])
    }
  }

  // Filter logic
  const filteredProducts = PRODUCT_DATA.filter(prod => {
    const matchesSearch = searchQuery === '' || 
      prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.finish.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.size.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesCategory = selectedCats.length === 0 ||
      selectedCats.includes(prod.category) ||
      selectedCats.includes(prod.subCategory)

    const matchesBrand = selectedBrands.length === 0 ||
      selectedBrands.includes(prod.brand)

    const matchesSize = selectedSizes.length === 0 ||
      selectedSizes.includes(prod.size)

    return matchesSearch && matchesCategory && matchesBrand && matchesSize
  })

  const renderFilterWidgets = () => (
    <>
      <div className="filter-widget">
        <h4 className="filter-title">Search</h4>
        <div className="search-inline" style={{ width: '100%', marginTop: '8px' }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.6" /><path d="M21 21L16.5 16.5" stroke="currentColor" stroke-width="1.6" /></svg>
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="filter-widget">
        <h4 className="filter-title">Brands</h4>
        <div className="filter-list">
          {BRANDS.map(brand => {
            const isActive = selectedBrands.includes(brand)
            return (
              <button
                key={brand}
                className={`filter-link-btn ${isActive ? 'is-active' : ''}`}
                onClick={() => toggleBrand(brand)}
              >
                <span>{brand}</span>
                {isActive && <span className="checkmark">✓</span>}
              </button>
            )
          })}
        </div>
      </div>

      <div className="filter-widget">
        <h4 className="filter-title">Tile Size</h4>
        <div className="filter-list">
          {TILE_SIZES.map(size => {
            const isActive = selectedSizes.includes(size)
            return (
              <button
                key={size}
                className={`filter-link-btn ${isActive ? 'is-active' : ''}`}
                onClick={() => toggleSize(size)}
              >
                <span>{size}</span>
                {isActive && <span className="checkmark">✓</span>}
              </button>
            )
          })}
        </div>
      </div>

      {(selectedCats.length > 0 || selectedBrands.length > 0 || selectedSizes.length > 0 || searchQuery !== '') && (
        <button className="btn btn--primary btn--sm btn--full" onClick={resetFilters} style={{ marginTop: '20px' }}>
          Clear Filters
        </button>
      )}
    </>
  )

  return (
    <div ref={containerRef}>
      {/* ============ HERO ============ */}
      <section className="page-hero">
        <img className="page-hero-bg" loading="eager" src="/images/hero-1-CyejdLfP.jpg" alt="" />
        <div className="page-hero-inner container">
          <nav className="breadcrumb"><Link to="/">Home</Link><span>/</span><span>Products</span></nav>
          <span className="eyebrow eyebrow--dark">SURFACES CATALOGUE</span>
          <h1>Engineered for durability. Sized for impact.</h1>
          <p>Filter by brand, dimensions, or layout to find your exact specification.</p>
        </div>
      </section>

      {/* ============ LAYOUT ============ */}
      <section className="section">
        <div className="container">
          <div className="products-layout">
            {/* Sidebar filter */}
            <aside className="filters-sidebar">
              {renderFilterWidgets()}
            </aside>

            {/* Products grid */}
            <div style={{ flex: 1 }}>
              <div className="products-toolbar">
                <p className="result-count">
                  Showing {filteredProducts.length} of {PRODUCT_DATA.length} products
                </p>
                <button className="mobile-filter-trigger" onClick={() => setShowMobileFilters(true)}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M4 6h16M7 12h10M10 18h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
                  Filters {selectedCats.length + selectedBrands.length + selectedSizes.length > 0 ? `(${selectedCats.length + selectedBrands.length + selectedSizes.length})` : ''}
                </button>
              </div>

              {filteredProducts.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px 20px', border: '1px dashed var(--line-dark)', borderRadius: '12px' }}>
                  <h4>No products match your criteria.</h4>
                  <button className="btn btn--brass btn--sm" onClick={resetFilters} style={{ marginTop: '16px' }}>
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="product-grid">
                  {filteredProducts.map(product => (
                    <Link key={product.id} className="product-card reveal" to={`/products/${product.id}`} style={{ opacity: 1, transform: 'none' }}>
                      <div className="product-media">
                        <img loading="lazy" src={product.image} alt={product.name} />
                        <div className="product-overlay">
                          <span className="view-details-tag">View Product</span>
                        </div>
                      </div>
                      <div className="product-info">
                        <span className="product-category-tag">{product.category} &middot; {product.finish}</span>
                        <h3>{product.name}</h3>
                        <div className="product-metadata">
                          <span className="product-meta-item">
                            <span className="label">Brand:</span> <span className="value">{product.brand}</span>
                          </span>
                          <span className="meta-sep">|</span>
                          <span className="product-meta-item">
                            <span className="label">Size:</span> <span className="value">{product.size}</span>
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Filters Drawer Overlay */}
      <div className={`filters-drawer-overlay ${showMobileFilters ? 'is-open' : ''}`} onClick={() => setShowMobileFilters(false)}>
        <aside className="filters-drawer" onClick={(e) => e.stopPropagation()}>
          <div className="drawer-header">
            <h4>Filters</h4>
            <button className="drawer-close" onClick={() => setShowMobileFilters(false)}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M4 4L20 20M20 4L4 20" stroke="currentColor" strokeWidth="1.8"/></svg>
            </button>
          </div>
          <div className="drawer-content">
            {renderFilterWidgets()}
          </div>
          <div className="drawer-footer">
            <button className="btn btn--brass btn--full" onClick={() => setShowMobileFilters(false)}>
              Show {filteredProducts.length} Results
            </button>
          </div>
        </aside>
      </div>
    </div>
  )
}
export { PRODUCT_DATA }
