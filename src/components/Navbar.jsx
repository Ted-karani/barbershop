import { useState, useEffect } from 'react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [status, setStatus] = useState({ open: true, text: 'Open Now' })

  useEffect(() => {
    function updateStatus() {
      const now = new Date()
      const day = now.getDay() // 0 = Sunday
      const hour = now.getHours() + now.getMinutes() / 60
      let open, closeAt
      if (day === 0) {
        open = hour >= 10 && hour < 16
        closeAt = '4:00 PM'
      } else {
        open = hour >= 8 && hour < 20
        closeAt = '8:00 PM'
      }
      setStatus({ open, text: open ? `Open Now · Closes ${closeAt}` : 'Closed Now' })
    }
    updateStatus()
    const interval = setInterval(updateStatus, 60000)
    return () => clearInterval(interval)
  }, [])

  function closeMenu() {
    setMenuOpen(false)
    document.body.style.overflow = ''
  }

  function toggleMenu() {
    const next = !menuOpen
    setMenuOpen(next)
    document.body.style.overflow = next ? 'hidden' : ''
  }

  return (
    <nav>
      <div className="logo-mark">
        <svg viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="20" r="19" stroke="#C9A24B" strokeWidth="1.5" />
          <path d="M12 12 L28 28 M28 12 L12 28" stroke="#C9A24B" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="20" cy="20" r="4" fill="#8C2F2F" />
        </svg>
        <span className="logo-text">
          HILL<span>TOP</span>
        </span>
      </div>

      <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
        <a href="#services" onClick={closeMenu}>Services</a>
        <a href="#barbers" onClick={closeMenu}>Barbers</a>
        <a href="#gallery" onClick={closeMenu}>Gallery</a>
        <a href="#testimonials" onClick={closeMenu}>Reviews</a>
        <a href="#contact" onClick={closeMenu}>Visit</a>
      </div>

      <div className="status-pill">
        <span className={`status-dot ${status.open ? '' : 'closed'}`}></span>
        <span>{status.text}</span>
      </div>

      <button
        className={`burger ${menuOpen ? 'active' : ''}`}
        onClick={toggleMenu}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </nav>
  )
}
