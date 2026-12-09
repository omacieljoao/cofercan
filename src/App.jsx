import { useScrollReveal } from './hooks/useScrollReveal'
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import Products from './components/Products/Products'
import About from './components/About/About'
import Applications from './components/Applications/Applications'
import Logistics from './components/Logistics/Logistics'
import History from './components/History/History'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'

function App() {
  useScrollReveal()

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Products />
        <About />
        <Applications />
        <Logistics />
        <History />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
