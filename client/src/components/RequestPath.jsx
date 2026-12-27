import { useEffect } from 'react'

export default function RequestPath({ onActive }) {
  useEffect(() => {
    const main = document.querySelector('main')
    const sections = [...main.querySelectorAll('section')]
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')

    function update() {
      const stops = sections.map(section => section.offsetTop)
      const last = stops.at(-1)
      const remaining = document.documentElement.scrollHeight - innerHeight - scrollY
      // Move through the first screen gradually so the packet starts at About.
      const position = remaining <= 1 ? last : Math.min(last, Math.max(0,
        scrollY + Math.min(scrollY * .5, innerHeight * .35) - main.offsetTop))
      const index = stops.findLastIndex(stop => stop <= position)
      main.style.setProperty('--progress', (reduced.matches ? stops[index] : position) + 'px')
      main.style.setProperty('--length', last + 'px')
      sections.forEach((section, i) => section.classList.toggle('visited', i <= index))
      onActive(sections[index].id)
    }
    const observer = new ResizeObserver(update)
    sections.forEach(section => observer.observe(section))
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    reduced.addEventListener('change', update)
    update()
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      reduced.removeEventListener('change', update)
    }
  }, [onActive])

  return <div className="track" aria-hidden="true">
    <svg width="2" height="100%"><line x1="1" x2="1" y2="100%" stroke="#203254" strokeWidth="2"/></svg>
    <div className="progress"><i/></div>
  </div>
}
