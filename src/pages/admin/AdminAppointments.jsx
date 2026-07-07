import { useState } from 'react'
import useLocalData from '../../hooks/useLocalData.js'
import { initialAppointments, initialServices, initialBarbers } from '../../data/mockData.js'

const STATUSES = ['Pending', 'Confirmed', 'Completed', 'Cancelled']
const emptyAppointment = { customer: '', phone: '', serviceId: '', barberId: '', date: '', time: '', status: 'Pending' }

export default function AdminAppointments() {
  const [appointments, setAppointments] = useLocalData('hilltop_appointments', initialAppointments)
  const [services] = useLocalData('hilltop_services', initialServices)
  const [barbers] = useLocalData('hilltop_barbers', initialBarbers)
  const [form, setForm] = useState(emptyAppointment)
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)

  function startAdd() {
    setForm({
      ...emptyAppointment,
      serviceId: services[0]?.id ?? '',
      barberId: barbers[0]?.id ?? '',
    })
    setEditingId(null)
    setShowForm(true)
  }

  function startEdit(appt) {
    setForm(appt)
    setEditingId(appt.id)
    setShowForm(true)
  }

  function handleDelete(id) {
    if (confirm('Delete this appointment?')) {
      setAppointments(appointments.filter((a) => a.id !== id))
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    const payload = { ...form, serviceId: Number(form.serviceId), barberId: Number(form.barberId) }
    if (editingId) {
      setAppointments(appointments.map((a) => (a.id === editingId ? { ...payload, id: editingId } : a)))
    } else {
      const newId = appointments.length ? Math.max(...appointments.map((a) => a.id)) + 1 : 1
      setAppointments([...appointments, { ...payload, id: newId }])
    }
    setShowForm(false)
  }

  function quickStatusChange(id, status) {
    setAppointments(appointments.map((a) => (a.id === id ? { ...a, status } : a)))
  }

  function serviceName(id) {
    return services.find((s) => s.id === id)?.name || 'Unassigned'
  }

  function barberName(id) {
    const b = barbers.find((b) => b.id === id)
    return b ? b.name.split(' ')[0] : 'Unassigned'
  }

  const sorted = [...appointments].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))

  return (
    <div>
      <h1>Appointments</h1>
      <p className="admin-subtitle">
        Log bookings that come in over WhatsApp or by phone, and track their status here.
      </p>

      <button className="admin-btn admin-btn-primary" onClick={startAdd} style={{ marginBottom: '24px' }}>
        + Add Appointment
      </button>

      {showForm && (
        <form className="admin-form" onSubmit={handleSubmit}>
          <h3>{editingId ? 'Edit Appointment' : 'New Appointment'}</h3>
          <div className="admin-field">
            <label>Customer Name</label>
            <input required value={form.customer} onChange={(e) => setForm({ ...form, customer: e.target.value })} />
          </div>
          <div className="admin-field">
            <label>Phone</label>
            <input
              required
              placeholder="2547XXXXXXXX"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>
          <div className="admin-field">
            <label>Service</label>
            <select required value={form.serviceId} onChange={(e) => setForm({ ...form, serviceId: e.target.value })}>
              {services.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>
          <div className="admin-field">
            <label>Barber</label>
            <select required value={form.barberId} onChange={(e) => setForm({ ...form, barberId: e.target.value })}>
              {barbers.map((b) => (
                <option key={b.id} value={b.id}>{b.name}</option>
              ))}
            </select>
          </div>
          <div className="admin-field">
            <label>Date</label>
            <input required type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          </div>
          <div className="admin-field">
            <label>Time</label>
            <input required type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} />
          </div>
          <div className="admin-field">
            <label>Status</label>
            <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
              {STATUSES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          <div className="admin-form-actions">
            <button type="submit" className="admin-btn admin-btn-primary">Save</button>
            <button type="button" className="admin-btn" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </form>
      )}

      <table className="admin-table">
        <thead>
          <tr>
            <th>Customer</th>
            <th>Service</th>
            <th>Barber</th>
            <th>When</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((a) => {
            const when = new Date(`${a.date}T${a.time}`).toLocaleString('en-GB', {
              weekday: 'short',
              day: 'numeric',
              month: 'short',
              hour: '2-digit',
              minute: '2-digit',
            })
            return (
              <tr key={a.id}>
                <td>
                  {a.customer}
                  <br />
                  <span style={{ color: 'var(--ivory-dim)', fontSize: '0.78rem' }}>{a.phone}</span>
                </td>
                <td>{serviceName(a.serviceId)}</td>
                <td>{barberName(a.barberId)}</td>
                <td>{when}</td>
                <td>
                  <select
                    className="status-select"
                    value={a.status}
                    onChange={(e) => quickStatusChange(a.id, e.target.value)}
                  >
                    {STATUSES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </td>
                <td style={{ display: 'flex', gap: '8px' }}>
                  <button className="admin-btn" onClick={() => startEdit(a)}>Edit</button>
                  <button className="admin-btn admin-btn-danger" onClick={() => handleDelete(a.id)}>Delete</button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
