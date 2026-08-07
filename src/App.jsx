import { useState } from 'react'
import Navbar from './components/Navbar'
import HomePage from './components/HomePage'
import BookingPage from './components/BookingPage'
import ContactPage from './components/ContactPage'
import Footer from './components/Footer'

export default function App() {
  const [page, setPage] = useState('home')
  const [selectedService, setSelectedService] = useState(null)

  const navigate = (p) => {
    setPage(p)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSelectService = (service) => {
    setSelectedService(service)
    navigate('booking')
  }

  return (
    <div className="min-h-screen" style={{ fontFamily: "'Montserrat', system-ui, sans-serif" }}>
      <Navbar currentPage={page} navigate={navigate} />
      {page === 'home' && <HomePage navigate={navigate} onSelectService={handleSelectService} />}
      {page === 'booking' && <BookingPage preselected={selectedService} navigate={navigate} />}
      {page === 'contact' && <ContactPage />}
      <Footer navigate={navigate} />
    </div>
  )
}