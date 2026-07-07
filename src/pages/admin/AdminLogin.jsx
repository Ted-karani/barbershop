import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

// NOTE ON SECURITY: this password check runs entirely in the browser.
// Anyone who opens dev tools and reads the JS could find this password or
// skip the check completely - it is NOT real protection. It's only meant
// to keep this page off Google and out of casual view while you're
// showing the demo around. Real protection has to happen on a server,
// which is exactly what your Python backend will do later: the backend
// checks the password and the browser never gets to see or bypass it.
const ADMIN_PASSWORD = 'hilltop2026'

export default function AdminLogin() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem('hilltop_admin_auth', 'true')
      navigate('/admin')
    } else {
      setError('Incorrect password, try again.')
    }
  }

  return (
    <div className="admin-login-wrap">
      <div className="admin-login-box">
        <h2>Hilltop Admin</h2>
        <p>Enter the admin password to manage services, barbers, and gallery photos.</p>
        <form onSubmit={handleSubmit}>
          <div className="admin-field">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoFocus
            />
          </div>
          {error && <p className="admin-error">{error}</p>}
          <button
            type="submit"
            className="admin-btn admin-btn-primary"
            style={{ width: '100%', marginTop: '8px' }}
          >
            Log In
          </button>
        </form>
      </div>
    </div>
  )
}
