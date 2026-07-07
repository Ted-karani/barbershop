import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import AdminLogin from './pages/admin/AdminLogin.jsx'
import AdminLayout from './pages/admin/AdminLayout.jsx'
import AdminServices from './pages/admin/AdminServices.jsx'
import AdminBarbers from './pages/admin/AdminBarbers.jsx'
import AdminGallery from './pages/admin/AdminGallery.jsx'
import AdminAppointments from './pages/admin/AdminAppointments.jsx'
import ProtectedRoute from './pages/admin/ProtectedRoute.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/admin-login" element={<AdminLogin />} />
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminServices />} />
        <Route path="services" element={<AdminServices />} />
        <Route path="barbers" element={<AdminBarbers />} />
        <Route path="gallery" element={<AdminGallery />} />
        <Route path="appointments" element={<AdminAppointments />} />
      </Route>
    </Routes>
  )
}
