import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Careers() {
  const containerRef = useRef(null)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', role: 'Production Supervisor' })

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

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', role: 'Production Supervisor' })
    }, 2500)
  }

  return (
    <div ref={containerRef}>
      {/* ============ HERO ============ */}
      <section className="page-hero">
        <img className="page-hero-bg" loading="eager" src="/images/interactive-process-img-4-CpBoqHgj.jpg" alt="" />
        <div className="page-hero-inner container">
          <nav className="breadcrumb"><a href="/">Home</a><span>/</span><span>Careers</span></nav>
          <span className="eyebrow eyebrow--dark">CAREERS</span>
          <h1>Build the surfaces India walks on.</h1>
          <p>150+ open roles across manufacturing, design and dealer relations.</p>
        </div>
      </section>

      {/* ============ OPEN POSITIONS ============ */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">OPEN POSITIONS</span>
            <h2>Current openings</h2>
          </div>
          <div className="job-card reveal">
            <div>
              <h4>Production Supervisor — Vitrified Line</h4>
              <div className="job-meta"><span>Morbi, Gujarat</span><span>Full-time</span><span>5+ yrs exp</span></div>
            </div>
            <a href="#applyForm" className="btn btn--ghost btn--sm">Apply</a>
          </div>
          <div className="job-card reveal">
            <div>
              <h4>Showroom Design Consultant</h4>
              <div className="job-meta"><span>Chennai</span><span>Full-time</span><span>2+ yrs exp</span></div>
            </div>
            <a href="#applyForm" className="btn btn--ghost btn--sm">Apply</a>
          </div>
          <div className="job-card reveal">
            <div>
              <h4>Dealer Relations Manager — South India</h4>
              <div className="job-meta"><span>Bengaluru</span><span>Full-time</span><span>4+ yrs exp</span></div>
            </div>
            <a href="#applyForm" className="btn btn--ghost btn--sm">Apply</a>
          </div>
          <div className="job-card reveal">
            <div>
              <h4>Frontend Developer — Digital Team</h4>
              <div className="job-meta"><span>Remote (India)</span><span>Full-time</span><span>3+ yrs exp</span></div>
            </div>
            <a href="#applyForm" className="btn btn--ghost btn--sm">Apply</a>
          </div>
        </div>
      </section>

      <div className="grout"></div>

      {/* ============ BENEFITS ============ */}
      <section className="section section--dark">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow eyebrow--dark">BENEFITS</span>
            <h2>Why people stay a decade.</h2>
          </div>
          <div className="benefits-grid">
            <div className="benefit-card reveal" style={{ borderColor: 'var(--line)' }}>
              <h4 style={{ color: 'var(--porcelain)' }}>Health Cover</h4>
              <p style={{ color: 'var(--stone-400)' }}>Full family floater insurance from day one.</p>
            </div>
            <div className="benefit-card reveal" style={{ borderColor: 'var(--line)' }}>
              <h4 style={{ color: 'var(--porcelain)' }}>Skill Grants</h4>
              <p style={{ color: 'var(--stone-400)' }}>Annual budget for certifications and courses.</p>
            </div>
            <div className="benefit-card reveal" style={{ borderColor: 'var(--line)' }}>
              <h4 style={{ color: 'var(--porcelain)' }}>Relocation Support</h4>
              <p style={{ color: 'var(--stone-400)' }}>Full assistance for factory-floor roles in Morbi.</p>
            </div>
            <div className="benefit-card reveal" style={{ borderColor: 'var(--line)' }}>
              <h4 style={{ color: 'var(--porcelain)' }}>Profit Share</h4>
              <p style={{ color: 'var(--stone-400)' }}>Annual bonus tied to plant-level performance.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="grout"></div>

      {/* ============ TESTIMONIAL ============ */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">EMPLOYEE STORIES</span>
            <h2>In their own words</h2>
          </div>
          <div className="testi-card reveal" style={{ maxWidth: '640px' }}>
            <p className="testi-quote">"I joined as a line operator in 2011 and now run the vitrified plant. TileHaus actually invests in people who show up."</p>
            <div className="testi-person">
              <div className="testi-avatar">
                <img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23d6d3d1'><circle cx='12' cy='8' r='4'/><path d='M12 14c-6.1 0-8 4-8 4v2h16v-2s-1.9-4-8-4z'/></svg>" alt="" />
              </div>
              <div>
                <div className="testi-name">Vikram Solanki</div>
                <div className="testi-role">Plant Manager, 13 years at TileHaus</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="grout"></div>

      {/* ============ FORM ============ */}
      <section className="section" id="applyForm">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">APPLY NOW</span>
            <h2>Send us your resume</h2>
          </div>
          <form style={{ maxWidth: '520px', marginTop: '36px' }} onSubmit={handleSubmit} className="reveal">
            <div className="form-group">
              <label htmlFor="job-name">Full Name</label>
              <input
                type="text"
                id="job-name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label htmlFor="job-email">Email Address</label>
              <input
                type="email"
                id="job-email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label htmlFor="job-role">Target Position</label>
              <select
                id="job-role"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              >
                <option>Production Supervisor — Vitrified Line</option>
                <option>Showroom Design Consultant</option>
                <option>Dealer Relations Manager — South India</option>
                <option>Frontend Developer — Digital Team</option>
              </select>
            </div>
            <button type="submit" className="btn btn--brass btn--full" style={{ marginTop: '16px' }}>
              {submitted ? 'Application Sent ✓' : 'Submit Application'}
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
