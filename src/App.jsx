import { LanguageProvider } from './i18n/LanguageProvider.jsx'
import { useLanguage } from './i18n/LanguageContext.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'

function Page() {
  const { t } = useLanguage()

  return (
    <>
      <Header />
      <main>
        <Hero />
        {/* Placeholder: the work section will be built in a later step */}
        <section id="work" aria-label={t.work.label}></section>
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
