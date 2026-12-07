import GrainOverlay from './components/GrainOverlay'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import CryptoVault from './components/CryptoVault'
import FaceDemoVerification from './components/FaceDemoVerification'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="dark min-h-screen bg-shadow-900 overflow-x-hidden">
      <GrainOverlay />
      <Navbar />
      <main>
        <HeroSection />
        <CryptoVault />
        <FaceDemoVerification />
      </main>
      <Footer />
    </div>
  )
}
