// This file holds the "seed" data - the default content shown the very first
// time someone loads the site, before any admin edits happen.
//
// The shape of each object here matches what your future Python + SQLite API
// will return, on purpose. When the backend is ready, you'll swap the
// useLocalData() calls for real fetch() calls and barely touch the
// components at all.

export const initialBarbers = [
  {
    id: 1,
    name: 'James Mwangi',
    specialty: 'Fades & Tapers',
    photo: '/images/barbers/james.png',
    ring: 'conic-gradient(from 180deg, var(--gold-bright), var(--gold), var(--gold-bright))',
    phone: '254712345001',
  },
  {
    id: 2,
    name: 'Kevin Otieno',
    specialty: 'Beard Sculpting',
    photo: '/images/barbers/kevin.jpg',
    ring: 'conic-gradient(from 180deg, var(--oxblood-bright), var(--oxblood), var(--oxblood-bright))',
    phone: '254712345002',
  },
  {
    id: 3,
    name: 'Brian Kiptoo',
    specialty: 'Braids & Twists',
    photo: '/images/barbers/brian.webp',
    ring: 'conic-gradient(from 180deg, var(--gold-bright), var(--oxblood-bright), var(--gold-bright))',
    phone: '254712345003',
  },
]

export const initialServices = [
  { id: 1, name: 'Classic Haircut', desc: 'Scissor & clipper, tailored to your face shape', price: 300, category: 'Haircuts', duration: '30 min', popular: false },
  { id: 2, name: 'Skin Fade', desc: 'Precision fade, blended clean to the skin', price: 450, category: 'Haircuts', duration: '40 min', popular: true },
  { id: 3, name: 'Hot Towel Shave', desc: 'Straight razor, hot towel, finished with balm', price: 350, category: 'Grooming', duration: '25 min', popular: false },
  { id: 4, name: 'Beard Trim & Line-up', desc: 'Shaped, edged, and oiled', price: 250, category: 'Grooming', duration: '20 min', popular: false },
  { id: 5, name: 'Kids Cut (Under 12)', desc: 'Patient hands, quick and painless', price: 200, category: 'Kids', duration: '20 min', popular: false },
  { id: 6, name: 'Full Package', desc: 'Haircut + shave + beard trim, the works', price: 800, category: 'Grooming', duration: '70 min', popular: false },
]

export const initialGallery = [
  { id: 1, barberId: 1, url: 'https://images.unsplash.com/photo-1657105052497-f996284ffff8?w=500&q=80' },
  { id: 2, barberId: 1, url: 'https://images.unsplash.com/photo-1647140655214-e4a2d914971f?w=500&q=80' },
  { id: 3, barberId: 2, url: 'https://images.unsplash.com/photo-1517832606299-7ae9b720a186?w=500&q=80' },
  { id: 4, barberId: 2, url: 'https://images.unsplash.com/photo-1532710093739-9470acff878f?w=500&q=80' },
  { id: 5, barberId: 3, url: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=500&q=80' },
  { id: 6, barberId: 3, url: 'https://images.unsplash.com/photo-1630827020718-3433092696e7?w=500&q=80' },
]

export const initialTestimonials = [
  { id: 1, name: 'Daniel K.', tag: 'Regular, 2 years', text: "Best fade in Nairobi, full stop. I've tried five other shops and kept coming back here.", stars: 5 },
  { id: 2, name: 'Peter M.', tag: 'First-time visitor', text: 'Walked in without a booking, James still got me sorted in twenty minutes. Clean, sharp, no wait drama.', stars: 5 },
  { id: 3, name: 'Samuel O.', tag: 'Regular, 4 years', text: "Kevin's beard work is unmatched. I don't let anyone else touch it anymore.", stars: 5 },
]

export const initialAppointments = [
  { id: 1, customer: 'Antony Mutua', phone: '254722334455', serviceId: 2, barberId: 1, date: '2026-07-09', time: '11:00', status: 'Confirmed' },
  { id: 2, customer: 'Brian Otieno', phone: '254733445566', serviceId: 6, barberId: 2, date: '2026-07-09', time: '14:30', status: 'Pending' },
  { id: 3, customer: 'Dennis Wafula', phone: '254744556677', serviceId: 4, barberId: 2, date: '2026-07-07', time: '09:00', status: 'Completed' },
]
