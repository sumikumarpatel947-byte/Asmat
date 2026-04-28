import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import Cities from '@/components/Cities'
import TrustStats from '@/components/TrustStats'
import About from '@/components/About'
import Services from '@/components/Services'
import WhyChooseUs from '@/components/WhyChooseUs'
import Projects from '@/components/Projects'
import Testimonials from '@/components/Testimonials'
import Founder from '@/components/Founder'
import Blog from '@/components/Blog'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <Cities />
      <TrustStats />
      <About />
      <Services />
      <WhyChooseUs />
      <Projects />
      <Testimonials />
      <Founder />
      <Blog />
      <Contact />
      <Footer />
    </main>
  )
}
