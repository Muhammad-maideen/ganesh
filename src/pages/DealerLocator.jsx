import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const DEALERS = [
  {
    name: 'Ganesh Ceramic - Pondicherry (Head Office)',
    address: '12, Cuddalore Road, Pondicherry, 605001',
    phone: '+91 94990 22070',
    state: 'pondicherry'
  },
  {
    name: 'Ganesh Ceramic - Katpadi Showroom',
    address: '45, Katpadi Road, Vellore, Tamil Nadu, 632006',
    phone: '+91 98765 43211',
    state: 'tamil-nadu'
  },
  {
    name: 'Ganesh Ceramic - Ariyalur Branch',
    address: '8, Trichy Road, Ariyalur, Tamil Nadu, 621704',
    phone: '+91 98765 43212',
    state: 'tamil-nadu'
  },
  {
    name: 'TileHaus Factory Showroom - Morbi',
    address: 'National Highway 8-A, Morbi, Gujarat, 363642',
    phone: '+91 98765 43213',
    state: 'gujarat'
  }
]

export default function DealerLocator() {
  const [selectedState, setSelectedState] = useState('all')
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

  const filteredDealers = DEALERS.filter(dealer => selectedState === 'all' || dealer.state === selectedState)

  return (
    <div ref={containerRef}>
      {/* ============ HERO ============ */}
      <section className="page-hero">
        <img className="page-hero-bg" loading="eager" src="/images/cat-marble-BOIuN1G7.jpg" alt="" />
        <div className="page-hero-inner container">
          <nav className="breadcrumb"><a href="/">Home</a><span>/</span><span>Dealer Locator</span></nav>
          <span className="eyebrow eyebrow--dark">FIND A DEALER</span>
          <h1>150+ showrooms, one quality standard.</h1>
          <p>Search by city or state to find your nearest authorized TileHaus dealer.</p>
        </div>
      </section>

      {/* ============ FILTER & GRID ============ */}
      <section className="section">
        <div className="container">
          <div className="filter-widget" style={{ maxWidth: '320px', marginBottom: '36px' }}>
            <label htmlFor="dealerStateFilter" style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: 'var(--stone-400)' }}>Filter by State / Region</label>
            <select
              id="dealerStateFilter"
              style={{ width: '100%', padding: '12px', border: '1px solid var(--line-dark)', background: 'transparent', outline: 'none' }}
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
            >
              <option value="all">All States</option>
              <option value="pondicherry">Pondicherry</option>
              <option value="tamil-nadu">Tamil Nadu</option>
              <option value="gujarat">Gujarat</option>
            </select>
          </div>

          <div className="dealer-list">
            {filteredDealers.length === 0 ? (
              <p>No dealers found for this state.</p>
            ) : (
              filteredDealers.map((dealer, idx) => (
                <div key={idx} className="dealer-card reveal" style={{ opacity: 1, transform: 'none' }}>
                  <h4>{dealer.name}</h4>
                  <p style={{ marginTop: '8px', color: 'var(--stone-600)' }}>{dealer.address}</p>
                  <p style={{ marginTop: '12px', fontWeight: 'bold' }}>Phone: {dealer.phone}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
