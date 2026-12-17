import RoadLine from '../components/RoadLine'
import Hero from '../sections/Hero'
import LeadForm from '../sections/LeadForm'
import Reviews from '../sections/Reviews'
import ServiceArea from '../sections/ServiceArea'
import Services from '../sections/Services'
import WebsitePackages from '../sections/WebsitePackages'
import WhyUs from '../sections/WhyUs'

export default function HomePage() {
  return (
    <>
      <Hero />
      <RoadLine />
      <Services />
      <WhyUs />
      <Reviews />
      <WebsitePackages />
      <LeadForm />
      <ServiceArea />
    </>
  )
}
