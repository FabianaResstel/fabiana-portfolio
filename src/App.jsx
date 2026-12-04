import { LanguageProvider } from './i18n/LanguageProvider.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Work from './components/Work.jsx'
import Services from './components/Services.jsx'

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
      </main>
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
