import { Link } from 'react-router-dom'
import './Clubs.css'

const clubs = [
  { name: 'VYRA', category: 'Communication Club', short: 'V', to: '/clubs/vyra', description: 'A communication-focused club that develops confidence, expression, anchoring, public speaking, and event communication skills.' },
  { name: 'ASTRA', category: 'Technical Events Club', short: 'A', to: '/clubs/astra', description: 'A technical-events club that promotes innovation, project activities, technical exploration, and competitive collaboration.' },
]

export default function Clubs() {
  return (
    <div className="clubs-page">
      <header className="clubs-header">
        <p>Department Clubs</p>
        <h1>Clubs</h1>
        <span>Leadership, communication, innovation, and technical excellence through student-led initiatives.</span>
      </header>
      <section className="clubs-overview">
        {clubs.map((club) => (
          <article key={club.name} className="club-overview-card">
            <div className="club-overview-logo">{club.short}</div>
            <p>{club.category}</p>
            <h2>{club.name}</h2>
            <span>{club.description}</span>
            <div className="club-coordinator-preview">
              {[1, 2, 3, 4].map((item) => (
                <div key={item}><b>Photo</b><span>Coordinator</span></div>
              ))}
            </div>
            <Link to={club.to}>Explore Club</Link>
          </article>
        ))}
      </section>
    </div>
  )
}
