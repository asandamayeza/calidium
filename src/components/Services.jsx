import { useState } from 'react'
import { services, categories } from '../data/services'

export default function Services({ onSelectService }) {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All'
    ? services
    : services.filter((s) => s.category === activeCategory)

  return (
    <section
      id="services"
      className="py-24 px-6"
      style={{ background: 'linear-gradient(180deg, #fdf8f6 0%, #f8ede8 100%)' }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-14">
          <p
            className="text-xs font-semibold uppercase tracking-[0.3em] mb-3"
            style={{ color: '#b8953a', fontFamily: "'Montserrat', system-ui, sans-serif" }}
          >
            Our Menu
          </p>
          <h2
            className="mb-4"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              color: '#2c1f14',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 700,
            }}
          >
            Services &amp; Pricing
          </h2>
          <p
            className="text-sm font-medium max-w-xl mx-auto leading-relaxed text-center"
            style={{ color: '#6b4f3a', fontFamily: "'Montserrat', system-ui, sans-serif" }}
          >
            Every service performed with precision and artistry. Select a service below to begin booking.
          </p>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-5 py-2 text-xs font-semibold uppercase tracking-[0.15em] border transition-all duration-200"
              style={{
                fontFamily: "'Montserrat', system-ui, sans-serif",
                borderRadius: '2px',
                background: activeCategory === cat ? '#b8953a' : 'transparent',
                color: activeCategory === cat ? '#fdf8f6' : '#3d2e22',
                borderColor: activeCategory === cat ? '#b8953a' : 'rgba(184, 149, 58, 0.4)',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((service) => (
            <ServiceCard key={service.id} service={service} onSelect={onSelectService} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiceCard({ service, onSelect }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="flex flex-col overflow-hidden transition-all duration-300"
      style={{
        background: '#fdf8f6',
        borderRadius: '4px',
        boxShadow: hovered
          ? '0 12px 36px rgba(44,31,20,0.14)'
          : '0 2px 12px rgba(44,31,20,0.07)',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        border: '1px solid rgba(228, 191, 176, 0.4)',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: 220, background: '#f0d9d0' }}>
        <img
          src={service.image}
          alt={service.name}
          className="w-full h-full object-cover transition-transform duration-500"
          style={{ objectPosition: 'center 50%', transform: hovered ? 'scale(1.05)' : 'scale(1)' }}
        />
        {/* Category tag */}
        <span
          className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold uppercase tracking-wider"
          style={{
            background: 'rgba(253, 248, 246, 0.92)',
            color: '#b8953a',
            fontFamily: "'Montserrat', system-ui, sans-serif",
            borderRadius: '2px',
            letterSpacing: '0.1em',
          }}
        >
          {service.category}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <h3
          className="mb-1 leading-snug"
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            color: '#2c1f14',
            fontSize: '1.15rem',
            fontWeight: 600,
          }}
        >
          {service.name}
        </h3>

        <div
          className="flex items-center gap-3 mb-4 mt-1 text-xs font-medium"
          style={{ color: '#8a6245', fontFamily: "'Montserrat', system-ui, sans-serif" }}
        >
          <span className="flex items-center gap-1.5">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <circle cx="6" cy="6" r="5" stroke="#b8953a" strokeWidth="1.2" />
              <path d="M6 3.5v2.5l1.5 1" stroke="#b8953a" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
            {service.duration}
          </span>
          <span
            className="w-px h-3"
            style={{ background: 'rgba(184, 149, 58, 0.3)' }}
          />
          <span
            className="font-bold text-sm"
            style={{
              color: '#2c1f14',
              fontFamily: "'Playfair Display', Georgia, serif",
              fontStyle: service.price === 'POA' ? 'italic' : 'normal',
            }}
          >
            {service.price}
          </span>
          {service.price === 'POA' && (
            <span className="text-xs" style={{ color: '#8a6245' }}>(price on request)</span>
          )}
        </div>

        <button
          onClick={() => onSelect(service)}
          className="mt-auto w-full py-3 text-xs font-bold uppercase tracking-[0.18em] transition-all duration-200"
          style={{
            background: hovered ? '#b8953a' : 'transparent',
            color: hovered ? '#fdf8f6' : '#b8953a',
            border: '1.5px solid #b8953a',
            borderRadius: '2px',
            fontFamily: "'Montserrat', system-ui, sans-serif",
          }}
        >
          Select
        </button>
      </div>
    </div>
  )
}