import { useState } from 'react'

const HOURS = [
  { day: 'Monday', hours: 'Closed', closed: true },
  { day: 'Tuesday', hours: '09:00 – 18:00', closed: false },
  { day: 'Wednesday', hours: '09:00 – 18:00', closed: false },
  { day: 'Thursday', hours: '09:00 – 18:00', closed: false },
  { day: 'Friday', hours: '09:00 – 18:00', closed: false },
  { day: 'Saturday', hours: '08:00 – 17:00', closed: false },
  { day: 'Sunday', hours: 'Closed', closed: true },
]

const POLICIES = [
  {
    title: 'Deposits & Booking Security',
    body: 'After finding your preferred slot, please pay your 50% deposit to secure your booking. This deposit is non-refundable unless you choose to reschedule in time.',
  },
  {
    title: 'Wig Preparation Requirements',
    body: 'Please make sure your wig is fully customized (bleached knots and plucked) before install. If not, we do offer the service. You are also required to drop off the hair three days before your slot.',
  },
  {
    title: 'Wig Lace Condition',
    body: "Wig lace must be clean and have NO GLUE before install. If not, we do offer the service — therefore you'd have to drop the hair 2 days before.",
  },
  {
    title: 'Lateness Policy',
    body: 'A R50 fee applies for lateness beyond 15 minutes.',
  },
  {
    title: 'Early Morning Bookings',
    body: 'Bookings before 7am are offered at an extra cost of R150.',
  },
  {
    title: 'Free Install Duration',
    body: 'Free installs last 2 months; beyond that the free install is no longer active.',
  },
  {
    title: 'House Calls',
    body: 'House calls are available, given the client provides transport and pays a fee (fee depends on distance).',
  },
]

const GALLERY = [
  { src: '/imports/eed83894-d653-44ef-a251-755e5e158fd1.jpeg', alt: 'Styled install with curls' },
  { src: '/imports/67d7456b-f8e6-4fe4-91ce-bf2df7869e8b.jpeg', alt: 'Basic install — sleek straight' },
  { src: '/imports/23e70257-2ea2-42f8-ab80-8238d2b2546e.jpeg', alt: 'Straight-curly hair install' },
  { src: '/imports/7946d0cb-fa29-48fc-8dda-bef35c2e0fb4.jpeg', alt: 'Lace front ponytail install' },
  { src: '/imports/fa7d2948-f60c-47fe-882d-af16fb63b0b9.jpeg', alt: 'Styled install no curls' },
  { src: '/imports/9f2c7d68-c4fd-4222-a7b9-7199a14a5708.jpeg', alt: 'Styling — sleek laid back' },
  { src: '/imports/58db96cf-d2af-4138-8c07-03fc2a18e3dc.jpeg', alt: 'Styling and trim — ombre straight' },
  { src: '/imports/ae3cf81e-fdec-4eea-8719-edca4d9a1c0e.jpeg', alt: 'Styled install with bouncy curls' },
]

export default function ContactPage() {
  const today = new Date().getDay()
  const [openPolicy, setOpenPolicy] = useState(null)

  return (
    <main className="pt-24">
      {/* Hours & Contact */}
      <section
        className="py-20 px-6"
        style={{ background: 'linear-gradient(180deg, #fdf8f6 0%, #f8ede8 100%)' }}
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] mb-3" style={{ color: '#b8953a', fontFamily: "'Montserrat', system-ui, sans-serif" }}>
              Visit Us
            </p>
            <h1
              style={{ fontFamily: "'Playfair Display', Georgia, serif", color: '#2c1f14', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700 }}
            >
              Hours &amp; Contact
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            {/* Hours table */}
            <div>
              <h2 className="mb-6 text-xs font-bold uppercase tracking-[0.2em]" style={{ color: '#2c1f14', fontFamily: "'Montserrat', system-ui, sans-serif" }}>
                Operating Hours
              </h2>
              <div
                className="rounded-sm overflow-hidden"
                style={{ border: '1px solid rgba(184,149,58,0.3)', background: '#fdf8f6' }}
              >
                {HOURS.map((row, i) => {
                  const isToday = i === (today === 0 ? 6 : today - 1)
                  return (
                    <div
                      key={row.day}
                      className="flex justify-between items-center px-5 py-3.5 border-b last:border-b-0"
                      style={{
                        borderColor: 'rgba(184,149,58,0.15)',
                        background: isToday ? '#f8ede8' : 'transparent',
                      }}
                    >
                      <span
                        className="text-sm font-semibold flex items-center gap-2"
                        style={{ color: '#2c1f14', fontFamily: "'Montserrat', system-ui, sans-serif", fontWeight: isToday ? 700 : 500 }}
                      >
                        {isToday && <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: '#b8953a' }} />}
                        {row.day}
                        {isToday && <span className="text-xs font-semibold" style={{ color: '#b8953a' }}>(Today)</span>}
                      </span>
                      <span
                        className="text-sm font-medium"
                        style={{
                          color: row.closed ? '#c07e63' : '#2c1f14',
                          fontFamily: "'Playfair Display', Georgia, serif",
                          fontStyle: row.closed ? 'italic' : 'normal',
                        }}
                      >
                        {row.hours}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Contact info */}
            <div>
              <h2 className="mb-6 text-xs font-bold uppercase tracking-[0.2em]" style={{ color: '#2c1f14', fontFamily: "'Montserrat', system-ui, sans-serif" }}>
                Get In Touch
              </h2>
              <div className="space-y-5 mb-8">
                {[
                  {
                    icon: (
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 1a7 7 0 100 14A7 7 0 0010 1zM6 10c0-2.21 1.79-4 4-4s4 1.79 4 4-1.79 4-4 4-4-1.79-4-4z" fill="none" stroke="#b8953a" strokeWidth="1.4"/><circle cx="10" cy="10" r="2" fill="#b8953a"/></svg>
                    ),
                    label: 'Address',
                    value: '7 Intuzuma Road, KwaMashu, 4359',
                  },
                  {
                    icon: (
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M4 4h12a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V5a1 1 0 011-1z" stroke="#b8953a" strokeWidth="1.4"/><path d="M3 5l7 6 7-6" stroke="#b8953a" strokeWidth="1.4"/></svg>
                    ),
                    label: 'Phone / WhatsApp',
                    value: '084-735-0534',
                  },
                  {
                    icon: (
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="3" y="3" width="14" height="14" rx="4" stroke="#b8953a" strokeWidth="1.4"/><circle cx="10" cy="10" r="3" stroke="#b8953a" strokeWidth="1.4"/><circle cx="14.5" cy="5.5" r="1" fill="#b8953a"/></svg>
                    ),
                    label: 'Instagram',
                    value: '@calidium_hair',
                  },
                ].map((c) => (
                  <div key={c.label} className="flex items-start gap-4">
                    <div
                      className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center"
                      style={{ background: '#f0d9d0' }}
                    >
                      {c.icon}
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider mb-0.5" style={{ color: '#8a6245', fontFamily: "'Montserrat', system-ui, sans-serif" }}>
                        {c.label}
                      </p>
                      <p className="text-sm font-medium" style={{ color: '#2c1f14', fontFamily: "'Montserrat', system-ui, sans-serif" }}>
                        {c.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map embed */}
              <div
                className="overflow-hidden rounded-sm"
                style={{ border: '1px solid rgba(184,149,58,0.3)', height: 220 }}
              >
                <iframe
                  title="Calidium Location"
                  src="https://maps.google.com/maps?q=7+Intuzuma+Road+KwaMashu+4359&output=embed&z=15"
                  width="100%"
                  height="220"
                  style={{ border: 0, filter: 'sepia(20%) saturate(90%)' }}
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Policies */}
      <section className="py-20 px-6" style={{ background: '#fdf8f6' }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] mb-3" style={{ color: '#b8953a', fontFamily: "'Montserrat', system-ui, sans-serif" }}>
              Important
            </p>
            <h2
              style={{ fontFamily: "'Playfair Display', Georgia, serif", color: '#2c1f14', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, marginBottom: '0.5rem' }}
            >
              Booking Guidelines
            </h2>
            <p className="text-sm" style={{ color: '#6b4f3a', fontFamily: "'Montserrat', system-ui, sans-serif" }}>
              Please read and understand these policies before making a booking.
            </p>
          </div>

          <div className="space-y-3">
            {POLICIES.map((p, i) => (
              <div
                key={p.title}
                className="border rounded-sm overflow-hidden"
                style={{ borderColor: 'rgba(184,149,58,0.3)', background: '#fdf8f6' }}
              >
                <button
                  onClick={() => setOpenPolicy(openPolicy === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left"
                  style={{ background: openPolicy === i ? '#f8ede8' : 'transparent' }}
                >
                  <span
                    className="text-sm font-semibold"
                    style={{ color: '#2c1f14', fontFamily: "'Montserrat', system-ui, sans-serif" }}
                  >
                    {p.title}
                  </span>
                  <svg
                    width="16" height="16" viewBox="0 0 16 16" fill="none"
                    style={{ transform: openPolicy === i ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.25s', flexShrink: 0 }}
                  >
                    <path d="M4 6l4 4 4-4" stroke="#b8953a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                {openPolicy === i && (
                  <div
                    className="px-6 pb-5 pt-3 text-sm leading-relaxed border-t"
                    style={{ color: '#3d2e22', fontFamily: "'Montserrat', system-ui, sans-serif", borderColor: 'rgba(184,149,58,0.2)' }}
                  >
                    {p.body}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio grid */}
      <section className="py-20 px-6" style={{ background: '#f8ede8' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] mb-3" style={{ color: '#b8953a', fontFamily: "'Montserrat', system-ui, sans-serif" }}>
              Gallery
            </p>
            <h2
              style={{ fontFamily: "'Playfair Display', Georgia, serif", color: '#2c1f14', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700 }}
            >
              Portfolio
            </h2>
          </div>

          <div
            className="grid gap-3"
            style={{
              gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
              gridAutoRows: '260px',
              gridAutoFlow: 'dense',
            }}
          >
            {GALLERY.map((img, i) => (
              <div
                key={i}
                className="overflow-hidden group"
                style={{
                  borderRadius: '3px',
                  background: '#e4bfb0',
                  gridRow: i === 0 || i === 4 ? 'span 2' : 'span 1',
                }}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ objectPosition: 'center 20%' }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}