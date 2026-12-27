import axios from 'axios'
import { useParams } from 'react-router-dom'
import './Auth.css'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost/rit-aiml-backend/api'

export default function RoleDashboardPlaceholder() {
  const { role } = useParams()
  const assignedRoles = (() => {
    try {
      return JSON.parse(sessionStorage.getItem('ritAssignedRoles') || '[]')
    } catch {
      return []
    }
  })()

  const switchRole = async (nextRole) => {
    try {
      await axios.post(`${API_BASE_URL}/api.php?action=switch-role`, { role: nextRole }, { withCredentials: true })
      sessionStorage.setItem('ritActiveRole', nextRole)
      window.location.href = `/dashboard/${nextRole.toLowerCase().replaceAll(' ', '-').replaceAll('(hod)', 'hod').replaceAll('(ja)', 'ja')}`
    } catch (error) {
      window.alert(error.response?.data?.message || 'Unable to switch role')
    }
  }

  return (
    <div className="auth-page">
      <section className="central-login-card">
        <p className="central-login-kicker">Authenticated Role</p>
        <h1>{role}</h1>
        <p className="central-login-subtitle">The dashboard module for this role is not included in this Login System module.</p>
        {assignedRoles.length > 1 && (
          <div className="role-switcher">
            <b>Switch assigned role</b>
            {assignedRoles.map((assignedRole) => (
              <button type="button" key={assignedRole} onClick={() => switchRole(assignedRole)}>{assignedRole}</button>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
