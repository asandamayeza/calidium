const galleryImages = [
  { id: 1, src: '/imports/58db96cf-d2af-4138-8c07-03fc2a18e3dc.jpeg', alt: 'Styled install with curls', span: 'tall' },
  { id: 2, src: '/imports/67d7456b-f8e6-4fe4-91ce-bf2df7869e8b.jpeg', alt: 'Basic install — sleek straight', span: 'normal' },
  { id: 3, src: '/imports/23e70257-2ea2-42f8-ab80-8238d2b2546e.jpeg', alt: 'Straight-curly hair install', span: 'normal' },
  { id: 4, src: '/imports/7946d0cb-fa29-48fc-8dda-bef35c2e0fb4.jpeg', alt: 'Lace front ponytail install', span: 'tall' },
  { id: 5, src: '/imports/fa7d2948-f60c-47fe-882d-af16fb63b0b9.jpeg', alt: 'Styled install no curls', span: 'normal' },
  { id: 6, src: '/imports/9f2c7d68-c4fd-4222-a7b9-7199a14a5708.jpeg', alt: 'Styling — sleek laid back', span: 'normal' },
  { id: 7, src: '/imports/58db96cf-d2af-4138-8c07-03fc2a18e3dc.jpeg', alt: 'Styling and trim — ombre straight', span: 'normal' },
  { id: 8, src: '/imports/ae3cf81e-fdec-4eea-8719-edca4d9a1c0e.jpeg', alt: 'Styled install with bouncy curls', span: 'normal' },
]

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="py-24 px-6"
      style={{ background: '#f8ede8' }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p
            className="text-xs font-semibold uppercase tracking-[0.3em] mb-3"
            style={{ color: '#b8953a', fontFamily: "'Montserrat', system-ui, sans-serif" }}
          >
            Portfolio
          </p>
          <h2
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              color: '#2c1f14',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 700,
            }}
          >
            Our Work
          </h2>
        </div>

        {/* Masonry-style grid */}
        <div
          className="grid gap-3"
          style={{
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gridAutoRows: '220px',
            gridAutoFlow: 'dense',
          }}
        >
          {galleryImages.map((img) => (
            <div
              key={img.id}
              className="overflow-hidden group"
              style={{
                borderRadius: '3px',
                gridRow: img.span === 'tall' ? 'span 2' : 'span 1',
                background: '#e4bfb0',
              }}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-130"
                style={{ objectPosition: 'center 50%' }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}