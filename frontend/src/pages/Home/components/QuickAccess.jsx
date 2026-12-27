import { FaExternalLinkAlt, FaGlobeAmericas, FaLaptopCode, FaChalkboardTeacher } from 'react-icons/fa'
import './QuickAccess.css'

const portals = [
  { title: 'RIT Official Website', href: 'https://www.ritrjpm.ac.in/', icon: FaGlobeAmericas },
  { title: 'ERP', href: 'https://ritrjpm.edu.in/', icon: FaLaptopCode },
  { title: 'RIT Canvas', href: 'https://www.ritcanvas.in/', icon: FaChalkboardTeacher },
]

export default function QuickAccess() {
  return (
    <section className="quick-access home-section" id="quick-access">
      <div className="section-heading">
        <h2>Quick Access Portals</h2>
      </div>
      <div className="portal-grid">
        {portals.map(({ title, href, icon: Icon }) => (
          <a key={title} className="portal-card" href={href} target="_blank" rel="noreferrer">
            <Icon className="portal-icon" aria-hidden="true" />
            <span>{title}</span>
            <FaExternalLinkAlt className="external-icon" aria-label="Opens in a new tab" />
          </a>
        ))}
      </div>
    </section>
  )
}
