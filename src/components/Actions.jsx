import { contact, partner } from '../contact'

export function Actions({ explore = true, partnership = true, touch = false }) {
  return <div className="actions">
    {explore && <a className="button" href="/#work">Explore Our Work <span aria-hidden="true">↗</span></a>}
    {partnership && <a className={explore ? 'button outline' : 'button'} href={partner}>Partner With Us</a>}
    {touch && <a className="button outline" href={contact}>Get In Touch</a>}
  </div>
}
