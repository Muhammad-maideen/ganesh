import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logoDark from '../assets/ganesh-ceramics logo-dark.png'
import logoWhite from '../assets/ganesh-ceramics logo-white.png'
import { PRODUCT_DATA } from '../pages/Products'
import StaggeredMenu from './StaggeredMenu'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const location = useLocation()
  const searchInputRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80)
    }
    window.addEventListener('scroll', handleScroll)
    handleScroll() // run once initially
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Reset scroll lock when route changes
  useEffect(() => {
    document.body.style.overflow = ''
  }, [location])

  // Filter products when searchQuery changes
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([])
      return
    }
    const query = searchQuery.toLowerCase().trim()
    const filtered = PRODUCT_DATA.filter(p =>
      p.name.toLowerCase().includes(query)
    ).slice(0, 5)
    setSearchResults(filtered)
  }, [searchQuery])

  // Focus search input when overlay opens
  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      setTimeout(() => {
        searchInputRef.current.focus()
      }, 100)
    } else {
      setSearchQuery('')
      setSearchResults([])
    }
  }, [isSearchOpen])

  // Close search when pathname changes
  useEffect(() => {
    setIsSearchOpen(false)
  }, [location])


  const isCollectionsPage = location.pathname.startsWith('/collections')
  const isDarkHeroPage = location.pathname === '/' || isCollectionsPage
  const headerClass = `header ${isScrolled ? 'is-scrolled' : ''} ${!isDarkHeroPage ? 'header--internal' : ''}`
  const logoSrc = (isScrolled || (isDarkHeroPage && location.pathname !== '/')) ? logoWhite : logoDark

  return (
    <>
      {/* Scroll progress indicator */}
      <div className="scroll-progress" id="scrollProgress" style={{ transformOrigin: 'left', transform: 'scaleX(0)' }}></div>

      <header className={headerClass} id="siteHeader">
        <div className="container">
          <Link to="/" className="logo-container">
            <img src={logoSrc} alt="Ganesh Ceramics" className="header-logo" />
          </Link>

          <nav className="nav-desktop" aria-label="Primary">
            <div className="nav-item">
              <Link to="/" className="nav-link">
                HOME
              </Link>
            </div>

            <div className="nav-item">
              <Link to="/about" className="nav-link">
                ABOUT US
                <svg viewBox="0 0 12 8" fill="none"><path d="M1 1L6 6L11 1" stroke="currentColor" stroke-width="1.5" /></svg>
              </Link>
              <div className="dropdown-menu">
                <Link to="/about">About Us Overview</Link>
                <div className="dropdown-submenu-parent">
                  <div className="submenu-trigger-link">
                    <span>Showrooms</span>
                    <svg viewBox="0 0 8 12" fill="none"><path d="M1.5 1.5L6 6L1.5 10.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" /></svg>
                  </div>
                  <div className="dropdown-submenu">
                    <Link to="/locations/pondicherry">Pondicherry</Link>
                    <Link to="/locations/arcot">Arcot</Link>
                    <Link to="/locations/ariyalur">Ariyalur</Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="nav-item">
              <Link to="/products" className="nav-link">
                TILES
                <svg viewBox="0 0 12 8" fill="none"><path d="M1 1L6 6L11 1" stroke="currentColor" stroke-width="1.5" /></svg>
              </Link>
              <div className="dropdown-menu">
                <Link to="/products?cat=wall">Wall Tiles</Link>
                <Link to="/products?cat=4x2">4x2 Tiles</Link>
                <Link to="/products?cat=large">Large Tiles</Link>
                <Link to="/products?cat=roof">Roof</Link>
                <Link to="/products?cat=parking">Parking</Link>
                <Link to="/products?cat=terracotta">Terracotta</Link>
                <Link to="/products?cat=picture">Picture Tiles</Link>
              </div>
            </div>

            <div className="nav-item">
              <Link to="/products?cat=sanitaryware" className="nav-link">
                SANITARYWARES
                <svg viewBox="0 0 12 8" fill="none"><path d="M1 1L6 6L11 1" stroke="currentColor" stroke-width="1.5" /></svg>
              </Link>
              <div className="dropdown-menu">
                <Link to="/products?brand=jaquar">Jaquar</Link>
                <Link to="/products?brand=kerovit">Kerovit</Link>
                <Link to="/products?brand=kohler">Kohler</Link>
                <Link to="/products?cat=bathtubs">Bathtubs</Link>
                <Link to="/products?cat=vanities">Vanities</Link>
                <Link to="/products?cat=bath-accessories">Bath Accessories</Link>
                <Link to="/products?cat=shower-partitions">Shower Partitions</Link>
              </div>
            </div>

            <div className="nav-item">
              <Link to="/studio" className="nav-link">
                STUDIO
                <svg viewBox="0 0 12 8" fill="none"><path d="M1 1L6 6L11 1" stroke="currentColor" stroke-width="1.5" /></svg>
              </Link>
              <div className="dropdown-menu">
                <Link to="/studio/arctec">Arctec Studior</Link>
                <Link to="/studio/kajaria">Kajaria</Link>
                <Link to="/studio/itaca">Itaca</Link>
                <Link to="/studio/motto">Motto</Link>
                <Link to="/studio/nexion">Nexion</Link>
              </div>
            </div>

            <div className="nav-item">
              <Link to="/accessories" className="nav-link">
                ACCESSORIES
                <svg viewBox="0 0 12 8" fill="none"><path d="M1 1L6 6L11 1" stroke="currentColor" stroke-width="1.5" /></svg>
              </Link>
              <div className="dropdown-menu">
                <Link to="/accessories/kitchen-sinks">Kitchen Sinks</Link>
                <Link to="/accessories/chimneys-hobs">Chimneys & Hobs</Link>
                <Link to="/accessories/interiors">Interiors</Link>
              </div>
            </div>
          </nav>

          <div className="header-actions">
            <button className="icon-btn" aria-label="Search" onClick={() => setIsSearchOpen(prev => !prev)}>
              <svg viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="1.6" /><path d="M21 21L16.5 16.5" stroke="currentColor" stroke-width="1.6" /></svg>
            </button>
            <Link to="/download-catalogue" className="btnx">Download Catalogue</Link>
            <button className="hamburger" id="drawerOpen" aria-label="Open menu" onClick={() => toggleDrawer(true)}>
              <div className="ham-icon"><i></i><i></i><i></i></div>
            </button>
          </div>
        </div>

        {/* Sliding Search Bar Dropdown */}
        <div className={`header-search-bar ${isSearchOpen ? 'is-open' : ''}`}>
          <div className="container search-bar-container">
            <svg className="search-bar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input
              ref={searchInputRef}
              type="text"
              className="search-input"
              placeholder="Search products by name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="search-close-btn" onClick={() => setIsSearchOpen(false)} aria-label="Close search">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>

            {/* Search Results Dropdown */}
            {searchQuery.trim() && (
              <div className="search-results-dropdown">
                {searchResults.length > 0 ? (
                  searchResults.map(product => (
                    <Link
                      key={product.id}
                      to={`/products/${product.id}`}
                      className="search-result-item"
                      onClick={() => {
                        setIsSearchOpen(false)
                        setSearchQuery('')
                      }}
                    >
                      <img src={product.image} alt={product.name} className="search-result-img" />
                      <div className="search-result-info">
                        <span className="search-result-name">{product.name}</span>
                        <span className="search-result-meta">{product.category} &middot; {product.finish}</span>
                      </div>
                    </Link>
                  ))
                ) : (
                  <div className="search-no-results">No products found matching "{searchQuery}"</div>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Staggered Overlay Menu */}
      <StaggeredMenu
        logoUrl={logoWhite}
        isScrolled={isScrolled}
        onSearchClick={() => setIsSearchOpen(prev => !prev)}
      />
    </>
  )
}
