import { useState, useEffect } from 'react'
import Reveal from './Reveal.jsx'

export default function Testimonials({ testimonials }) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (!testimonials.length) return
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length)
    }, 4500)
    return () => clearInterval(interval)
  }, [testimonials.length])

  return (
    <section id="testimonials">
      <div
        className="section-head"
        style={{ justifyContent: 'center', textAlign: 'center', flexDirection: 'column', alignItems: 'center' }}
      >
        <span className="section-eyebrow">Word on the Street</span>
        <h2 className="section-title">
          Regulars <em>do the talking.</em>
        </h2>
      </div>
      <Reveal>
        <div className="testimonial-carousel">
          {testimonials.map((t, i) => (
            <div className={`testimonial-slide ${i === active ? 'active' : ''}`} key={t.id}>
              <div className="stars">{'★'.repeat(t.stars)}</div>
              <p>&ldquo;{t.text}&rdquo;</p>
              <div className="testimonial-author">
                {t.name} <span>&mdash; {t.tag}</span>
              </div>
            </div>
          ))}
          <div className="carousel-dots">
            {testimonials.map((t, i) => (
              <div
                key={t.id}
                className={`dot ${i === active ? 'active' : ''}`}
                onClick={() => setActive(i)}
              ></div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
