import { FaArrowLeft, FaGraduationCap, FaShieldAlt, FaUsers } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import './Auth.css'

export default function LoginSelection() {
  return (
    <div className="auth-page">
      <Link className="auth-back" to="/" aria-label="Back to Home"><FaArrowLeft /></Link>
      <section className="auth-selection">
        <p>Department Portal</p>
        <h1>Department Portal</h1>
        <span>Your gateway to the department&apos;s digital services.</span>
        <div className="auth-cards">
          <AuthCard
            icon={FaGraduationCap}
            title="Student Login"
            text="Access your student portal and academic services."
            to="/login/student"
          />
          <AuthCard
            icon={FaUsers}
            title="Faculty Login"
            text="Access faculty services and department resources."
            to="/login/faculty"
          />
          <AuthCard
            icon={FaShieldAlt}
            title="Admin Login"
            text="Access authorized website administration services."
            to="/login/admin"
          />
        </div>
      </section>
    </div>
  )
}

function AuthCard({ icon: Icon, title, text, to }) {
  return (
    <article className="auth-card">
      <Icon />
      <h2>{title}</h2>
      <p>{text}</p>
      <Link to={to}>Continue as {title.split(' ')[0]}</Link>
    </article>
  )
}
