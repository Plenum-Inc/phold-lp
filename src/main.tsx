import { useEffect, useState } from 'react'
import instagram from './assets/svg/instagram.svg'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/dm-sans/index.css'
import './style.css'
import logo from './assets/svg/phold-logo.svg'
import { Icon, Ribbon, Spark } from './Art'

const instagramUrl = import.meta.env.VITE_INSTAGRAM_URL?.trim() || undefined

const features = [
  ['Ask us anything while you shop.', "Need help? Just send us a photo of any item. Our local experts instantly provide item details, pricing, and shipping options – giving you local insights that generic AI can't match."],
  [<>Enjoy <span style={{whiteSpace:'nowrap'}}>hands-free</span> travel.</>, 'Traveling light? Snap a photo of anything you like, and opt to have it shipped straight to your hotel or back home.'],
  ['Shop your trip favorites back home.', 'Want it later? Snap a photo of any in-store item to make it buyable online – and reorder anytime from home.'],
] as const

const steps = [
  ['Snap', 'Take a quick photo of anything you’re interested in.'],
  ['Chat', <>Send us the photo <br className="desktop"/>to ask anything.</>],
  ['Ship', 'Request shipping straight to your hotel or home.'],
  ['Buy', 'Reorder anytime online after returning home.'],
] as const

const faq = [
  ['Is it free? Why?', 'Yes! Sending snaps and getting info from us is 100% free, because this is a beta version. Feedback is always welcome as we improve the beta!'],
  ['Is it safe? How can you tell?', 'It is completely safe because our beta version does not collect or store any confidential info from users. When we introduce critical features like payments in the upcoming official release, we will use a secure, industry-standard system.'],
  ['When will shipping be supported?', 'Domestic and international shipping will be supported in the upcoming official release, which should be sometime soon!'],
  ["Can I buy items from stores that don't have an online shop?", 'Yes! We handle the purchase on your behalf using the snaps you send, so you can buy items from any store – even without an online shop.'],
]

function Destination() {
  const [world, setWorld] = useState<boolean | null>(null)
  useEffect(() => {
    const timer = window.setInterval(() => setWorld(previous => !previous), 2500)
    return () => window.clearInterval(timer)
  }, [])
  return <strong className="destination" data-rotating={world !== null}>
    <span className="japan" aria-hidden={!!world}>Japan.</span>
    <span className="world" aria-hidden={!world}>the world.</span>
  </strong>
}

function Hero() {
  return <section className="hero">
    <Ribbon/><Ribbon/>
    <div className="camera"><Icon name="Snap"/><Spark/><Spark/></div>
    <div className="plane"><Icon name="Plane"/></div>
    <div className="box"><Icon name="Ship"/></div>
    <div className="bag"><Icon name="Buy"/><Spark/><Spark/></div>
    <div className="copy">
      <h1>
        <em>Snap</em>, <em>ship</em>, <br className="mobile"/>and <br className="desktop"/>
        <em>buy</em> anytime <br className="mobile"/>from home.
      </h1>
      <p>Your ultimate shopping<br className="mobile"/> companion across <Destination/></p>
    </div>
    <a className="down" href="#features" aria-labelledby="why">
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 5V27M6 17L16 27L26 17"/></svg>
    </a>
  </section>
}

function Splash() {
  return <svg viewBox="0 0 380 220" aria-hidden="true" preserveAspectRatio="none" fill="currentColor">
    <path d="M34 100C-18 63 65 77 47 44S99 59 92 19Q93 6 112 25C156 68 167 -18 190 17C216 64 270 -3 272 27S363 0 335 49S410 66 355 100S401 168 335 158S343 224 280 191S219 254 189 202S89 246 101 196S-9 213 35 163S-38 137 34 100"/>
    <circle cx="22" cy="52" r="7"/><circle cx="356" cy="24" r="5"/><circle cx="361" cy="186" r="9"/><circle cx="54" cy="210" r="4"/>
  </svg>
}

function App() {
  return <>
    <header><a href="#top" aria-label="Phold"><span className="logo"><img src={logo} alt=""/></span><span className="wordmark">hold</span></a></header>
    <main id="top">
      <Hero/>
      <section id="features">
        <h2 id="why">Why You'll Obsess Over It</h2>
        <div className="features">
          {features.map(([title, description]) => <article key={description}>
            <h3><Splash/><span>{title}</span></h3>
            <p>{description}</p>
          </article>)}
        </div>
      </section>
      <section className="steps">
        <h2>How to Use It</h2>
        <ol>
          {steps.map(([step, description], index) => {
            const upcoming = step === 'Ship' || step === 'Buy'
            return <li key={step} className={upcoming ? 'upcoming' : undefined}>
              <Icon name={step}/>
              <div>
                <h3><span><span className="step-number" aria-hidden="true">{index + 1}. </span>{step}</span>{upcoming && <small>to be supported</small>}</h3>
                <p>{description}</p>
              </div>
            </li>
          })}
        </ol>
      </section>
      <section className="cta">
        <h2>Jump Right In</h2>
        <p>Feel free to send over a quick photo<br/> while you're traveling!</p>
        <a href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-disabled={!instagramUrl}>
          <img src={instagram} alt=""/>
          Message on Instagram
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 19 19 5M6 5h13v13"/>
          </svg>
        </a>
      </section>
      <section className="faq">
        <h2>Got Questions?</h2>
        {faq.map(([question, answer]) => <details key={question}>
          <summary>{question}</summary><p>{answer}</p>
        </details>)}
      </section>
    </main>
    <footer>
      <small>© 2026 <a href="https://plenum.co.jp/" target="_blank" rel="noopener noreferrer">Plenum Inc.</a> All rights reserved.</small>
    </footer>
  </>
}

createRoot(document.getElementById('root')!).render(<App/>)
