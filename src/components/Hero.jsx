export default function Hero({ navigate }) {
  return (
    <section
      className="relative w-full flex flex-col items-center justify-center overflow-hidden"
      style={{ minHeight: '100vh', background: '#000' }}
    >
      {/* Background Video with absolute positioning, full coverage, and a lighter overlay/shadow for text readability */}
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/imports/calidium.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {/* Lighter gradient overlay to ensure text contrast while keeping the video more visible */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(160deg, rgba(253,248,246,0.50) 0%, rgba(248,237,232,0.55) 45%, rgba(228,191,176,0.60) 100%)',
            backdropFilter: 'brightness(1.02)',
          }}
        />
      </div>

      {/* Radial glow behind content */}
      <div
        className="absolute z-1"
        style={{
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '70vmin',
          height: '70vmin',
          background: 'radial-gradient(circle, rgba(253,248,246,0.6) 0%, transparent 70%)',
          borderRadius: '50%',
        }}
      />

      {/* Main content container */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center" style={{ marginTop: '4rem' }}>
        
        {/* Main Title: CALIDIUM with "Beauty Studio" underneath in small */}
        <div className="flex flex-col items-center mb-8">
          <h2
            className="tracking-[0.15em] uppercase leading-none"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              color: '#2c1f14',
              fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
              fontWeight: 700,
            }}
          >
            CALIDIUM
          </h2>
          <span
            className="tracking-[0.35em] uppercase mt-2 text-[10px] sm:text-xs font-semibold"
            style={{
              color: '#8a6245',
              fontFamily: "'Montserrat', system-ui, sans-serif",
            }}
          >
            Beauty Studio
          </span>
        </div>

        {/* Tagline */}
        <p
          className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.3em] mb-6"
          style={{ color: '#8a6245', fontFamily: "'Montserrat', system-ui, sans-serif" }}
        >
          Precision &amp; Luxury · KwaMashu
        </p>

        {/* Headline */}
        <h1
          className="mb-4 leading-tight max-w-xl"
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            color: '#2c1f14',
            fontSize: 'clamp(1.5rem, 3.5vw, 2.6rem)',
            fontWeight: 700,
          }}
        >
          Elevate Your Style.{' '}
          <span style={{ fontStyle: 'italic', fontWeight: 400 }}>
            Precision and Luxury
          </span>{' '}
          at Calidium.
        </h1>

        <p
          className="mb-8 max-w-sm leading-relaxed text-xs sm:text-sm font-medium"
          style={{ color: '#6b4f3a', fontFamily: "'Montserrat', system-ui, sans-serif" }}
        >
          Professional wig installation, styling &amp; customization.
          Elevating your look with care, precision, and artistry.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <button
            onClick={() => navigate('booking')}
            className="px-8 py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] transition-all duration-200 hover:opacity-85 shadow-md"
            style={{
              background: '#b8953a',
              color: '#fdf8f6',
              fontFamily: "'Montserrat', system-ui, sans-serif",
              borderRadius: '2px',
            }}
          >
            Book Your Experience
          </button>
          <button
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] border transition-all duration-200 hover:bg-white/30 shadow-sm backdrop-blur-sm"
            style={{
              borderColor: 'rgba(44,31,20,0.3)',
              color: '#2c1f14',
              fontFamily: "'Montserrat', system-ui, sans-serif",
              borderRadius: '2px',
            }}
          >
            View Services
          </button>
        </div>
      </div>

      {/* Decorative hairline rule */}
      <div
        className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        style={{ opacity: 0.6 }}
      >
        <div className="w-px h-10" style={{ background: 'linear-gradient(to bottom, transparent, #b8953a)' }} />
        <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
          <circle cx="7" cy="7" r="2.5" stroke="#b8953a" strokeWidth="1.2" />
        </svg>
      </div>
    </section>
  )
}