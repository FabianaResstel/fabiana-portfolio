import { LanguageProvider } from './i18n/LanguageProvider.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Work from './components/Work.jsx'
import Services from './components/Services.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Policies from './components/Policies.jsx'
import Footer from './components/Footer.jsx'
import StickyContactBar from './components/StickyContactBar.jsx'

function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <section id="work" aria-labelledby="work-title">
          <Work />
        </section>
        <section id="services" aria-labelledby="services-title">
          <Services />
        </section>
        <section id="about" aria-labelledby="about-title">
          <About />
        </section>
        <section id="contact" aria-labelledby="contact-title">
          <Contact />
        </section>
        <Policies />
      </main>
      <Footer />
      <StickyContactBar />
    </>
  )
}

function App({ language }) {
  return (
    <LanguageProvider language={language}>
      <Page />
    </LanguageProvider>
  )
}

export default App
