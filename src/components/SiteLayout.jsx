import { useState } from 'react'
import { contact, partner } from '../contact'

const copyrightYear = new Date().getFullYear()

function Wordmark() {
  const [logoFailed, setLogoFailed] = useState(false)
  return <a href="/" className="wordmark" aria-label="Even Cargo homepage">
    {logoFailed ? <span className="brand-icon" aria-hidden="true">↗</span> :
      <img className="brand-logo"
        src="https://evencargo.in/static/media/even-cargo-logo.c9ecb4a2e0830bea9a45.png"
        alt="" onError={() => setLogoFailed(true)} />}
    <span className="brand-name">Even Cargo</span>
  </a>
}

export function SiteHeader({ impact }) {
  return <header><div className="wrap header">
      <Wordmark />
      <nav aria-label="Main navigation">
        <a href="/" aria-current={impact ? undefined : 'page'}>Home</a>
        <a href="/#work">Our Work</a>
        <a href="/impact" aria-current={impact ? 'page' : undefined}>Our Impact</a>
        <a className="button" href={partner}>Partner With Us <span aria-hidden="true">↗</span></a>
      </nav>
    </div></header>
}

export function SiteFooter() {
  return <footer><div className="wrap">
      <div className="footer-grid">
        <div className="footer-brand">
          <Wordmark />
          <p>Creating pathways to mobility, skills and dignified employment for women across India.</p>
        </div>
        <div className="footer-links">
          <h2>Explore</h2>
          <a href="/">Home</a>
          <a href="/#work">Our Work</a>
          <a href="/impact">Our Impact</a>
        </div>
        <div className="footer-links">
          <h2>Get in touch</h2>
          <a href={contact}>contact@evencargo.in</a>
          <a href="https://www.linkedin.com/company/even-cargo">LinkedIn <span aria-hidden="true">↗</span></a>
          <a className="button" href={partner}>Partner With Us <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="footer-bottom"><small>© {copyrightYear} Even Cargo</small></div>
    </div></footer>
}
