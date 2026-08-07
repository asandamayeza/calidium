import { useState, useEffect } from 'react'

export default function Navbar({ currentPage, navigate }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const navLinks = [
    { label: 'Home', page: 'home' },
    { label: 'Services', anchor: '#services' },
    { label: 'Gallery', anchor: '#gallery' },
    { label: "T&C's", page: 'contact' },
  ]

  const handleAnchor = (anchor) => {
    if (currentPage !== 'home') {
      navigate('home')
      setTimeout(() => {
        document.querySelector(anchor)?.scrollIntoView({ behavior: 'smooth' })
      }, 200)
    } else {
      document.querySelector(anchor)?.scrollIntoView({ behavior: 'smooth' })
    }
    setMenuOpen(false)
  }

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? 'rgba(253, 248, 246, 0.96)'
          : 'rgba(253, 248, 246, 0.85)',
        backdropFilter: 'blur(12px)',
        borderBottom: scrolled ? '1px solid rgba(196, 154, 120, 0.2)' : 'none',
        boxShadow: scrolled ? '0 2px 20px rgba(44, 31, 20, 0.06)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => navigate('home')}
          className="tracking-[0.25em] text-xl font-bold uppercase transition-opacity hover:opacity-70"
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            color: '#2c1f14',
            letterSpacing: '0.3em',
          }}
        >
          CALIDIUM
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => {
                if (link.page) { navigate(link.page); setMenuOpen(false) }
                else if (link.anchor) handleAnchor(link.anchor)
              }}
              className="text-xs font-semibold uppercase tracking-[0.15em] transition-colors duration-200"
              style={{
                color: '#3d2e22',
                fontFamily: "'Montserrat', system-ui, sans-serif",
              }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => navigate('booking')}
            className="text-xs font-bold uppercase tracking-[0.15em] px-6 py-2.5 transition-all duration-200 hover:opacity-85"
            style={{
              background: '#b8953a',
              color: '#fdf8f6',
              fontFamily: "'Montserrat', system-ui, sans-serif",
              borderRadius: '2px',
            }}
          >
            Book Now
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span
            className="block w-5 h-0.5 transition-transform duration-300"
            style={{
              background: '#2c1f14',
              transform: menuOpen ? 'translateY(8px) rotate(45deg)' : '',
            }}
          />
          <span
            className="block w-5 h-0.5 transition-opacity duration-300"
            style={{ background: '#2c1f14', opacity: menuOpen ? 0 : 1 }}
          />
          <span
            className="block w-5 h-0.5 transition-transform duration-300"
            style={{
              background: '#2c1f14',
              transform: menuOpen ? 'translateY(-8px) rotate(-45deg)' : '',
            }}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="md:hidden px-6 pb-6 flex flex-col gap-4 border-t"
          style={{ borderColor: 'rgba(196, 154, 120, 0.2)', background: 'rgba(253, 248, 246, 0.98)' }}
        >
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => {
                if (link.page) { navigate(link.page); setMenuOpen(false) }
                else if (link.anchor) handleAnchor(link.anchor)
              }}
              className="text-left text-xs font-semibold uppercase tracking-[0.15em] pt-4"
              style={{ color: '#3d2e22', fontFamily: "'Montserrat', system-ui, sans-serif" }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => { navigate('booking'); setMenuOpen(false) }}
            className="text-xs font-bold uppercase tracking-[0.15em] px-6 py-3 w-full"
            style={{ background: '#b8953a', color: '#fdf8f6', fontFamily: "'Montserrat', system-ui, sans-serif", borderRadius: '2px' }}
          >
            Book Now
          </button>
        </div>
      )}
    </nav>
  )
}