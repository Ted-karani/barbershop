import { NavLink, Outlet, useNavigate } from 'react-router-dom'

export default function AdminLayout() {
  const navigate = useNavigate()

  function handleLogout() {
    sessionStorage.removeItem('hilltop_admin_auth')
    navigate('/admin-login')
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <h2>
          HILL<span>TOP</span>
        </h2>
        <NavLink
          to="/admin/services"
          className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}
        >
          Services & Prices
        </NavLink>
        <NavLink
          to="/admin/barbers"
          className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}
        >
          Barbers
        </NavLink>
        <NavLink
          to="/admin/gallery"
          className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}
        >
          Gallery
        </NavLink>
        <NavLink
          to="/admin/appointments"
          className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}
        >
          Appointments
        </NavLink>
        <a href="/" className="admin-view-site" target="_blank" rel="noreferrer">
          View live site &rarr;
        </a>
        <button className="admin-logout" onClick={handleLogout}>
          Log Out
        </button>
      </aside>
      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  )
}
