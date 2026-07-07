import { useState } from 'react'
import useLocalData from '../../hooks/useLocalData.js'
import { initialBarbers } from '../../data/mockData.js'

const emptyBarber = {
  name: '',
  specialty: '',
  photo: '',
  phone: '',
  ring: 'linear-gradient(135deg, var(--gold-bright), var(--gold))',
}

export default function AdminBarbers() {
  const [barbers, setBarbers] = useLocalData('hilltop_barbers', initialBarbers)
  const [form, setForm] = useState(emptyBarber)
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)

  function startAdd() {
    setForm(emptyBarber)
    setEditingId(null)
    setShowForm(true)
  }

  function startEdit(barber) {
    setForm(barber)
    setEditingId(barber.id)
    setShowForm(true)
  }

  function handleDelete(id) {
    if (confirm('Delete this barber? Gallery photos tagged to them will stay, just unassigned.')) {
      setBarbers(barbers.filter((b) => b.id !== id))
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (editingId) {
      setBarbers(barbers.map((b) => (b.id === editingId ? { ...form, id: editingId } : b)))
    } else {
      const newId = barbers.length ? Math.max(...barbers.map((b) => b.id)) + 1 : 1
      setBarbers([...barbers, { ...form, id: newId }])
    }
    setShowForm(false)
  }

  return (
    <div>
      <h1>Barbers</h1>
      <p className="admin-subtitle">
        Manage who's on the team. For the photo, paste an image URL for now (a Google Photos or
        Imgur share link works fine) - direct file upload comes with the backend.
      </p>

      <button className="admin-btn admin-btn-primary" onClick={startAdd} style={{ marginBottom: '24px' }}>
        + Add Barber
      </button>

      {showForm && (
        <form className="admin-form" onSubmit={handleSubmit}>
          <h3>{editingId ? 'Edit Barber' : 'New Barber'}</h3>
          <div className="admin-field">
            <label>Full Name</label>
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="admin-field">
            <label>Specialty</label>
            <input
              required
              value={form.specialty}
              onChange={(e) => setForm({ ...form, specialty: e.target.value })}
            />
          </div>
          <div className="admin-field">
            <label>Photo URL</label>
            <input
              placeholder="/images/barbers/name.jpg or https://..."
              value={form.photo}
              onChange={(e) => setForm({ ...form, photo: e.target.value })}
            />
          </div>
          <div className="admin-field">
            <label>WhatsApp Number (no + or spaces)</label>
            <input
              placeholder="2547XXXXXXXX"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>
          <div className="admin-form-actions">
            <button type="submit" className="admin-btn admin-btn-primary">
              Save
            </button>
            <button type="button" className="admin-btn" onClick={() => setShowForm(false)}>
              Cancel
            </button>
          </div>
        </form>
      )}

      <table className="admin-table">
        <thead>
          <tr>
            <th></th>
            <th>Name</th>
            <th>Specialty</th>
            <th>Phone</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {barbers.map((b) => (
            <tr key={b.id}>
              <td>
                <img src={b.photo} alt={b.name} onError={(e) => (e.target.style.opacity = 0.2)} />
              </td>
              <td>{b.name}</td>
              <td>{b.specialty}</td>
              <td>{b.phone}</td>
              <td style={{ display: 'flex', gap: '8px' }}>
                <button className="admin-btn" onClick={() => startEdit(b)}>
                  Edit
                </button>
                <button className="admin-btn admin-btn-danger" onClick={() => handleDelete(b.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
