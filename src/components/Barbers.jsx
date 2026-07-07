import Reveal from './Reveal.jsx'

export default function Barbers({ barbers }) {
  return (
    <section id="barbers">
      <Reveal>
        <div className="section-head">
          <div>
            <span className="section-eyebrow">Meet The Team</span>
            <h2 className="section-title">
              Pick your <em>barber.</em>
            </h2>
          </div>
          <p className="section-desc">
            Every barber at Hilltop has a specialty. Find your match, then book straight
            through to them.
          </p>
        </div>
        <div className="barbers-grid">
          {barbers.map((b) => {
            const msg = encodeURIComponent(`Hi, I'd like to book with ${b.name.split(' ')[0]}`)
            return (
              <div className="barber-card" key={b.id}>
                <div className="barber-avatar-wrap">
                  <div className="barber-avatar-ring" style={{ background: b.ring }}>
                    <div
                      className="barber-avatar"
                      style={{ backgroundImage: `url('${b.photo}')` }}
                    ></div>
                  </div>
                </div>
                <div className="barber-info">
                  <h4>{b.name}</h4>
                  <div className="specialty">{b.specialty}</div>
                  <a
                    className="barber-whatsapp"
                    href={`https://wa.me/${b.phone}?text=${msg}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Book with {b.name.split(' ')[0]} &rarr;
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
