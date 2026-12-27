import { useState } from 'react'
import { missionItems, peos, programOutcomes, knowledgeProfile, psos } from '../../data/aboutData'
import './About.css'

export default function About() {
  const [openPos, setOpenPos] = useState([])
  const [openWks, setOpenWks] = useState([])

  const toggle = (id, setter, current) => {
    setter(current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  }

  return (
    <div className="about-page">
      <header className="about-hero">
        <div className="about-hero-content">
          <p>Department Profile</p>
          <h1>About the Department</h1>
        </div>
      </header>

      <nav className="about-section-nav" aria-label="About page sections">
        <a href="#mission">Mission</a>
        <a href="#vision">Vision</a>
        <a href="#peos">PEOs</a>
        <a href="#pos">POs</a>
        <a href="#wk">WK1–WK9</a>
        <a href="#psos">PSOs</a>
      </nav>

      <section id="mission" className="about-section mission-section">
        <div className="about-heading"><p>01</p><h2>Mission</h2></div>
        <div className="mission-grid">
          {missionItems.map((item) => (
            <article className="mission-card" key={item.id}>
              <span>{item.id}</span>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="vision" className="about-section vision-section">
        <div className="vision-layout">
          <div className="vision-index">02</div>
          <div>
            <p className="about-kicker">VISION</p>
            <blockquote>
              “To develop globally competent graduates in Computer Science and Engineering with a specialization in Artificial Intelligence and Machine Learning, who demonstrate technological excellence, ethical integrity, and a strong commitment to societal well-being development through quality education and research.”
            </blockquote>
          </div>
        </div>
      </section>

      <section id="peos" className="about-section peo-section">
        <div className="about-heading"><p>03</p><h2>Program Educational Objectives</h2></div>
        <div className="peo-grid">
          {peos.map((item, index) => (
            <article className="peo-card" key={item.id}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{item.id}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="pos" className="about-section outcome-section">
        <div className="about-heading outcome-heading">
          <div><p>04</p><h2>Program Outcomes</h2></div>
          <div className="expand-controls">
            <button type="button" onClick={() => setOpenPos(programOutcomes.map(([id]) => id))}>Expand All</button>
            <button type="button" onClick={() => setOpenPos([])}>Collapse All</button>
          </div>
        </div>
        <div className="outcome-grid">
          {programOutcomes.map(([id, title, description]) => {
            const isOpen = openPos.includes(id)
            return (
              <article className={`outcome-card ${isOpen ? 'outcome-open' : ''}`} key={id}>
                <button type="button" onClick={() => toggle(id, setOpenPos, openPos)} aria-expanded={isOpen}>
                  <span>{id}</span>
                  <strong>{title}</strong>
                  <b aria-hidden="true">{isOpen ? '−' : '+'}</b>
                </button>
                {isOpen && <p>{description}</p>}
              </article>
            )
          })}
        </div>
      </section>

      <section id="wk" className="about-section wk-section">
        <div className="about-heading"><p>05</p><h2>Knowledge and Attitude Profile</h2></div>
        <div className="wk-grid">
          {knowledgeProfile.map(([id, description]) => {
            const isOpen = openWks.includes(id)
            return (
              <article className={`wk-card ${isOpen ? 'wk-open' : ''}`} key={id}>
                <button type="button" onClick={() => toggle(id, setOpenWks, openWks)} aria-expanded={isOpen}>
                  <span>{id}</span>
                  <b aria-hidden="true">{isOpen ? '−' : '+'}</b>
                </button>
                {isOpen && <p>{description}</p>}
              </article>
            )
          })}
        </div>
      </section>

      <section id="psos" className="about-section pso-section">
        <div className="about-heading"><p>06</p><h2>Program Specific Outcomes</h2></div>
        <div className="pso-grid">
          {psos.map(([id, description]) => (
            <article className="pso-card" key={id}>
              <span>{id}</span>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
