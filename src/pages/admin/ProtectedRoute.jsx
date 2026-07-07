import { Navigate } from 'react-router-dom'

export default function ProtectedRoute({ children }) {
  const isAuthed = sessionStorage.getItem('hilltop_admin_auth') === 'true'
  return isAuthed ? children : <Navigate to="/admin-login" replace />
}
