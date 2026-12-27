import { useState } from 'react'
import Navbar from './components/Navbar'
import RequestPath from './components/RequestPath'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Certificates from './components/Certificates'
import Contact from './components/Contact'
import { profile, sections } from './data/portfolio'

const components = { about: About, skills: Skills, projects: Projects, certificates: Certificates, contact: Contact }

export default function App() {
  const [active, setActive] = useState('about')
  return <>
    <a className="skip" href="#about">Skip to content</a>
    <Navbar active={active}/>
    <main className="wrap">
      <RequestPath onActive={setActive}/>
      {sections.map(([id, title, method, path]) => {
        const Content = components[id]
        return <section key={id} id={id} aria-label={title}>
          <div className="endpoint"><span>{method}</span>{path}</div>
          {id === 'about' ? <div className="about-label">{title}</div> : <h2>{title}</h2>}
          <Content/>
        </section>
      })}
    </main>
    <footer className="wrap">© {profile.name}<a href="#about">Back to top ↑</a></footer>
  </>
}
