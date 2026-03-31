import { DashboardPage } from './pages/DashboardPage'
import { Navbar }       from './sections/Navbar'
import { Hero }         from './sections/Hero'
import { BrandTicker }  from './sections/BrandTicker'
import { Problem }      from './sections/Problem'
import { HowItWorks }   from './sections/HowItWorks'
import { Features }     from './sections/Features'
import { Audience }     from './sections/Audience'
import { Testimonials } from './sections/Testimonials'
import { CTA }          from './sections/CTA'
import { DemoDashboard } from './sections/DemoDashboard'
import { Footer }       from './sections/Footer'
import { ChatWidget }   from './components/ChatWidget'

export default function App() {
  if (window.location.pathname.startsWith('/dashboard')) {
    return <DashboardPage />
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BrandTicker />
        <Problem />
        <HowItWorks />
        <Features />
        <Audience />
        <Testimonials />
        <CTA />
        <DemoDashboard />
      </main>
      <Footer />
      <ChatWidget />
    </>
  )
}
