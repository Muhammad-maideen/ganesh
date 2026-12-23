import { Link } from 'react-router-dom'
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi'
import logoWhite from '../assets/ganesh-ceramics logo-white.png'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo-container">
              <img src={logoWhite} alt="Ganesh Ceramics" className="footer-logo" />
            </div>
            <p>Premium tiles & flooring, engineered in India, finished for the world. 15+ years, 150+ dealers, 1M+ homes.</p>
            <div className="footer-contact-info" style={{ marginTop: '20px', fontSize: '13.5px', color: 'var(--stone-400)' }}>
              <div style={{ marginBottom: '10px', color: 'var(--porcelain-dim)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <FiPhone style={{ color: 'var(--orange-brand)', flexShrink: 0, width: '16px', height: '16px' }} />
                <span>+91 94990 22070 / +91 91500 98977</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <FiMail style={{ color: 'var(--orange-brand)', flexShrink: 0, width: '16px', height: '16px' }} />
                <a href="mailto:ganeshtiles@yahoo.co.in" style={{ color: 'var(--stone-400)', transition: 'color 0.2s' }} onMouseOver={(e) => e.target.style.color = 'var(--porcelain)'} onMouseOut={(e) => e.target.style.color = 'var(--stone-400)'}>
                  ganeshtiles@yahoo.co.in
                </a>
              </div>
            </div>
          </div>
          <div>
            <h5>Explore</h5>
            <ul className="footer-links">
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/collections">Collections</Link></li>
              <li><Link to="/projects">Projects</Link></li>
              <li><Link to="/blog">Blog</Link></li>
            </ul>
          </div>
          <div>
            <h5>Company</h5>
            <ul className="footer-links">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/careers">Careers</Link></li>
              <li><Link to="/dealer-locator">Dealer Locator</Link></li>
              <li><Link to="/download-catalogue">Download Catalogue</Link></li>
            </ul>
          </div>
          <div>
            <h5>Our Showrooms</h5>
            <ul className="footer-links" style={{ gap: '0px', display: 'flex', flexDirection: 'column' }}>
              <li style={{ fontSize: '13px', color: 'var(--stone-400)', display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <FiMapPin style={{ color: 'var(--orange-brand)', marginTop: '3px', flexShrink: 0, width: '16px', height: '16px' }} />
                <div>
                  <strong style={{ color: 'var(--porcelain)' }}>Vellore Showroom:</strong><br />
                  No 7/4A, Chennai NH Road, Melvisharam, Ranipet - 632509<br />
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', marginTop: '6px', color: 'var(--porcelain-dim)' }}>
                    <FiPhone style={{ color: 'var(--orange-brand)', width: '12px', height: '12px' }} /> +91 91500 98977
                  </span>
                </div>
              </li>
              <li style={{ fontSize: '13px', color: 'var(--stone-400)', display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <FiMapPin style={{ color: 'var(--orange-brand)', marginTop: '3px', flexShrink: 0, width: '16px', height: '16px' }} />
                <div>
                  <strong style={{ color: 'var(--porcelain)' }}>Pondicherry Showroom:</strong><br />
                  ECR Road, Near Sivaji Statue, Pondicherry<br />
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', marginTop: '6px', color: 'var(--porcelain-dim)' }}>
                    <FiPhone style={{ color: 'var(--orange-brand)', width: '12px', height: '12px' }} /> +91 94990 22070
                  </span>
                </div>
              </li>
              <li style={{ fontSize: '13px', color: 'var(--stone-400)', display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <FiMapPin style={{ color: 'var(--orange-brand)', marginTop: '3px', flexShrink: 0, width: '16px', height: '16px' }} />
                <div>
                  <strong style={{ color: 'var(--porcelain)' }}>Ariyalur Showroom:</strong><br />
                  9/206, Soorakuzhi, Andimadam, Ariyalur - 621801<br />
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', marginTop: '6px', color: 'var(--porcelain-dim)' }}>
                    <FiPhone style={{ color: 'var(--orange-brand)', width: '12px', height: '12px' }} /> +91 70943 36003
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Ganesh Ceramics Pvt. Ltd. All rights reserved.</span>
          <span className="legal-links">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-conditions">Terms & Conditions</Link>
          </span>
        </div>
      </div>
    </footer>
  )
}
