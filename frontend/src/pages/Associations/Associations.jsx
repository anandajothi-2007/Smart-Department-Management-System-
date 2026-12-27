import { FaArrowRight, FaCalendarAlt, FaClock, FaMapMarkerAlt } from 'react-icons/fa'
import './Associations.css'

const bearers = [
  { role: 'President', name: 'Name Placeholder', year: 'Office bearer' },
  { role: 'Secretary', name: 'Name Placeholder', year: 'Office bearer' },
  { role: 'Vice President', name: 'Name Placeholder', year: 'Office bearer' },
  { role: 'Joint Secretary', name: 'Name Placeholder', year: 'Office bearer' },
]

const events = [
  {
    id: 'ethics-debate',
    title: 'Ethics Debate – Responsible AI Forum',
    date: 'February 26, 2026',
    organizer: 'RIT NEURAVERSE',
    description: 'A completed forum focused on responsible Artificial Intelligence, ethical debate, and the societal impact of emerging technologies.',
  },
  {
    id: 'brainstorming',
    title: 'Brainstorming Session on Problem Statements',
    date: 'July 25, 2026 (Saturday)',
    time: '09:30 A.M. to 12:30 P.M.',
    venue: 'A1L04',
    organizer: 'RIT NEURAVERSE',
    description: 'A completed collaborative brainstorming session for identifying and framing meaningful technical problem statements.',
  },
]

export default function Associations() {
  return (
    <div className="associations-page">
      <header className="association-hero">
        <div className="association-logo">NV</div>
        <div>
          <p>RIT Department Association</p>
          <h1>NEURAVERSE</h1>
          <span>A community for exploring intelligence, innovation, collaboration, and the responsible future of artificial intelligence.</span>
        </div>
      </header>

      <section className="association-section">
        <div className="association-heading"><p>01</p><h2>Association Office Bearers</h2></div>
        <div className="bearer-grid">
          {bearers.map((bearer) => (
            <article className="bearer-card" key={bearer.role}>
              <div className="bearer-photo"><span>Photo</span></div>
              <p>{bearer.role}</p>
              <h3>{bearer.name}</h3>
              <span>{bearer.year}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="association-section objectives-section">
        <div className="association-heading"><p>02</p><h2>Objectives</h2></div>
        <div className="objective-grid">
          {[
            'Promote curiosity and responsible exploration of AI and Machine Learning.',
            'Encourage collaborative learning, technical discussion, and student-led innovation.',
            'Build professional communication, leadership, and problem-solving capabilities.',
            'Create opportunities for research awareness and real-world application of emerging technologies.',
          ].map((objective, index) => (
            <article key={objective}><span>{String(index + 1).padStart(2, '0')}</span><p>{objective}</p></article>
          ))}
        </div>
      </section>

      <section className="association-section activities-section">
        <div className="association-heading"><p>03</p><h2>Activities</h2></div>
        <div className="activity-grid">
          {['Technical Forums', 'Debates & Discussions', 'Innovation Sessions', 'Community Learning'].map((activity, index) => (
            <article key={activity}>
              <div className="activity-placeholder"><span>{activity}</span></div>
              <h3>{activity}</h3>
              <p>Photograph and activity description can be added when the authorized association content is available.</p>
            </article>
          ))}
        </div>
      </section>

      <section className="association-section events-section">
        <div className="association-heading"><p>04</p><h2>Events</h2></div>
        <div className="association-events">
          {events.map((event) => (
            <article className="association-event" key={event.id}>
              <div className="event-poster"><span>NEURAVERSE</span><b>Completed Event</b></div>
              <div className="event-copy">
                <p>{event.organizer}</p>
                <h3>{event.title}</h3>
                <span>{event.description}</span>
                <div className="event-meta">
                  <span><FaCalendarAlt /> {event.date}</span>
                  {event.time && <span><FaClock /> {event.time}</span>}
                  {event.venue && <span><FaMapMarkerAlt /> {event.venue}</span>}
                </div>
                <button type="button">View Details <FaArrowRight /></button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="association-section achievements-section">
        <div className="association-heading"><p>05</p><h2>Achievements</h2></div>
        <div className="achievement-placeholder">
          <span>Achievement Gallery</span>
          <p>Approved photographs and achievement descriptions will appear here when provided.</p>
        </div>
      </section>
    </div>
  )
}
