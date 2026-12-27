import { useState } from 'react'
import { ArrowUpRight, Menu, X, SquareTerminal } from 'lucide-react'
import { profile, sections } from '../data/portfolio'

export function Resource({ href, children, className = '', ...linkProps }) {
  if (href) return <a className={className} href={href} {...linkProps}>{children}</a>
  return <span className={className + ' missing'}>{children}
    <span className="pending">Pending</span>
  </span>
}

export default function Navbar({ active }) {
  const [open, setOpen] = useState(false)
  return <header onKeyDown={event => { if (event.key === 'Escape') setOpen(false) }}>
    <div className="bar wrap" onClick={event => { if (event.target.closest('a')) setOpen(false) }}>
      <a className="brand" href="#about"><SquareTerminal size={30}/>{profile.name}</a>
      <button className="menu" aria-expanded={open} aria-controls="navigation" aria-label="Toggle navigation"
        onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      <nav id="navigation" className={open ? 'open' : ''}>
        {sections.map(([id, title]) => <a key={id} href={'#' + id}
          aria-current={active === id ? 'location' : undefined}>{title}</a>)}
      </nav>
      <Resource className="button resume" href={profile.resume} target="_blank"
        rel="noopener noreferrer" aria-label="Resume (opens in a new tab)">
        Resume <ArrowUpRight/>
      </Resource>
    </div>
  </header>
}
