import { useEffect, useState } from 'react'
import { findings, model, projects, stories, work } from './content'
import './App.css'

const contact = 'mailto:contact@evencargo.in'
const partner = contact + '?subject=Partner%20with%20Even%20Cargo'
const copyrightYear = new Date().getFullYear()
const photoCredit = 'https://www.shethepeople.tv/news/meet-the-man-behind-an-all-women-workforce/'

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

function Photo({ src, alt }) {
  const [failed, setFailed] = useState(false)
  return <figure className="photo">
    {failed
      ? <a className="photo-fallback" href={photoCredit}>See Even Cargo’s delivery associates ↗</a>
      : <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />}
  </figure>
}

const cities = {
  Delhi: '28.61,77.21',
  Aizawl: '23.73,92.72',
  Chandigarh: '30.73,76.78',
  Shimla: '31.10,77.17',
  Surat: '21.17,72.83',
  Bhubaneswar: '20.30,85.82',
}

function FootprintMap() {
  const [city, setCity] = useState('Delhi')
  const marker = cities[city]
  const params = new URLSearchParams({ bbox: '67,7,98,37', layer: 'mapnik', marker })
  const [lat, lon] = marker.split(',')
  return <div className="footprint">
    <label htmlFor="map-city">Explore selected cities where we’ve worked</label>
    <select id="map-city" value={city} onChange={event => setCity(event.target.value)}>
      {Object.keys(cities).map(option => <option key={option}>{option}</option>)}
    </select>
    <iframe className="map" title={'Map of India highlighting ' + city} loading="lazy"
      src={'https://www.openstreetmap.org/export/embed.html?' + params} />
    <p className="map-caption"><a href={'https://www.openstreetmap.org/?mlat=' + lat + '&mlon=' + lon + '#map=6/' + lat + '/' + lon}>View {city} on OpenStreetMap ↗</a></p>
  </div>
}

function Actions({ explore = true, partnership = true, touch = false }) {
  return <div className="actions">
    {explore && <a className="button" href="/#work">Explore Our Work <span aria-hidden="true">↗</span></a>}
    {partnership && <a className={explore ? 'button outline' : 'button'} href={partner}>Partner With Us</a>}
    {touch && <a className="button outline" href={contact}>Get In Touch</a>}
  </div>
}

const findingImages = {
  'Mobility: The First Step Towards Employment': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTva5b1EQaCTQYSsHLbDL320JsO6LxyK9Vj_kbGra07lA&s=10',
  'Beyond Income: Greater Agency and Independence': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7df-NiDIsXZD79I3F0n7VN7kskdl2VOlsX1YSqcmqZA&s=10',
}

function Section({ label, title, children, tone = '', id, image, intro }) {
  const heading = <div><p className="eyebrow">{label}</p><h2>{title}</h2>{intro && <p>{intro}</p>}</div>
  return <section className={'section ' + tone} id={id}><div className="wrap">
    {image ? <div className="split">
      {heading}
      <img className="finding-image" src={image} alt="" loading="lazy" />
    </div> : heading}
    {children}
  </div></section>
}

function Stats({ items }) {
  return <dl className="stats">{items.map(([value, label]) => <div key={label}><dt>{value}</dt><dd>{label}</dd></div>)}</dl>
}

function Cards({ items }) {
  return <div className="cards">{items.map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
}

function Home() {
  return <>
    <section className="hero"><div className="wrap split">
      <div>
        <h1>Empowering Women. <em>Delivering Change.</em></h1>
        <p className="lead">Making the Gig Economy Work for Women.</p>
        <p>Since 2016, we have been working to create dignified employment opportunities for women in India’s logistics and delivery ecosystem.</p>
        <p>We believe every woman deserves the opportunity to work, earn and build an independent future.</p>
        <Actions />
      </div>
      <div className="photo home-banner">
        <img src="https://webfiles.amrita.edu/2025/12/women-empowerment.jpg" alt="" fetchPriority="high" />
      </div>
    </div></section>

    <Section label="Our Impact" title="Ten Years. Countless Journeys." tone="orange home-impact">
      <div className="split">
        <div>
          <p className="lead">A decade of breaking barriers. A decade of building pathways. A decade of moving women forward.</p>
          <p>Started in 2016 as India’s first all-women logistics company, Even Cargo set out to challenge traditional assumptions about women’s participation in logistics and delivery.</p>
          <p>Over the last ten years, we have built pathways for women to access mobility, skills and employment, working across cities and communities in India.</p>
        </div>
        <Photo src="https://img-cdn.publive.online/fit-in/1280x720/filters:format(webp)/shethepeople/media/post_banners/K4c2MBmd7SUYQnWyPLov.jpg" alt="An Even Cargo delivery associate handing over a package" />
      </div>
      <Stats items={[[ '10,000+', 'Women employed'], ['18', 'Cities across India'], ['10 Years', 'Of creating opportunities for women']]} />
      <a className="text-link" href="/impact">See Our Impact <span aria-hidden="true">↗</span></a>
    </Section>

    <Section label="Our Journey" title="From a bold idea in 2016 to a bigger ambition for the future.">
      <Cards items={[
        ['2016–2025 · Breaking barriers in logistics', 'Building pathways for women in last-mile delivery, mobility and logistics.'],
        ['2026 onwards · Making the Gig Economy Work for Women', 'Taking our experience beyond logistics to address the larger barriers that prevent women from accessing employment opportunities in the gig economy.'],
      ]} />
    </Section>

    <Section label="Our Philosophy" title="Mobility + Skills = Dignified Livelihoods" tone="tint">
      <p>We believe that training alone cannot create sustainable employment.</p>
      <p>Women need access to mobility, relevant skills and actual employment opportunities.</p>
      <Cards items={[
        ['Mobility', 'Making transportation and mobility accessible to women.'],
        ['Skills', "Building capabilities relevant to today's and tomorrow's workforce."],
        ['Dignified Livelihoods', 'Connecting women to meaningful employment and income opportunities.'],
      ]} />
    </Section>

    <Section label="What We Do" title="Creating pathways from skills to employment." id="work"><Cards items={work} /></Section>

    <Section label="Our Next Chapter" title="Making the Gig Economy Work for Women." tone="dark">
      <p className="lead">The world of work is changing. We want women to be part of that change.</p>
      <p>Our experience in logistics has given us an understanding of the barriers women face in accessing employment. We are taking this experience forward to build a more inclusive gig economy.</p>
      <Actions partnership={false} />
    </Section>

    <Section label="Our Partners" title="Building change through partnerships." tone="tint">
      <ul className="partners"><li>Don Bosco Mondo</li><li>Lodha Industrial &amp; Logistics Park</li><li>GIZ India</li><li>Women &amp; Child Development Department, Government of Mizoram</li></ul>
    </Section>

    <Section label="Work With Us" title="The future of work must work for women." tone="orange" id="contact">
      <p>Join us in creating a more inclusive and accessible employment ecosystem.</p>
      <Actions explore={false} touch />
    </Section>
  </>
}

function Impact() {
  return <>
    <section className="hero"><div className="wrap split">
      <div><p className="eyebrow">Our Impact</p><h1>10 Years. <em>Countless Journeys.</em></h1>
        <p className="lead">A decade of breaking barriers, building pathways and creating opportunities for women.</p>
        <p>Our impact goes beyond employment numbers. It is reflected in the women who gained mobility, the families whose incomes improved, the workplaces that became more inclusive and the opportunities we helped open up.</p>
      </div>
      <div className="photo">
        <img src="https://images.news18.com/ibnlive/uploads/2022/03/women-164663105116x9.jpg?impolicy=website&width=400&height=225" alt="" fetchPriority="high" />
      </div>
    </div></section>

    <Section label="Employment Footprint" title="Our Impact by the Numbers" tone="orange">
      <Stats items={[
        ['10,821', 'Women placed in last-mile logistics and supply chain roles across India.'],
        ['89%', 'Average family income growth among deployed women.'],
        ['85%', 'Retention rate.'], ['18 Cities', 'Our employment footprint across India.'],
      ]} />
      <FootprintMap />
    </Section>

    {findings.map(({ label, title, intro, stats, closing }, index) =>
      <Section key={label} label={label} title={title} intro={intro} image={findingImages[label]} tone={index % 2 ? 'tint' : ''}>
        <Stats items={stats} /><p>{closing}</p>
      </Section>
    )}

    <Section label="Our Employment Model" title="From being unemployed and underconfident to skilled, employed and confident." tone="dark">
      <ol className="process">{model.map(([title, body]) => <li key={title}><h3>{title}</h3><p>{body}</p></li>)}</ol>
    </Section>

    <Section label="Mahila Rozgar Maah" title="Taking employment opportunities to women across India." tone="tint">
      <p>Launched in 2023, Mahila Rozgar Maah is Even Cargo’s annual pan-India employment mobilisation campaign.</p>
      <Cards items={[
        ['Mobilise', 'Community outreach and identification of women.'],
        ['Train', 'Industry-ready mobility and logistics training, supported by financial and digital literacy.'],
        ['Place', 'Employer matching, documentation, onboarding and post-placement support.'],
      ]} />
      <h3 className="reach">Women reached through campaign mobilisation</h3>
      <Stats items={[[ '800+', 'Edition 1 · 2 states'], ['2,100+', 'Edition 2 · 3 states'], ['4,400+', 'Edition 3 · 5 states'], ['10,000', 'Edition 4 · 10 states']]} />
    </Section>

    <Section label="Institutionalising Inclusion" title="Equipping organisations to absorb more women into the workforce.">
      <p>Over the years, our work has expanded beyond direct employment to supporting organisations in building more inclusive workplaces.</p>
      <Cards items={projects.map(([name, year, description]) => [name + ' · ' + year, description])} />
    </Section>

    <Section label="Women’s Stories" title="Every number has a story." tone="tint">
      <ul className="story-list">{stories.map(([name, city]) => <li key={name}><strong>{name}</strong><span>{city}</span></li>)}</ul>
    </Section>

    <Section label="Our Journey Continues" title="Ten years of learning, building and opening doors for women in spaces where they were once unseen." tone="orange"
      intro="We want to take what we have learnt over the last decade and make the wider gig economy work for women."
      image="https://assets.aboutamazon.com/30/35/aa068a23473c92b99c9c74e39dce/womansworld-filmstill-amazon-mothers-day.jpg">
      <Actions />
    </Section>
  </>
}

export default function App() {
  const impact = /^\/impact\/?$/.test(window.location.pathname)
  useEffect(() => {
    document.title = impact ? 'Our Impact | Even Cargo' : 'Even Cargo | Empowering Women. Delivering Change.'
  }, [impact])

  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header><div className="wrap header">
      <Wordmark />
      <nav aria-label="Main navigation">
        <a href="/" aria-current={impact ? undefined : 'page'}>Home</a>
        <a href="/#work">Our Work</a>
        <a href="/impact" aria-current={impact ? 'page' : undefined}>Our Impact</a>
        <a className="button" href={partner}>Partner With Us <span aria-hidden="true">↗</span></a>
      </nav>
    </div></header>
    <main id="main">{impact ? <Impact /> : <Home />}</main>
    <footer><div className="wrap">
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
  </>
}


