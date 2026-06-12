import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Programs from './components/sections/Programs'
import Impact from './components/sections/Impact'
import Testimonials from './components/sections/Testimonials'
import CallToAction from './components/sections/CallToAction'

/**
 * App
 * Root component composing the full "Berkarya untuk Indonesia"
 * landing page from modular section components.
 */
function App() {
  return (
    <div className="min-h-screen bg-white text-slate-800 selection:bg-merah-100">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Programs />
        <Impact />
        <Testimonials />
        <CallToAction />
      </main>
      <Footer />
    </div>
  )
}

export default App
