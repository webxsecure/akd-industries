import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './components/layout/Header'
import Hero from './IndexPage/HeroSection'
import About from './IndexPage/AboutSection'
import Services from './IndexPage/ServicesSection'
import Product from './IndexPage/ProductSection'
import ClientSlider from './IndexPage/ClientSection'
import WhyChooseUs from './indexPage/WhychooseUs'
import Applications from './indexPage/IndustrySection'
import FAQ from './indexPage/Faq'
import Footer from './components/layout/Footer'


function App() {
  const [count, setCount] = useState(0)

  return (
  <>
    <a
  href="https://wa.me/917378170924?text=Hello%20AKD%20Industries%2C%20I%20am%20interested%20in%20your%20machines"
  target="_blank"
  rel="noopener noreferrer"
  className="fixed bottom-5 right-5 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl shadow-lg z-50 transition"
>
  WhatsApp
</a>
 <Header />

 <Hero />
  <ClientSlider />
 <About />
 <Services />
 <Product />
 <WhyChooseUs />
 <Applications />
 <FAQ />
 <Footer />
  </>
  )
}

export default App
