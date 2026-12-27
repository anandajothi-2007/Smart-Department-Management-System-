import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { FaChevronDown, FaBars, FaTimes } from 'react-icons/fa'
import './Navbar.css'

const clubs = [
  { label: 'VYRA – Communication Club', to: '/clubs/vyra' },
  { label: 'ASTRA – Technical Events Club', to: '/clubs/astra' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [clubsOpen, setClubsOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
    setClubsOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    return () => document.body.classList.remove('menu-open')
  }, [menuOpen])

  return (
    <>
      <header className="top-header">
        <NavLink className="brand" to="/" aria-label="RIT AIML Home">
          <img
            className="brand-logo"
            src="https://www.ritrjpm.ac.in/ritlogo.png"
            alt="Ramco Institute of Technology logo"
          />
          <span className="brand-copy">
            <strong>RAMCO INSTITUTE OF TECHNOLOGY</strong>
            <span>Department of Computer Science and Engineering (AI &amp; ML)</span>
          </span>
        </NavLink>
        <NavLink className="header-login" to="/login">
          Login
        </NavLink>
      </header>

      <nav className="main-navbar" aria-label="Main navigation">
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
        <div className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}>
          <NavLink end to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/announcements">Announcement</NavLink>
          <NavLink to="/associations">Associations</NavLink>
          <div
            className="nav-dropdown"
            onMouseEnter={() => setClubsOpen(true)}
            onMouseLeave={() => setClubsOpen(false)}
          >
            <button
              type="button"
              className="dropdown-trigger"
              aria-expanded={clubsOpen}
              onClick={() => setClubsOpen((open) => !open)}
            >
              <NavLink to="/clubs" onClick={(event) => event.stopPropagation()}>
                Clubs
              </NavLink>
              <FaChevronDown aria-hidden="true" />
            </button>
            {clubsOpen && (
              <div className="dropdown-menu">
                {clubs.map((club) => (
                  <NavLink key={club.to} to={club.to}>
                    {club.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
          <NavLink to="/team">Our Team</NavLink>
          <NavLink to="/events">Upcoming Events</NavLink>
          <NavLink to="/faculty">Faculties</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>
      </nav>
    </>
  )
}
