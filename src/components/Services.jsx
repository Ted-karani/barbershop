import { useState } from 'react'
import Reveal from './Reveal.jsx'

const CATEGORIES = ['all', 'Haircuts', 'Grooming', 'Kids']

export default function Services({ services }) {
  const [filter, setFilter] = useState('all')
  const filtered = services.filter((s) => filter === 'all' || s.category === filter)

  return (
    <section className="services-wrap" id="services">
      <Reveal>
        <div className="section-head">
          <div>
            <span className="section-eyebrow">The Price List</span>
            <h2 className="section-title">
              Fair prices, <em>no surprises.</em>
            </h2>
          </div>
          <p className="section-desc">
            Every cut, shave, and line-up, priced upfront. Tap the WhatsApp icon to book any
            service directly.
          </p>
        </div>

        <div className="category-tabs">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`cat-tab ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat === 'all' ? 'All' : cat}
            </button>
          ))}
        </div>

        <div className="ticket">
          {filtered.map((s) => {
            const msg = encodeURIComponent(`Hi Hilltop, I'd like to book: ${s.name}`)
            return (
              <div className="service-row" key={s.id}>
                <div className="service-info">
                  <h4>
                    {s.name}
                    {s.popular && <span className="popular-tag">🔥 Popular</span>}
                  </h4>
                  <p>{s.desc}</p>
                </div>
                <div className="service-right">
                  <span className="service-duration">{s.duration}</span>
                  <span className="service-price">KES {s.price}</span>
                  <a
                    className="service-book"
                    href={`https://wa.me/254712345678?text=${msg}`}
                    target="_blank"
                    rel="noreferrer"
                    title="Book via WhatsApp"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.29-1.39a9.9 9.9 0 004.75 1.21h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.13-2.9-7C17.19 3.03 14.7 2 12.04 2z" />
                    </svg>
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      </Reveal>
    </section>
  )
}
