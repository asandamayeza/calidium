import Hero from './Hero'
import Services from './Services'
import Gallery from './Gallery'

export default function HomePage({ navigate, onSelectService }) {
  return (
    <main>
      <Hero navigate={navigate} />
      <Services onSelectService={onSelectService} navigate={navigate} />
      <Gallery />
    </main>
  )
}