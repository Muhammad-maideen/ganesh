import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  const containerRef = useRef(null)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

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
      setFormData({ name: '', email: '', message: '' })
    }, 2500)
  }

  return (
    <div ref={containerRef}>
      {/* ============ HERO ============ */}
      <section className="page-hero">
        <img className="page-hero-bg" loading="eager" src="/images/featured_leafy_tiles-DIBmDmZg.png" alt="" />
        <div className="page-hero-inner container">
          <nav className="breadcrumb"><a href="/">Home</a><span>/</span><span>Contact</span></nav>
          <span className="eyebrow eyebrow--dark">GET IN TOUCH</span>
          <h1>Let's build something beautiful together.</h1>
          <p>Talk to a design consultant, request a quote, or find your nearest showroom.</p>
        </div>
      </section>

      {/* ============ LAYOUT ============ */}
      <section className="section">
        <div className="container">
          <div className="contact-layout">
            <div className="reveal">
              <h3>Send a Message</h3>
              <form onSubmit={handleSubmit} style={{ marginTop: '24px' }}>
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Project Description</label>
                  <textarea
                    id="message"
                    rows="5"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  ></textarea>
                </div>
                <button type="submit" className="btn btn--brass btn--full" style={{ marginTop: '12px' }}>
                  {submitted ? 'Inquiry Sent ✓' : 'Send Inquiry'}
                </button>
              </form>
            </div>

            <div className="reveal">
              <h3>Our Showrooms</h3>
              <div className="offices-grid" style={{ marginTop: '24px' }}>
                <div className="office-card">
                  <h4>Pondicherry (Head Showroom)</h4>
                  <p>12, Cuddalore Road, Pondicherry, India</p>
                  <p>+91 94990 22070 &middot; pondy@tilehaus.in</p>
                </div>
                <div className="office-card">
                  <h4>Vellore Showroom</h4>
                  <p>45, Katpadi Road, Vellore, Tamil Nadu, India</p>
                  <p>+91 98765 43211 &middot; vellore@tilehaus.in</p>
                </div>
                <div className="office-card">
                  <h4>Ariyalur Showroom</h4>
                  <p>8, Trichy Road, Ariyalur, Tamil Nadu, India</p>
                  <p>+91 98765 43212 &middot; ariyalur@tilehaus.in</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
