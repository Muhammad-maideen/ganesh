import { Link } from 'react-router-dom'

export default function MobileCtaBar() {
  return (
    <nav className="mobile-cta-bar" aria-label="Quick actions">
      <a href="tel:+919876543210">
        <svg viewBox="0 0 24 24" fill="none"><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3-8.7A2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .3 2 .7 3a2 2 0 01-.4 2.1L8 10.3a16 16 0 006 6l1.5-1.5a2 2 0 012.1-.4c1 .4 2 .6 3 .7a2 2 0 011.7 2z" stroke="currentColor" stroke-width="1.4"/></svg>
        Call Now
      </a>
      <a href="https://wa.me/919876543210" className="is-primary" target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" fill="none"><path d="M12 2a10 10 0 00-8.5 15.2L2 22l4.9-1.4A10 10 0 1012 2z" stroke="currentColor" stroke-width="1.4"/></svg>
        WhatsApp
      </a>
      <Link to="/contact">
        <svg viewBox="0 0 24 24" fill="none"><path d="M4 4h16v12H7l-3 3V4z" stroke="currentColor" stroke-width="1.4"/></svg>
        Get Quote
      </Link>
    </nav>
  )
}
