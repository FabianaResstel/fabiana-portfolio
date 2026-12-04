import { LanguageProvider } from './i18n/LanguageProvider.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Work from './components/Work.jsx'

function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <section id="work" aria-labelledby="work-title">
          <Work />
        </section>
      </main>
    </>
  )
}

function App() {
  return (
    <LanguageProvider>
      <Page />
    </LanguageProvider>
  )
}

export default App
