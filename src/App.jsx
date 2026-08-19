import { useState, useMemo } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import Services from './components/Services'
import Process from './components/Process'
import Reviews from './components/Reviews'
import ServiceArea from './components/ServiceArea'
import LeadForm from './components/LeadForm'
import Footer from './components/Footer'

function App() {
  const baseNum = useMemo(() => 10480 + Math.floor(Math.random() * 40), [])
  const [submitted, setSubmitted] = useState(false)

  return (
    <>
      <Header />
      <Hero baseNum={baseNum} />
      <TrustBar />
      <Services />
      <Process />
      <Reviews />
      <ServiceArea />
      <LeadForm baseNum={baseNum} submitted={submitted} setSubmitted={setSubmitted} />
      <Footer />
    </>
  )
}

export default App
