import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Characters } from '@/components/characters'
import { Gallery } from '@/components/gallery'
import { Footer } from '@/components/footer'
import { Navigation } from '@/components/navigation'

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <Characters />
      <Gallery />
      <Footer />
    </main>
  )
}
