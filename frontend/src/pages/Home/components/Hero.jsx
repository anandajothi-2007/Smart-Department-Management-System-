import { Link } from 'react-router-dom'
import { FaArrowDown } from 'react-icons/fa'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero-section" aria-label="Department introduction">
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="hero-kicker">RAMCO INSTITUTE OF TECHNOLOGY</p>
        <h1>Department of Computer Science and Engineering – <span>Artificial Intelligence and Machine Learning</span></h1>
        <blockquote>“Empowering Minds, Innovating Futures, Transforming Society Through Technology.”</blockquote>
        <div className="hero-actions">
          <Link className="hero-button hero-button-primary" to="/about">Explore</Link>
          <a className="hero-button hero-button-secondary" href="tel:+919994359938">Admission Enquire</a>
        </div>
      </div>
      <a className="scroll-indicator" href="#quick-access" aria-label="Scroll to quick access portals">
        <span>Scroll</span>
        <FaArrowDown />
      </a>
    </section>
  )
}
