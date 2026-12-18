import { work } from '../content'
import { Actions } from '../components/Actions'
import { Photo } from '../components/Photo'
import { Cards, Section, Stats } from '../components/Section'

export function Home() {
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
