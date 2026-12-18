import { useEffect } from 'react'
import { SiteFooter, SiteHeader } from './components/SiteLayout'
import { Home } from './pages/Home'
import { Impact } from './pages/Impact'
import './App.css'

export default function App() {
  const impact = /^\/impact\/?$/.test(window.location.pathname)
  useEffect(() => {
    document.title = impact ? 'Our Impact | Even Cargo' : 'Even Cargo | Empowering Women. Delivering Change.'
  }, [impact])

  return <>
    <a className="skip" href="#main">Skip to content</a>
    <SiteHeader impact={impact} />
    <main id="main">{impact ? <Impact /> : <Home />}</main>
    <SiteFooter />
  </>
}
