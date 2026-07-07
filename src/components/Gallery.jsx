import { useState } from 'react'
import Reveal from './Reveal.jsx'

export default function Gallery({ gallery, barbers }) {
  const [filter, setFilter] = useState('all')
  const filtered = gallery.filter((p) => filter === 'all' || p.barberId === Number(filter))

  function barberName(id) {
    const b = barbers.find((b) => b.id === id)
    return b ? b.name.split(' ')[0] : ''
  }

  return (
    <section className="gallery-wrap" id="gallery">
      <Reveal>
        <div className="section-head">
          <div>
            <span className="section-eyebrow">The Work</span>
            <h2 className="section-title">
              Fresh <em>every time.</em>
            </h2>
          </div>
        </div>

        <div className="gallery-filters">
          <button
            className={`cat-tab ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Work
          </button>
          {barbers.map((b) => (
            <button
              key={b.id}
              className={`cat-tab ${filter === String(b.id) ? 'active' : ''}`}
              onClick={() => setFilter(String(b.id))}
            >
              {b.name.split(' ')[0]}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {filtered.map((p) => (
            <div
              className="gallery-item"
              key={p.id}
              style={{ backgroundImage: `url('${p.url}')` }}
            >
              <span className="tag">{barberName(p.barberId)}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
