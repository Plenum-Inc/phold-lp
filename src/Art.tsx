const drawings = {
  Snap: <>
    <rect x="26" y="6" width="68" height="108" rx="14" fill="#ffcc2d"/>
    <path fill="#ffa313" stroke="none" d="M28 95Q30 104 42 104H78Q90 104 92 95V100Q92 112 80 112H40Q28 112 28 100Z"/>
    <rect x="34" y="14" width="36" height="29" rx="8" fill="#fff1b0" strokeWidth="3"/>
    <circle cx="48" cy="28.5" r="10" fill="#678bff" strokeWidth="3"/>
    <circle cx="48" cy="28.5" r="5.5" stroke="none"/>
    <circle cx="45" cy="25" r="3" fill="white" stroke="none"/>
    <circle cx="63.5" cy="22" r="2.8" fill="white" strokeWidth="2"/>
    <path d="M11 34H17M13 13L19 19M101 19L107 13M103 34H109" strokeWidth="4"/>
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
  Shop: <>
    <path fill="#d9f6ff" d="M18 21H102L93 98C91 115 29 115 27 98Z" strokeWidth="3.5"/>
    <path fill="#74d5fa" stroke="none" d="M99 27L91 97C89 111 33 112 29 98L28 88Q50 103 80 92Q86 89 87 79L93 30Z"/>
    <path fill="#a4e8ff" strokeWidth="3" d="M27 96C27 83 93 83 93 96S27 109 27 96Z"/>
    <ellipse cx="60" cy="21" rx="42" ry="11" fill="#a4e8ff" strokeWidth="3.5"/>
    <path d="M30 21C40 16 68 15 80 18M38 44L41 72M49 46L50 56" stroke="white" strokeWidth="6"/>
    <path d="M31 40L34 67M84 61L82 80" stroke="#37b8ee" strokeWidth="3"/>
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
