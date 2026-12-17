import Hero from '../sections/Hero'
import JobVideos from '../sections/JobVideos'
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
      <Services />
      <JobVideos />
      <WhyUs />
      <Reviews />
      <WebsitePackages />
      <LeadForm />
      <ServiceArea />
    </>
  )
}
