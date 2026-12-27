import { Link, useParams } from 'react-router-dom'
import { teamDomains } from '../../data/teamData'
import './TeamDomain.css'

export default function TeamDomain() {
  const { domainId } = useParams()
  const domain = teamDomains.find((item) => item.id === domainId)
  if (!domain) return <div className="team-domain-page"><p>Domain not found.</p><Link to="/team">Back to Our Team</Link></div>

  return (
    <div className="team-domain-page">
      <header className="team-domain-header"><p>Our Team</p><h1>{domain.name}</h1></header>
      {domain.leaders.length > 0 && (
        <section className="team-domain-section">
          <div className="team-domain-heading"><p>Domain Leaders</p></div>
          <div className="leader-grid">
            {domain.leaders.map((leader) => (
              <article key={leader}>
                <div className="profile-placeholder">Profile Photo Placeholder</div>
                <p>Leader</p><h2>{leader}</h2><span>2nd Year – AIML</span>
              </article>
            ))}
          </div>
        </section>
      )}
      <section className="team-domain-section">
        <div className="team-domain-heading"><p>{domain.leaders.length ? 'Domain Members' : 'Team Members'}</p></div>
        <div className="member-grid">
          {domain.members.map((member) => (
            <article key={member}>
              <div className="profile-placeholder">Profile Photo Placeholder</div>
              <h2>{member}</h2><span>2nd Year – AIML</span>
            </article>
          ))}
        </div>
      </section>
      <Link className="team-back" to="/team">Back to Team Overview</Link>
    </div>
  )
}
