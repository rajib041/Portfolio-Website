// Each plate uses the same local coordinates, translated down by one level.
function Plate({ y, label, children }) {
  return <g transform={'translate(225 ' + y + ')'}>
    <use href="#tile" y="16" fill="#051431" stroke="#255ec3"/>
    <path d="M-151 0v16L0 91l151-75V0" fill="url(#edge)" stroke="#408bff"/>
    <use href="#tile" fill="url(#face)" stroke="#71bbff" strokeWidth="1.6"/>
    <use href="#tile" fill="url(#mesh)"/>
    <use href="#tile" transform="scale(.89)" fill="none" stroke="#5099ff" opacity=".5"/>
    {children}
    <g fill="#7cdcff" filter="url(#light)">
      {[0,1,2].map(i => <circle key={i} cx={-123+i*10} cy={22+i*5} r="2.3"/>)}
      <path d="M33 68l76-38" stroke="#529eff" strokeWidth="3"/>
    </g>
    <path d="M114 -13h48l23 -23h27" stroke="#497cc5" fill="none"/>
    <circle cx="114" cy="-13" r="3" fill="#a3dbff" filter="url(#light)"/>
    <text x="218" y="-32" fill="#a4c7fc" fontSize="12" letterSpacing="1.5">{label}</text>
  </g>
}

export default function Architecture() {
  return <svg className="architecture" viewBox="0 0 530 490" aria-hidden="true">
    <defs>
      <linearGradient id="face" x2=".8" y2="1">
        <stop stopColor="#0a1938"/><stop offset=".6" stopColor="#0b2e68"/><stop offset="1" stopColor="#1255bd"/>
      </linearGradient>
      <linearGradient id="edge">
        <stop stopColor="#10377d"/><stop offset=".49" stopColor="#061535"/>
        <stop offset=".51" stopColor="#174daa"/><stop offset="1" stopColor="#071836"/>
      </linearGradient>
      <pattern id="mesh" width="20" height="10" patternUnits="userSpaceOnUse">
        <path d="M0 5 10 0 20 5 10 10Z" stroke="#63adff" strokeWidth=".5" opacity=".32" fill="none"/>
      </pattern>
      <filter id="light" x="-100%" y="-100%" width="300%" height="300%">
        <feGaussianBlur stdDeviation="4" result="blur"/>
        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <path id="tile" d="M-147 -5 -10 -73Q0 -78 10 -73L147 -5Q157 0 147 5L10 73Q0 78 -10 73L-147 5Q-157 0 -147 -5Z"/>
    </defs>
    <g stroke="#22519b" fill="none">
      <use href="#tile" transform="translate(225 369) scale(1.25)"/>
      <path d="M10 302l206 103 243-121M34 454l321-160 104 52M6 365l138-69 320 160M80 469l315-157"/>
      <path d="M74 107v244M376 107v244M225 36v410M139 66v245M311 66v245" strokeDasharray="4 6" stroke="#549bff"/>
    </g>
    <Plate y={352} label="DATABASE">
      <g fill="#103779" stroke="#91ccff" strokeWidth="3">
        {[0,-13,-26].map(y => <path key={y} transform={'translate(0 '+y+')'} d="M-32 0v14a32 11 0 0 0 64 0V0Z"/>)}
        <ellipse cy="-26" rx="32" ry="11" fill="#3476d9"/>
      </g>
    </Plate>
    <Plate y={230} label="SERVER">
      <g transform="matrix(1 .48 -1 .48 0 0)" stroke="#a5daff" fill="#0d316c" strokeWidth="3">
        {[-30,3].map(y => <g key={y}><rect x="-36" y={y} width="72" height="25" rx="5"/>
          <circle cx="-24" cy={y+12} r="2" fill="white"/></g>)}
      </g>
    </Plate>
    <Plate y={108} label="CLIENT">
      <path d="M-22 -18 -53 0 -22 18M22 -18 53 0 22 18M11 -27 -11 27" stroke="#c9edff"
        strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" filter="url(#light)"/>
    </Plate>
    {[74,376].map(x => <circle key={x} className="signal" cx={x} cy="130" r="4" fill="#c2ecff" filter="url(#light)"/>)}
  </svg>
}
