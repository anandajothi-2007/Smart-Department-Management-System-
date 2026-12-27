import './DepartmentStory.css'

export default function DepartmentStory() {
  return (
    <section className="department-story home-section">
      <div className="story-grid">
        <article className="story-copy">
          <p className="story-eyebrow">OUR JOURNEY</p>
          <h2>In the Words of Our Department&apos;s Excellence</h2>
          <p>
            Established in 2025, the Department of Computer Science and Engineering (Artificial Intelligence &amp; Machine Learning) at Ramco Institute of Technology marks the beginning of an exciting journey towards innovation, knowledge, and technological excellence.
          </p>
          <p>
            Since its inception, the department has been steadily growing and currently nurtures two batches of aspiring engineers, creating a vibrant learning environment driven by curiosity, creativity, and collaboration.
          </p>
          <p>
            Our department focuses on building a strong foundation in computer science while exploring emerging technologies such as Artificial Intelligence, Machine Learning, Data Science, and intelligent computing. We encourage students to transform innovative ideas into meaningful solutions through practical learning, technical exploration, and collaborative projects.
          </p>
          <p>
            Our vision is to develop technically skilled, creative, and responsible engineers who can use the power of AI and emerging technologies to address real-world challenges and contribute to society.
          </p>
          <blockquote>
            <span>Our Motto</span>
            “Learn Beyond Limits. Innovate with Intelligence. Lead the Future.”
          </blockquote>
        </article>
        <figure className="story-visual">
          <img
            src="/department-photo.jpeg"
            alt="CSE (AI & ML) department photograph"
          />
        </figure>
      </div>
    </section>
  )
}
