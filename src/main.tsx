import instagram from './assets/svg/instagram.svg'
import { renderToStaticMarkup } from 'react-dom/server'
import logo from './assets/svg/phold-logo.svg'
import { Icon, Ribbon, Spark } from './Art'

const features = [
  ['Your free shopping assistant in Japan', "Share a photo of any item you're eyeing. Our local experts quickly chime in with helpful tips — like availability back home and authentic reviews from Japanese shoppers."],
  ['Travel smarter, pack lighter', 'Deciding on something fragile or heavy? A single photo is all it takes to ship it straight to your hotel or back home — at a great price.'],
  ['Your shoppable map of Japan', 'Collect photos of your favorite finds to unlock a custom shop made from the places you visit around Japan — and shop anytime from home.'],
] as const

const steps = [
  ['Snap', 'Take a quick photo of any item while you shop or dine.'],
  ['Chat', <>Send us the photo <br className="desktop"/>for helpful tips.</>],
  ['Ship', 'Request shipping straight to your hotel or home.'],
  ['Shop', 'Shop your favorite finds anytime from home.'],
] as const

const faq = [
  ['Who’s behind Phold?', <>Phold is built by a Tokyo-based tech startup, <a href="https://plenum.co.jp/" target="_blank" rel="noopener noreferrer">Plenum</a>. It's an experimental version designed to test new ideas, and we'd love your feedback to help us build the future of cross-border shopping.</>],
  ['Is it free? Why?', 'Sending photos and getting tips from us is 100% free while we’re in early access. Your feedback means the world to us as we improve!'],
  ['How do you protect my privacy?', 'Other than email addresses for the waitlist, our experimental version does not collect or store any personal information from users. When we introduce critical features like payments in the upcoming release, we will use a secure, industry-standard system.'],
  ['When will shipping be available?', 'Domestic and international shipping will be available in the upcoming official release, which should be sometime soon!'],
  ["Will I still be able to buy items if the store doesn't have an online store?", 'Yes. We handle all the logistics on your behalf using the snaps you send, so you will be able to buy items from any store – even if they don’t have an online store.'],
] as const

function Hero() {
  return <section className="hero">
    <Ribbon/><Ribbon/>
    <div className="phone"><Icon name="Snap"/><Spark/><Spark/></div>
    <div className="bubble"><Icon name="Chat"/></div>
    <div className="box"><Icon name="Ship"/></div>
    <div className="glass"><Icon name="Shop"/><Spark/><Spark/></div>
    <div className="copy">
      <h1>
        <em>Snap</em>, <em>ship</em>, <br className="mobile"/>and <br className="desktop"/>
        <em>shop</em> anytime <br className="mobile"/>from home.
      </h1>
      <p>Just snap any item in Japan.<br/><strong>Boom!</strong> – it’s your personal online store.</p>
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
    <header>
      <a href="#top" aria-label="Phold Experimental">
        <span className="logo"><img src={logo} alt=""/></span>
        <span className="wordmark">hold</span>
        <small>Experimental</small>
      </a>
    </header>
    <main id="top">
      <Hero/>
      <section id="features">
        <h2 id="why">Why You'll Love It</h2>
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
            const upcoming = step === 'Ship' || step === 'Shop'
            return <li key={step} className={upcoming ? 'upcoming' : undefined}>
              <Icon name={step}/>
              <div>
                <h3>
                  <span><span className="step-number" aria-hidden="true">{index + 1}. </span>{step}</span>
                  {upcoming ? <small>Coming soon</small> : <small className="free">Free</small>}
                </h3>
                <p>{description}</p>
              </div>
            </li>
          })}
        </ol>
      </section>
      <section className="cta">
        <h2>Jump Right In</h2>
        <div className="cta-options">
          <div>
            <p>Feel free to send us a photo<br/> while you're traveling in Japan.</p>
            <a href="https://www.instagram.com/phold.jp" target="_blank" rel="noopener noreferrer">
              <img src={instagram} alt=""/>
              Message on Instagram
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 19 19 5M6 5h13v13"/>
              </svg>
            </a>
          </div>
          <form id="waitlist" autoComplete="off" action="https://submit-form.com/NjL04Svev" method="post" aria-label="Join the waitlist">
            <p>We're launching soon<br/> — join the waitlist to get early access.</p>
            <input type="hidden" name="_email.subject" value="Phold waitlist signup"/>
            <input type="email" name="email" autoComplete="email" aria-label="Email address" placeholder="Your email address" required/>
            <button type="submit"><span role="status">Sign up for the waitlist</span></button>
            <small className="waitlist-message" role="status"></small>
          </form>
        </div>
      </section>
      <section className="faq">
        <h2>Got Questions?</h2>
        {faq.map(([question, answer]) => <details key={question}>
          <summary>{question}</summary><p>{answer}</p>
        </details>)}
      </section>
    </main>
    <footer>
      <small>© 2026 Plenum Inc. All rights reserved.</small>
    </footer>
  </>
}

export const markup = renderToStaticMarkup(<App/>)
