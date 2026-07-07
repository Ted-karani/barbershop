import { useState } from 'react'
import useLocalData from '../../hooks/useLocalData.js'
import { initialServices } from '../../data/mockData.js'

const emptyService = { name: '', desc: '', price: '', category: 'Haircuts', duration: '', popular: false }

export default function AdminServices() {
  const [services, setServices] = useLocalData('hilltop_services', initialServices)
  const [form, setForm] = useState(emptyService)
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)

  function startAdd() {
    setForm(emptyService)
    setEditingId(null)
    setShowForm(true)
  }

  function startEdit(service) {
    setForm(service)
    setEditingId(service.id)
    setShowForm(true)
  }

  function handleDelete(id) {
    if (confirm('Delete this service?')) {
      setServices(services.filter((s) => s.id !== id))
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    const payload = { ...form, price: Number(form.price) }
    if (editingId) {
      setServices(services.map((s) => (s.id === editingId ? { ...payload, id: editingId } : s)))
    } else {
      const newId = services.length ? Math.max(...services.map((s) => s.id)) + 1 : 1
      setServices([...services, { ...payload, id: newId }])
    }
    setShowForm(false)
  }

  return (
    <div>
      <h1>Services & Prices</h1>
      <p className="admin-subtitle">
        Add, edit, or remove services. Changes save automatically in this browser and appear on
        the live site right away.
      </p>

      <button className="admin-btn admin-btn-primary" onClick={startAdd} style={{ marginBottom: '24px' }}>
        + Add Service
      </button>

      {showForm && (
        <form className="admin-form" onSubmit={handleSubmit}>
          <h3>{editingId ? 'Edit Service' : 'New Service'}</h3>
          <div className="admin-field">
            <label>Name</label>
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="admin-field">
            <label>Description</label>
            <textarea value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} />
          </div>
          <div className="admin-field">
            <label>Price (KES)</label>
            <input
              required
              type="number"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
            />
          </div>
          <div className="admin-field">
            <label>Duration</label>
            <input
              placeholder="e.g. 30 min"
              value={form.duration}
              onChange={(e) => setForm({ ...form, duration: e.target.value })}
            />
          </div>
          <div className="admin-field">
            <label>Category</label>
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              <option>Haircuts</option>
              <option>Grooming</option>
              <option>Kids</option>
            </select>
          </div>
          <div className="admin-field admin-checkbox">
            <input
              type="checkbox"
              id="popular"
              checked={form.popular}
              onChange={(e) => setForm({ ...form, popular: e.target.checked })}
            />
            <label htmlFor="popular">Mark as Popular</label>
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
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Duration</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {services.map((s) => (
            <tr key={s.id}>
              <td>
                {s.name}
                {s.popular && <span className="admin-badge">Popular</span>}
              </td>
              <td>{s.category}</td>
              <td>KES {s.price}</td>
              <td>{s.duration}</td>
              <td style={{ display: 'flex', gap: '8px' }}>
                <button className="admin-btn" onClick={() => startEdit(s)}>
                  Edit
                </button>
                <button className="admin-btn admin-btn-danger" onClick={() => handleDelete(s.id)}>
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
