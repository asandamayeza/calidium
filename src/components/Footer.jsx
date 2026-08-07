export default function Footer({ navigate }) {
  return (
    <footer
      className="py-12 px-6"
      style={{ background: '#2c1f14' }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <h3
              className="mb-3 tracking-[0.3em] text-lg font-bold"
              style={{ fontFamily: "'Playfair Display', Georgia, serif", color: '#e4bfb0' }}
            >
              CALIDIUM
            </h3>
            <p
              className="text-xs leading-relaxed max-w-xs"
              style={{ color: '#a08060', fontFamily: "'Montserrat', system-ui, sans-serif" }}
            >
              Precision wig installation, styling &amp; customization. Elevating your look with artistry and care.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4
              className="text-xs font-bold uppercase tracking-[0.2em] mb-4"
              style={{ color: '#e4bfb0', fontFamily: "'Montserrat', system-ui, sans-serif" }}
            >
              Navigation
            </h4>
            <div className="space-y-2">
              {[
                { label: 'Home', page: 'home' },
                { label: 'Book an Appointment', page: 'booking' },
                { label: "Hours & T&C's", page: 'contact' },
              ].map((l) => (
                <button
                  key={l.label}
                  onClick={() => navigate(l.page)}
                  className="block text-xs font-medium transition-colors hover:opacity-70"
                  style={{ color: '#a08060', fontFamily: "'Montserrat', system-ui, sans-serif" }}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-xs font-bold uppercase tracking-[0.2em] mb-4"
              style={{ color: '#e4bfb0', fontFamily: "'Montserrat', system-ui, sans-serif" }}
            >
              Contact
            </h4>
            <div className="space-y-2 text-xs" style={{ color: '#a08060', fontFamily: "'Montserrat', system-ui, sans-serif" }}>
              <p>7 Intuzuma Road, KwaMashu, 4359</p>
              <p>084-735-0534</p>
              <a
                href="https://instagram.com/calidium_hair"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition-opacity hover:opacity-70"
                style={{ color: '#b8953a' }}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <rect x="1" y="1" width="12" height="12" rx="3.5" stroke="#b8953a" strokeWidth="1.2"/>
                  <circle cx="7" cy="7" r="2.5" stroke="#b8953a" strokeWidth="1.2"/>
                  <circle cx="10.5" cy="3.5" r="0.75" fill="#b8953a"/>
                </svg>
                @calidium_hair
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="border-t pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderColor: 'rgba(160, 128, 96, 0.2)' }}
        >
          <p
            className="text-xs"
            style={{ color: '#6b4f3a', fontFamily: "'Montserrat', system-ui, sans-serif" }}
          >
            &copy; 2024 CALIDIUM. All rights reserved.
          </p>
          <p
            className="text-xs italic"
            style={{ color: '#6b4f3a', fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Precision. Luxury. Artistry.
          </p>
        </div>
      </div>
    </footer>
  )
}