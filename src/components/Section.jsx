export function Section({ label, title, children, tone = '', id, image, intro }) {
  const heading = <div><p className="eyebrow">{label}</p><h2>{title}</h2>{intro && <p>{intro}</p>}</div>
  return <section className={'section ' + tone} id={id}><div className="wrap">
    {image ? <div className="split">
      {heading}
      <img className="finding-image" src={image} alt="" loading="lazy" />
    </div> : heading}
    {children}
  </div></section>
}

export function Stats({ items }) {
  return <dl className="stats">{items.map(([value, label]) => <div key={label}><dt>{value}</dt><dd>{label}</dd></div>)}</dl>
}

export function Cards({ items }) {
  return <div className="cards">{items.map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
}
