import { useState } from 'react'
import { Monitor, Server, Database, Sparkles } from 'lucide-react'
import { layers, languages, profile } from '../data/portfolio'

const icons = [Monitor, Server, Database, Sparkles]

export default function Skills() {
  const [selected, setSelected] = useState(1)
  return <>
    <div className="skills">
      <div className="diagram">
        {layers.map(({ name, tools }, index) => {
          const Icon = icons[index]
          return <button key={name} aria-pressed={index === selected} onClick={() => setSelected(index)}>
            <Icon/><strong>{name}</strong><span>{tools}</span>
          </button>
        })}
      </div>
      <div>
        <div aria-live="polite" className="explanation">
          <h3>{layers[selected].name}</h3>
          <p>{layers[selected].detail}</p>
        </div>
        <h3>Languages</h3>
        <Tags items={languages}/>
      </div>
    </div>
    <p className="education">{profile.degree} · {profile.college} · {profile.graduation}</p>
  </>
}

export function Tags({ items }) {
  return <ul className="tags">{items.map(item => <li key={item}>{item}</li>)}</ul>
}
