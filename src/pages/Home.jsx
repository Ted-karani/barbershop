import Navbar from '../components/Navbar.jsx'
import Hero from '../components/Hero.jsx'
import Services from '../components/Services.jsx'
import Barbers from '../components/Barbers.jsx'
import Gallery from '../components/Gallery.jsx'
import Testimonials from '../components/Testimonials.jsx'
import Contact from '../components/Contact.jsx'
import Footer from '../components/Footer.jsx'
import WhatsAppFloat from '../components/WhatsAppFloat.jsx'
import useLocalData from '../hooks/useLocalData.js'
import {
  initialBarbers,
  initialServices,
  initialGallery,
  initialTestimonials,
} from '../data/mockData.js'

export default function Home() {
  // These three read from the SAME storage keys the admin pages write to,
  // so anything you change in /admin shows up here immediately.
  const [barbers] = useLocalData('hilltop_barbers', initialBarbers)
  const [services] = useLocalData('hilltop_services', initialServices)
  const [gallery] = useLocalData('hilltop_gallery', initialGallery)
  const [testimonials] = useLocalData('hilltop_testimonials', initialTestimonials)

  return (
    <>
      <Navbar />
      <Hero />
      <div className="stripe-divider"></div>
      <Services services={services} />
      <Barbers barbers={barbers} />
      <div className="stripe-divider"></div>
      <Gallery gallery={gallery} barbers={barbers} />
      <Testimonials testimonials={testimonials} />
      <div className="stripe-divider"></div>
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
