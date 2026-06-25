import { useEffect, useState } from 'react'
import { LanguageProvider } from './lib/LanguageContext'
import { useLenis } from './lib/Lenis'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Portfolio from './components/Portfolio'
import Strategy from './components/Strategy'
import Experience from './components/Experience'
import Partners from './components/Partners'
import BuildTogether from './components/BuildTogether'
import Footer from './components/Footer'

function Site() {
  useLenis()
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <Cursor />
      <Navbar />

      <main className="relative grain">
        <Hero />
        <Services />
        <Portfolio />
        <Strategy />
        <Experience />
        <Partners />
        <BuildTogether />
      </main>

      <Footer />

      {/* Loading veil */}
      <LoadingVeil done={loaded} />
    </>
  )
}

/* Elegant loading veil — brand gradient wipe */
function LoadingVeil({ done }: { done: boolean }) {
  return (
    <div
      className="fixed inset-0 z-[1000] bg-void pointer-events-none flex items-center justify-center"
      style={{
        transform: done ? 'translateY(-100%)' : 'translateY(0)',
        transition: 'transform 1s cubic-bezier(0.76, 0, 0.24, 1)',
      }}
    >
      <div
        className="absolute inset-x-0 bottom-0 h-1 gradient-brand"
        style={{
          transform: done ? 'scaleX(1)' : 'scaleX(0)',
          transformOrigin: 'left',
          transition: 'transform 1s ease-out',
        }}
      />
      <div
        className="font-display font-extrabold text-4xl sm:text-6xl tracking-tightest gradient-brand-text"
        style={{
          opacity: done ? 0 : 1,
          transition: 'opacity 0.4s ease',
        }}
      >
        elay
      </div>
    </div>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <Site />
    </LanguageProvider>
  )
}
