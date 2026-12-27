import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import './Auth.css'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost/rit-aiml-backend/api'

export default function PasswordChange() {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    if (password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    setLoading(true)
    try {
      await axios.post(`${API_BASE_URL}/api.php?action=change-password`, { password }, { withCredentials: true })
      const role = sessionStorage.getItem('ritActiveRole') || 'Student'
      navigate(`/dashboard/${role.toLowerCase().replaceAll(' ', '-')}`)
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to change password.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <section className="central-login-card">
        <p className="central-login-kicker">First Login</p>
        <h1>Change Password</h1>
        <p className="central-login-subtitle">You must replace the temporary password before continuing.</p>
        <form onSubmit={submit}>
          <label>New Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="new-password" /></label>
          <label>Confirm Password<input type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} autoComplete="new-password" /></label>
          {error && <p className="login-error" role="alert">{error}</p>}
          <button type="submit" disabled={loading}>{loading ? 'Saving…' : 'Change Password'}</button>
        </form>
      </section>
    </div>
  )
}
