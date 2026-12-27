import { certificates } from '../data/portfolio'
import { Resource } from './Navbar'

export default function Certificates() {
  return <ul className="log">
    {certificates.map(({ title, date, issuer, url }) => <li key={title + date}>
      <span className="meta">{date}</span>
      <div><strong>{title}</strong><div>{issuer}</div></div>
      <Resource href={url}>Verify ↗</Resource>
    </li>)}
  </ul>
}
