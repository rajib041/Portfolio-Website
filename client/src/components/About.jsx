import { useState } from 'react'
import { ArrowDown, Github, Linkedin, Mail, MapPin, GraduationCap, ArrowUpRight } from 'lucide-react'
import { profile } from '../data/portfolio'
import { Resource } from './Navbar'
import Architecture from './Architecture'

export function Socials() {
  return <div className="socials">
    <Resource href={profile.github}><Github/>GitHub</Resource>
    <Resource href={profile.linkedin}><Linkedin/>LinkedIn</Resource>
    <Resource href={profile.email && 'mailto:' + profile.email}><Mail/>Email</Resource>
  </div>
}

export default function About() {
  const [photoFailed, setPhotoFailed] = useState(false)
  return <>
    <div className="intro">
      <h1>{profile.name}<span>.</span></h1>
      <p className="headline">{profile.headline}</p>
      <p className="bio">{profile.bio}</p>
      <div className="facts"><span><MapPin/>{profile.location}</span>
        <span title={profile.degree + ' · ' + profile.college}><GraduationCap/>B.Tech IT · {profile.graduation}</span>
      </div>
      <div className="actions">
        <a className="button primary" href="#projects">View Projects <ArrowDown/></a>
        <a className="button" href="#contact">Contact Me <ArrowUpRight/></a>
      </div>
      <Socials/>
    </div>
    {profile.photo && !photoFailed ? (
      <img className="portrait" src={profile.photo} alt={profile.name}
        width="400" height="400" fetchPriority="high" onError={() => setPhotoFailed(true)}/>
    ) : <Architecture/>}
  </>
}
