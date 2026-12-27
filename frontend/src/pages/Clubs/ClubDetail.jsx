import { Link } from 'react-router-dom'
import './ClubDetail.css'

export default function ClubDetail({ club }) {
  return (
    <div className="club-detail-page">
      <header className="club-detail-hero">
        <div className="club-detail-logo"><span>{club.short}</span></div>
        <div>
          <p>{club.category}</p>
          <h1>{club.name}</h1>
          <span>{club.introduction}</span>
        </div>
      </header>

      <section className="club-detail-section">
        <div className="club-detail-heading"><p>01</p><h2>Coordinator Profiles</h2></div>
        <div className="coordinator-grid">
          {club.coordinators.map((coordinator) => (
            <article key={coordinator}>
              <div>Photo Placeholder</div>
              <p>Name Placeholder</p>
              <h3>{coordinator}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="club-detail-section completed-section">
        <div className="club-detail-heading"><p>02</p><h2>Completed Events</h2></div>
        <div className="club-empty-grid">
          {[1, 2, 3].map((item) => (
            <article key={item}>
              <div className="club-event-poster">Approved Poster</div>
              <h3>Completed Event {item}</h3>
              <p>Event description, date, time, photographs, video clips, and winners appear after approved content is provided.</p>
              <button type="button">View Details</button>
            </article>
          ))}
        </div>
      </section>

      <section className="club-detail-section upcoming-section">
        <div className="club-detail-heading"><p>03</p><h2>Upcoming Events</h2></div>
        <div className="upcoming-club-empty">
          <p>No approved upcoming events are currently available.</p>
        </div>
        <Link className="club-back-link" to="/clubs">Back to Clubs Overview</Link>
      </section>
    </div>
  )
}
