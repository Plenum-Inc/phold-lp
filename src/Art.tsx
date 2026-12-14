const drawings = {
  Snap: <>
    <rect x="19" y="22" width="21" height="14" rx="4" fill="#ff825c"/>
    <path fill="#ffcc2d" d="M20 31H52L58 21Q59 18 64 18H85Q89 18 91 23L95 31H102Q113 31 113 43V89Q113 101 101 101H20Q8 101 8 89V43Q8 31 20 31Z"/>
    <path fill="#ffa313" stroke="none" d="M10 78Q13 92 24 92H100Q108 92 111 86Q111 99 101 99H20Q10 99 10 89Z"/>
    <rect x="18" y="41" width="20" height="10" rx="3" fill="white"/>
    <circle cx="70" cy="66" r="29" fill="white"/>
    <circle cx="70" cy="66" r="21" fill="#678bff"/>
    <circle cx="70" cy="66" r="11" fill="#141414"/>
    <circle cx="62" cy="58" r="6" fill="white" stroke="none"/>
    <path d="M23 64V81M31 64V81"/>
  </>,
  Chat: <>
    <path fill="#84e7ab" d="M61 15C-3 15 -5 83 34 92L26 109L57 98C131 102 129 15 61 15Z"/>
    {[36,60,84].map(x => <circle key={x} cx={x} cy="57" r="5"/>)}
  </>,
  Ship: <>
    <path fill="#ffbf78" d="M8 32L59 10L112 32V89L61 112L8 88Z"/>
    <path fill="#ff934c" d="M8 32L61 55V112L8 88Z"/>
    <path fill="#ffdb9d" d="M8 32L59 10L112 32L61 55Z"/>
    <path fill="#fff5d9" d="M30 23L82 46V66L95 60V40L43 17Z" strokeWidth="3"/>
    <path d="M19 69L41 79M19 78L31 84" strokeWidth="3.5"/>
  </>,
  Buy: <>
    <path fill="#fe90c7" d="M20 36H99L110 105H9Z"/>
    <path fill="#eb5fa8" d="M99 36L114 95L110 105Z"/>
    <path fill="none" d="M39 44V30C39 -1 79 -1 79 30V44M41 69C45 91 74 91 78 69"/>
    <path d="M37 69L45 67M74 67L82 69"/>
  </>,
  Plane: <>
    <path fill="#fff" d="M6 51L115 10L79 105L55 78L33 94L35 63Z"/>
    <path fill="#94bdff" d="M35 63L115 10L49 71L33 94Z"/>
    <path fill="#497aff" d="M49 71L55 78L33 94Z"/>
  </>,
}

export function Icon({name}: {name: keyof typeof drawings}) {
  return <svg aria-hidden="true" viewBox="0 0 120 120" stroke="#111" fill="#111"
    strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round">{drawings[name]}</svg>
}

export function Ribbon() {
  return <svg className="ribbon" aria-hidden="true" viewBox="0 0 800 420" preserveAspectRatio="none" fill="none" stroke="currentColor">
    {Array.from({length: 38}, (_, i) => {
      const t = i / 37
      return <path key={i} vectorEffect="non-scaling-stroke"
        d={`M${30+360*t} -50 C${260+150*t} ${-50+670*t} ${420+170*t} ${530-830*t} 850 ${145+264*t}`}/>
    })}
  </svg>
}

export function Spark() {
  return <svg className="spark" aria-hidden="true" viewBox="0 0 44 50">
    <path d="M22 2Q24 23 42 25Q24 27 22 48Q20 27 2 25Q20 23 22 2Z" fill="currentColor" stroke="currentColor" strokeWidth="3" strokeLinejoin="round"/>
  </svg>
}
