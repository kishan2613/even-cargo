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

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return

    const blocks = document.querySelectorAll(
      'main .section > .wrap > :not(.split), main .section > .wrap > .split > *',
    )
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue

        target.classList.add('scroll-revealed')
        observer.unobserve(target)
      }
    })

    blocks.forEach((block, index) => {
      block.dataset.revealFrom = index % 2 === 0 ? 'left' : 'right'
      observer.observe(block)
    })

    return () => observer.disconnect()
  }, [impact])

  return <>
    <a className="skip" href="#main">Skip to content</a>
    <SiteHeader impact={impact} />
    <main id="main">{impact ? <Impact /> : <Home />}</main>
    <SiteFooter />
  </>
}
