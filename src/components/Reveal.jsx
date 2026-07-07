import { useEffect, useRef, useState } from 'react'

// Wrap any section content in this to get the fade-up-on-scroll effect.
// It's just an IntersectionObserver behind a small React component so we
// don't repeat the same observer logic in every section.
export default function Reveal({ children }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={`reveal ${visible ? 'in-view' : ''}`}>
      {children}
    </div>
  )
}
