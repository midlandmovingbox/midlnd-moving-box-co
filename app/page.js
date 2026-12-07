import Faq, { FAQ_ITEMS } from '../components/Faq';
import JsonLd from '../components/JsonLd';
import { faqSchema } from '../components/ContentPage';
import { PACKAGES } from '../lib/constants';
import SiteLogo from '../components/SiteLogo';
// ONE-STEP PHONE SWAP: once you pick a number, fill in both lines below.
// Example: PHONE_DISPLAY = '(432) 555-1234'  and  PHONE_DIGITS = '4325551234'
// While PHONE_DISPLAY is empty, no phone number shows on the site.
const PHONE_DISPLAY = '';
const PHONE_DIGITS = '';

const BUSINESS_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': 'https://midlandmovingbox.com/#business',
  name: 'Midland Moving Box Co.',
  url: 'https://midlandmovingbox.com',
  logo: 'https://midlandmovingbox.com/logo-lockup.png',
  image: 'https://midlandmovingbox.com/hero-totes.jpg',
  description: 'Reusable plastic moving tote and dolly rentals in Midland and Odessa, Texas. We deliver, you pack and move, we pick up. No cardboard, no tape.',
  priceRange: '$109-$239',
  areaServed: [
    { '@type': 'City', name: 'Midland, TX' },
    { '@type': 'City', name: 'Odessa, TX' },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Moving tote rental packages (two-week rental)',
    itemListElement: Object.values(PACKAGES).map((p) => ({
      '@type': 'Offer',
      price: String(p.price),
      priceCurrency: 'USD',
      itemOffered: { '@type': 'Service', name: `${p.name}: ${p.totes} totes, ${p.dollies} dolly${p.dollies > 1 ? 's' : ''}, two-week rental with delivery and pickup` },
    })),
  },
};

const WEBSITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://midlandmovingbox.com/#website',
  url: 'https://midlandmovingbox.com',
  name: 'Midland Moving Box Co.',
  alternateName: ['Midland Moving Box', 'Midland Moving Box Company'],
  publisher: { '@id': 'https://midlandmovingbox.com/#business' },
};

// Each package as a priced offer, so search engines can show the price.
const PRODUCT_SCHEMAS = Object.entries(PACKAGES).map(([key, p]) => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: `${p.name}: moving tote rental (${p.totes} totes, ${p.dollies} dolly${p.dollies > 1 ? 's' : ''})`,
  description: `Two-week rental of ${p.totes} reusable 27-gallon moving totes and ${p.dollies} dolly${p.dollies > 1 ? 's' : ''}, delivered and picked up in Midland and Odessa, TX.`,
  image: 'https://midlandmovingbox.com/pkg-' + key + '.jpg',
  brand: { '@type': 'Brand', name: 'Midland Moving Box Co.' },
  offers: {
    '@type': 'Offer',
    url: 'https://midlandmovingbox.com/book?pkg=' + key,
    price: String(p.price),
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
    seller: { '@id': 'https://midlandmovingbox.com/#business' },
  },
}));

export default function Home() {
  return (
    <>
      <JsonLd data={BUSINESS_SCHEMA} />
      <JsonLd data={WEBSITE_SCHEMA} />
      {PRODUCT_SCHEMAS.map((d, i) => <JsonLd key={i} data={d} />)}
      <JsonLd data={faqSchema(FAQ_ITEMS.map((i) => ({ q: i.q, a: i.a })))} />
      <div className="topbar">
        <div className="wrap topbar-inner">
          <SiteLogo height={50} />
          <nav className="nav">
            <a href="#packages">Packages</a>
            <a href="#how">How it works</a>
            <a href="#area">Service area</a>
          </nav>
          <a className="topbar-cta" href="/book">Reserve</a>
        </div>
      </div>

      <section className="hero">
        <div className="wrap" style={{ paddingBottom: 0 }}>
          <div className="hero-grid">
            <div>
              <div className="eyebrow-mono">Moving tote rentals · Midland &amp; Odessa, TX</div>
              <h1>Skip the cardboard.<span className="thin">Heavy-duty moving tote rentals, delivered to your door.</span></h1>
              <p className="sub">Rent reusable moving totes for two weeks. We deliver. You pack. You move. We pick up.</p>
              <div className="hero-actions">
                <a className="btn-primary" href="/book">Reserve in 2 Minutes →</a>
                <a className="btn-ghost" href="#packages">See packages</a>
              </div>
              <div className="hero-note" style={{ marginTop: 18 }}>Free delivery &amp; pickup in select areas · Rental packages start at $109</div>
            </div>
            <div className="hero-visual">
              <img className="hero-photo" fetchPriority="high" src="/hero-totes.jpg" alt="Black Midland Moving Box Co. totes with yellow lids stacked in a living room, one open and packed" width="1536" height="1024" />
            <div className="ticket">
              <div className="ticket-head">
                <div className="to">Deliver To<br /><strong style={{ color: 'var(--ink)', fontFamily: "'Figtree'", fontSize: 14 }}>Your Address, Midland TX</strong></div>
                <div className="no">Order No.<br />MMB-0472</div>
              </div>
              <div className="ticket-body">
                <div className="ticket-row"><span className="k">Package</span><span className="v">Home Move</span></div>
                <div className="ticket-row"><span className="k">Contents</span><span className="v">40 totes · 2 dollies</span></div>
                <div className="ticket-row"><span className="k">Delivery</span><span className="v">Mon, 8:00–10:00a</span></div>
              </div>
              <div className="ticket-price">
                <div><div className="label">Total due</div><div className="amt">$179</div></div>
                <div className="label">Card on file<br />via Square</div>
              </div>
            </div>
            </div>
          </div>
        </div>
      </section>

      <section className="how" id="how">
        <div className="wrap">
          <div className="section-eyebrow">How it works</div>
          <h2 className="section-title">Three steps. Simple, easy, &amp; clean.</h2>
          <div className="how-row">
            <div className="how-step">
              <img className="how-photo" src="/step-delivery.jpg" alt="Clean totes and a dolly delivered to a front porch" loading="lazy" width="900" height="600" />
              <div className="idx">STEP 01 — WE DELIVER</div>
              <h3>Totes show up at your door</h3>
              <p>We bring your clean, sanitized totes and dolly straight to your door on the morning you pick.</p>
            </div>
            <div className="how-step">
              <img className="how-photo" src="/step-pack.jpg" alt="Totes loaded in a truck bed next to a dolly stack" loading="lazy" width="900" height="600" />
              <div className="idx">STEP 02 — YOU PACK &amp; MOVE</div>
              <h3>Pack, load, move</h3>
              <p>Two full weeks with your totes. They stack clean and won't blow out like a wet box.</p>
            </div>
            <div className="how-step">
              <img className="how-photo" src="/step-pickup.jpg" alt="Empty nested totes and a dolly by the front door" loading="lazy" width="900" height="600" />
              <div className="idx">STEP 03 — WE PICK UP</div>
              <h3>We haul the empties away</h3>
              <p>Leave the empty totes at the curb or inside the door. We swing by and load them up.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="packages" id="packages">
        <div className="wrap">
          <div className="section-eyebrow">Pick your rental</div>
          <h2 className="section-title">Priced by move size, not by guesswork.</h2>
          <div className="pkg-grid">
            <div className="pkg-card">
              <div className="pkg-tab">1 Bedroom / Apartment</div>
              <div className="pkg-head">
                <div>
                  <div className="pkg-name">Small Move</div>
                  <div className="pkg-price">$109<sup>/ 2 wks</sup></div>
                </div>
                <div className="gold-frame"><img src="/pkg-small.jpg" alt="Small Move: three totes and a dolly" loading="lazy" width="720" height="480" /></div>
              </div>
              <div className="pkg-desc">Enough for a studio or one-bedroom, easy.</div>
              <ul className="pkg-list"><li>20 heavy-duty 27-gallon totes</li><li>1 tote dolly</li><li>Clean &amp; sanitized before every rental</li><li>Free delivery in select areas</li></ul>
              <a className="pkg-cta" href="/book?pkg=small">Reserve Small Move</a>
            </div>
            <div className="pkg-card featured">
              <div className="pkg-badge">Most popular</div>
              <div className="pkg-tab">2–3 Bedrooms</div>
              <div className="pkg-head">
                <div>
                  <div className="pkg-name">Home Move</div>
                  <div className="pkg-price">$179<sup>/ 2 wks</sup></div>
                </div>
                <div className="gold-frame"><img src="/pkg-home.jpg" alt="Home Move: stacked totes on two dollies" loading="lazy" width="720" height="480" /></div>
              </div>
              <div className="pkg-desc">The one most Midland households book.</div>
              <ul className="pkg-list"><li>40 heavy-duty 27-gallon totes</li><li>2 tote dollies</li><li>Clean &amp; sanitized before every rental</li><li>Free delivery in select areas</li></ul>
              <a className="pkg-cta" href="/book?pkg=home">Reserve Home Move</a>
            </div>
            <div className="pkg-card">
              <div className="pkg-tab">4+ Bedrooms</div>
              <div className="pkg-head">
                <div>
                  <div className="pkg-name">Big Move</div>
                  <div className="pkg-price">$239<sup>/ 2 wks</sup></div>
                </div>
                <div className="gold-frame"><img src="/pkg-big.jpg" alt="Big Move: stacked totes on three dollies" loading="lazy" width="720" height="480" /></div>
              </div>
              <div className="pkg-desc">For the house that's been collecting years of stuff.</div>
              <ul className="pkg-list"><li>60 heavy-duty 27-gallon totes</li><li>3 tote dollies</li><li>Clean &amp; sanitized before every rental</li><li>Free delivery in select areas</li></ul>
              <a className="pkg-cta" href="/book?pkg=big">Reserve Big Move</a>
            </div>
          </div>
        </div>
      </section>

      <section className="area-faq" id="area">
        <div className="wrap af-grid">
          <div>
            <div className="section-eyebrow">Service area</div>
            <h2 className="section-title">Where we deliver.</h2>
            <div className="area-box">
              <div className="zone-row"><span>Select areas</span><span className="fee">Free delivery &amp; pickup</span></div>
              <div className="zone-row"><span>Nearby and outlying areas</span><span className="fee">Travel charges may apply</span></div>
              <div className="zone-row"><span>Anywhere else</span><span className="fee">We'll quote you</span></div>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.6, color: '#4c4a42', marginTop: 14 }}>
              Enter your addresses on the reservation form and you'll see your exact delivery fee, if any, before you submit.
            </p>
          </div>
          <div>
            <div className="section-eyebrow">How payment works</div>
            <h2 className="section-title">You won't be charged to submit a request.</h2>
            <p style={{ fontSize: 14.5, lineHeight: 1.6, color: '#4c4a42' }}>
              When you reserve, we securely save your card with Square — you're not charged yet.
              We review your request, and once we confirm we can fulfill it, we charge the card on
              file for the rental. That same card stays on file for the length of your rental, so
              extending a week or handling a damage charge doesn't mean chasing down payment later.
            </p>
          </div>
        </div>
      </section>

      <Faq />

      <section className="final-cta">
        <div className="wrap">
          <h2>Your move already has enough moving parts.</h2>
          <p>RESERVE YOUR TOTES · TAKES ABOUT 2 MINUTES</p>
          <a className="btn-primary" href="/book">Reserve Now →</a>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div className="foot-grid">
            <div>
              <div className="foot-logo"><SiteLogo height={92} /></div>
              <div style={{ marginTop: 4, color: '#c9c5b8', fontSize: 15 }}>Reusable moving totes, delivered and picked up.<br />Serving Midland &amp; Odessa, TX.</div>
            </div>
            <div>
              <div className="mono" style={{ color: 'var(--tote)', textTransform: 'uppercase', fontSize: 11, letterSpacing: '0.06em', marginBottom: 8 }}>Contact</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, color: '#c9c5b8' }}>
                {PHONE_DISPLAY && <a href={`tel:${PHONE_DIGITS}`}>{PHONE_DISPLAY}</a>}
                <a href="mailto:midlandmovingbox@gmail.com">midlandmovingbox@gmail.com</a>
              </div>
            </div>
          </div>
          <div className="foot-legal">
            <span>© 2026 Midland Moving Box Co. All rights reserved.</span>
            <span>Texas sales tax (8.25%) applies to all rentals.</span>
            <span>Payments processed by Square.</span>
            <span>
              <a href="/privacy" style={{ textDecoration: 'underline' }}>Privacy Policy</a>
              {' · '}
              <a href="/terms" style={{ textDecoration: 'underline' }}>Terms &amp; Conditions</a>
              {' · '}
              <a href="/fees" style={{ textDecoration: 'underline' }}>Fees &amp; Charges</a>
            </span>
            <span>
              <a href="/moving-box-rental-midland-tx" style={{ textDecoration: 'underline' }}>Moving box rentals in Midland</a>
              {' · '}
              <a href="/moving-box-rental-odessa-tx" style={{ textDecoration: 'underline' }}>Moving box rentals in Odessa</a>
              {' · '}
              <a href="/moving-tote-rental-vs-cardboard-boxes" style={{ textDecoration: 'underline' }}>Totes vs. cardboard</a>
            </span>
            <span>
              <a href="/how-many-moving-boxes-do-i-need" style={{ textDecoration: 'underline' }}>How many boxes do I need?</a>
              {' · '}
              <a href="/moving-checklist-midland-odessa-tx" style={{ textDecoration: 'underline' }}>Moving checklist</a>
              {' · '}
              <a href="/moving-supplies-midland-odessa-tx" style={{ textDecoration: 'underline' }}>Moving supplies</a>
              {' · '}
              <a href="/moving-to-midland-odessa-tx" style={{ textDecoration: 'underline' }}>Moving to Midland &amp; Odessa</a>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
