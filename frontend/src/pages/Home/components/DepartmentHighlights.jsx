import { departmentHighlights } from '../../../data/homeData'
import './DepartmentHighlights.css'

export default function DepartmentHighlights() {
  const cards = [...departmentHighlights, ...departmentHighlights]

  return (
    <section className="highlights-section home-section">
      <div className="section-heading">
        <h2>Department Highlights</h2>
        <p>Discover the achievements, initiatives, and opportunities that shape our department.</p>
      </div>
      <div className="highlight-marquee">
        <div className="highlight-track">
          {cards.map((card, index) => (
            <article className="highlight-card" key={`${card.title}-${index}`}>
              <img src={card.src} alt={`${card.title} placeholder`} />
              <div className="highlight-card-copy">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
