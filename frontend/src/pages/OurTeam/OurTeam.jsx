import { Link } from 'react-router-dom'
import { teamDomains } from '../../data/teamData'
import './OurTeam.css'

export default function OurTeam() {
  return (
    <div className="team-page">
      <header className="team-header"><p>Department Team</p><h1>Our Team</h1></header>
      <section className="team-grid">
        {teamDomains.map((domain, index) => (
          <Link to={`/team/${domain.id}`} className="team-domain-card" key={domain.id}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <div className="team-domain-photo">Relevant domain photograph</div>
            <h2>{domain.name}</h2>
            <b>View Members →</b>
          </Link>
        ))}
      </section>
    </div>
  )
}
