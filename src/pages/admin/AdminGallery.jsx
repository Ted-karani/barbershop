import { useState } from 'react'
import useLocalData from '../../hooks/useLocalData.js'
import { initialGallery, initialBarbers } from '../../data/mockData.js'

const emptyPhoto = { url: '', barberId: '' }

export default function AdminGallery() {
  const [gallery, setGallery] = useLocalData('hilltop_gallery', initialGallery)
  const [barbers] = useLocalData('hilltop_barbers', initialBarbers)
  const [form, setForm] = useState(emptyPhoto)
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)

  function startAdd() {
    setForm(emptyPhoto)
    setEditingId(null)
    setShowForm(true)
  }

  function startEdit(photo) {
    setForm(photo)
    setEditingId(photo.id)
    setShowForm(true)
  }

  function handleDelete(id) {
    if (confirm('Delete this photo?')) {
      setGallery(gallery.filter((p) => p.id !== id))
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    const payload = { ...form, barberId: Number(form.barberId) }
    if (editingId) {
      setGallery(gallery.map((p) => (p.id === editingId ? { ...payload, id: editingId } : p)))
    } else {
      const newId = gallery.length ? Math.max(...gallery.map((p) => p.id)) + 1 : 1
      setGallery([...gallery, { ...payload, id: newId }])
    }
    setShowForm(false)
  }

  function barberName(id) {
    const b = barbers.find((b) => b.id === Number(id))
    return b ? b.name.split(' ')[0] : 'Unassigned'
  }

  return (
    <div>
      <h1>Gallery</h1>
      <p className="admin-subtitle">
        Paste a photo link (from your phone via Google Photos or Imgur share link, for now) and
        tag it to whichever barber did the work.
      </p>

      <button className="admin-btn admin-btn-primary" onClick={startAdd} style={{ marginBottom: '24px' }}>
        + Add Photo
      </button>

      {showForm && (
        <form className="admin-form" onSubmit={handleSubmit}>
          <h3>{editingId ? 'Edit Photo' : 'New Photo'}</h3>
          <div className="admin-field">
            <label>Image URL</label>
            <input required value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} />
          </div>
          <div className="admin-field">
            <label>Barber</label>
            <select
              required
              value={form.barberId}
              onChange={(e) => setForm({ ...form, barberId: e.target.value })}
            >
              <option value="">Select a barber</option>
              {barbers.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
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

      <div className="admin-gallery-grid">
        {gallery.map((p) => (
          <div className="admin-gallery-card" key={p.id}>
            <img src={p.url} alt="" onError={(e) => (e.target.style.opacity = 0.2)} />
            <div className="admin-gallery-card-body">
              <div className="admin-gallery-card-tag">{barberName(p.barberId)}</div>
              <div className="admin-gallery-card-actions">
                <button className="admin-btn" style={{ fontSize: '0.75rem', padding: '5px 10px' }} onClick={() => startEdit(p)}>
                  Edit
                </button>
                <button
                  className="admin-btn admin-btn-danger"
                  style={{ fontSize: '0.75rem', padding: '5px 10px' }}
                  onClick={() => handleDelete(p.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
