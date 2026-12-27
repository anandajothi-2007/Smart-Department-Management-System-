import { FaEnvelope } from 'react-icons/fa'
import './HodMessage.css'

export default function HodMessage() {
  return (
    <section className="hod-section home-section">
      <div className="hod-grid">
        <aside className="hod-profile-panel">
          <figure className="hod-photo">
          <div className="hod-placeholder" role="img" aria-label="HOD photograph placeholder">
            <span>MP</span>
            <p>Photograph pending</p>
          </div>
          </figure>
          <div className="hod-profile-identity">
            <strong>Dr. M. Pandi</strong>
            <span>Head of the Department</span>
          </div>
        </aside>
        <article className="hod-copy">
          <p className="hod-eyebrow">LEADERSHIP</p>
          <h2>Message from the Head of the Department</h2>
          <div className="hod-details">
            <span>B.Tech., M.E., Ph.D.</span>
            <a href="mailto:mpandi@ritrjpm.ac.in"><FaEnvelope /> mpandi@ritrjpm.ac.in</a>
          </div>
          <h3>HOD&apos;s Message</h3>
          <div className="hod-message">
            <p>Welcome to the Department of Computer Science and Engineering (Artificial Intelligence and Machine Learning) at Ramco Institute of Technology!</p>
            <p>Established in 2025, our department is committed to nurturing the next generation of technology professionals, innovators, and responsible engineers. With a growing academic community of two batches, we strive to create a learning environment that encourages curiosity, creativity, and continuous development.</p>
            <p>Artificial Intelligence and Machine Learning are transforming the world, creating opportunities to solve complex challenges across various domains. Our department aims to equip students with strong technical foundations, practical knowledge, problem-solving abilities, and an innovative mindset to meet the demands of this evolving technological landscape.</p>
            <p>We believe that education extends beyond classrooms. Through hands-on learning, technical activities, collaborative projects, research exploration, and active participation in academic and extracurricular initiatives, we encourage students to discover their potential and develop confidence.</p>
            <p>Our commitment is to foster technical excellence, ethical responsibility, teamwork, and lifelong learning. We aspire to develop graduates who can transform ideas into impactful solutions and contribute meaningfully to society.</p>
            <p>I warmly welcome students, faculty members, parents, and industry partners to be part of our growing journey towards knowledge, innovation, and excellence.</p>
          </div>
          <div className="hod-signature">
            <strong>Dr. M. Pandi</strong>
            <span>Head of the Department</span>
            <span>CSE (Artificial Intelligence and Machine Learning)</span>
          </div>
        </article>
      </div>
    </section>
  )
}
