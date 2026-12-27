import { ChevronDown, ArrowUpRight } from 'lucide-react'
import { projects } from '../data/portfolio'
import { Resource } from './Navbar'
import { Tags } from './Skills'

export default function Projects() {
  return projects.map((project, index) => <article key={project.name}>
    <div className="meta">SERVICE {String(index + 1).padStart(2, '0')} <span>{project.role}</span></div>
    {project.pending ? <p>{project.name}</p> : <>
      <h3>{project.name} <small>{project.alias}</small></h3>
      <p>{project.summary}</p>
      <Tags items={project.tech.slice(0, 4)}/>
      <details>
        <summary>Explore architecture <ChevronDown size={18}/></summary>
        <h4>Service flow</h4>
        <ol className="flow">{project.flow.map(step => <li key={step}>{step}</li>)}</ol>
        <h4>My role</h4><p>{project.role}</p>
        <h4>Features</h4><p>{project.features}</p>
        <h4>Engineering decisions</h4><p>{project.decisions || '[Details pending confirmation]'}</p>
        <h4>Full stack</h4><Tags items={project.tech}/>
      </details>
      <div className="socials">
        <Resource href={project.github}>GitHub <ArrowUpRight/></Resource>
        <Resource href={project.demo}>Live demo <ArrowUpRight/></Resource>
      </div>
    </>}
  </article>)
}
