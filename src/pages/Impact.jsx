import { findings, model, projects, stories } from '../content'
import { Actions } from '../components/Actions'
import { FootprintMap } from '../components/FootprintMap'
import { Cards, Section, Stats } from '../components/Section'

const findingImages = {
  'Mobility: The First Step Towards Employment': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTva5b1EQaCTQYSsHLbDL320JsO6LxyK9Vj_kbGra07lA&s=10',
  'Beyond Income: Greater Agency and Independence': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7df-NiDIsXZD79I3F0n7VN7kskdl2VOlsX1YSqcmqZA&s=10',
}

export function Impact() {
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
