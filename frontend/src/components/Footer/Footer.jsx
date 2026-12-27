import { FaArrowUp, FaCode, FaArrowRight, FaMapMarkerAlt, FaLinkedin, FaInstagram, FaGithub } from 'react-icons/fa'
import { FaLocationDot } from 'react-icons/fa6'
import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="site-footer" id="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <img src="https://www.ritrjpm.ac.in/ritlogo.png" alt="RIT logo" />
          <h2>RAMCO INSTITUTE OF TECHNOLOGY</h2>
          <h3>Department of CSE (AI &amp; ML)</h3>
          <p>
            Empowering students through quality education, practical innovation,
            responsible engineering, and emerging technologies.
          </p>
        </div>

        <div className="footer-column">
          <h3>Quick Links</h3>
          <Link to="/about">About</Link>
          <Link to="/announcements">Announcements</Link>
          <Link to="/associations">Associations</Link>
          <Link to="/clubs">Clubs</Link>
          <Link to="/team">Our Team</Link>
        </div>

        <div className="footer-column">
          <h3>Academic Links</h3>
          <Link to="/events">Upcoming Events</Link>
          <Link to="/faculty">Faculty</Link>
          <a href="https://ritrjpm.edu.in/" target="_blank" rel="noreferrer">ERP</a>
          <a href="https://www.ritcanvas.in/" target="_blank" rel="noreferrer">RIT Canvas</a>
        </div>

        <div className="footer-column contact-column">
          <h3>Contact Information</h3>
          <p>Department Room: A1I05</p>
          <a href="tel:+914563233400">04563 233400</a>
          <a href="tel:+917339673401">+91 73396 73401</a>
          <a href="mailto:rit@ritrjpm.ac.in">rit@ritrjpm.ac.in</a>
          <div className="social-links" aria-label="Social media links">
            <a href="https://www.linkedin.com/in/artificial-intelligence-and-machine-learning-a7aa99449" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
            <a href="https://github.com/Ramco-Institute-of-Technology" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
            <a href="https://www.instagram.com/rit_aiml_rjpm/" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
          </div>
        </div>
      </div>

      <section className="location-section">
        <FaLocationDot aria-hidden="true" />
        <p>Ayyanar Kovil Road, North Venganallur Village, Rajapalayam, Virudhunagar District, Tamil Nadu – 626117.</p>
        <a
          href="https://www.google.com/maps/dir//Ayyanar+Kovil+Rd,+Venganallur,+Rajapalayam,+Vadakku+Venganallur,+Tamil+Nadu+626117"
          target="_blank"
          rel="noreferrer"
          className="map-button"
        >
          <FaMapMarkerAlt /> View on Map
        </a>
      </section>

      <div className="developer-row">
        <p>Plot Twist: We Built It.</p>
        <Link className="developer-button" to="/">
          <FaCode />
          <span>Code Has Its Creators</span>
          <FaArrowRight />
        </Link>
      </div>

      <div className="copyright-row">
        <p>© {new Date().getFullYear()} Ramco Institute of Technology. All rights reserved.</p>
        <button type="button" className="back-to-top" onClick={scrollTop} aria-label="Back to top">
          <FaArrowUp />
        </button>
      </div>
    </footer>
  )
}
