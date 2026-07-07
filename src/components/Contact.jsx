import Reveal from './Reveal.jsx'

export default function Contact() {
  return (
    <section className="contact-wrap" id="contact">
      <Reveal>
        <div className="contact-info">
          <span className="section-eyebrow">Find Us</span>
          <h3>Come sit in the chair.</h3>
          <div className="info-row">
            <div className="icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M12 21s-7-6.5-7-11.5a7 7 0 0 1 14 0C19 14.5 12 21 12 21z" />
                <circle cx="12" cy="9.5" r="2.3" />
              </svg>
            </div>
            <div>
              <h5>Location</h5>
              <p>Hilltop Plaza, Ngong Road, Nairobi</p>
            </div>
          </div>
          <div className="info-row">
            <div className="icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3.2 2" />
              </svg>
            </div>
            <div>
              <h5>Hours</h5>
              <p>
                Mon&ndash;Sat: 8:00 AM &ndash; 8:00 PM
                <br />
                Sunday: 10:00 AM &ndash; 4:00 PM
              </p>
            </div>
          </div>
          <div className="info-row">
            <div className="icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M6.5 4h3l1.5 4.5-2.3 1.8a11 11 0 0 0 5 5l1.8-2.3L19 14v3a2 2 0 0 1-2 2A15 15 0 0 1 4.5 6a2 2 0 0 1 2-2z" />
              </svg>
            </div>
            <div>
              <h5>Phone / WhatsApp</h5>
              <p>+254 712 345 678</p>
            </div>
          </div>
          <div className="social-row">
            <a href="#" target="_blank" rel="noreferrer">IG</a>
            <a href="#" target="_blank" rel="noreferrer">FB</a>
            <a href="https://wa.me/254712345678" target="_blank" rel="noreferrer">WA</a>
          </div>
        </div>
      </Reveal>
      <Reveal>
        <div className="map-embed">
          <iframe
            src="https://www.google.com/maps?q=Nairobi&output=embed"
            loading="lazy"
            title="Hilltop location map"
          ></iframe>
        </div>
      </Reveal>
    </section>
  )
}
