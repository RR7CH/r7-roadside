import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import Services from './sections/Services'
import ServiceArea from './sections/ServiceArea'
import WhyUs from './sections/WhyUs'
import Technicians from './sections/Technicians'
import Reviews from './sections/Reviews'
import LeadForm from './sections/LeadForm'
import Footer from './sections/Footer'

function App() {
  return (
    <div className="min-h-screen bg-rs-black text-rs-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <Services />
      <ServiceArea />
      <WhyUs />
      <Technicians />
      <Reviews />
      <LeadForm />
      <Footer />
    </div>
  )
}

export default App
