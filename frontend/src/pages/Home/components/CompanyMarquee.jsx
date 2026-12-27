import { companyLogos } from '../../../data/homeData'
import './CompanyMarquee.css'

export default function CompanyMarquee() {
  const logos = [...companyLogos, ...companyLogos]

  return (
    <section className="company-section home-section">
      <div className="section-heading">
        <h2>Recruiting Companies</h2>
      </div>
      <div className="logo-marquee">
        <div className="logo-track">
          {logos.map((company, index) => (
            <figure className="company-logo" key={`${company.name}-${index}`} title={company.name}>
              <img src={company.src} alt={`${company.name} logo`} />
              <figcaption>{company.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
