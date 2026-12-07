import { POLICY } from '../lib/policy';

export const FAQ_ITEMS = [
  {
    q: 'Why rent moving boxes?',
    image: { src: '/tote-vs-box.jpg', alt: 'A Midland Moving Box Co. tote next to a taped cardboard box' },
    a: "Reusable totes are sturdier than cardboard, stack cleanly, hold up to Texas wind and weather, and don't collapse when they get heavy. We deliver them, you pack and move on your schedule, and we pick them up. There's no tape, no flattening, no trips to buy boxes, and no pile of cardboard to get rid of afterward.",
  },
  {
    q: 'Where can I rent moving boxes in Midland and Odessa?',
    a: "Midland Moving Box Co. rents reusable plastic moving totes and dollies in Midland and Odessa, TX. We deliver to your door, you pack and move for two weeks, and we pick them up. Packages start at $109.",
  },
  {
    q: 'Do I need tape or cardboard?',
    a: "No. The totes have lids, so there's no tape to buy and no cardboard to break down or throw away afterward.",
    link: { href: '/moving-tote-rental-vs-cardboard-boxes', label: 'Totes vs. cardboard boxes' },
  },
  {
    q: 'Are the totes clean?',
    a: "Yes. Every tote arrives clean and sanitized, ready for your move. Please return them empty and in the same condition.",
  },
  {
    q: 'When am I charged?',
    a: `When you submit a request we securely save your card with Square. It is not charged. After we review and approve your request, we charge the rental total. Any later charges (like an approved extension or the fees in our Terms) are charged to the same card, within ${POLICY.chargeWindowDays} days of pickup, and we email you an itemized receipt.`,
  },
  {
    q: 'What if I need more time?',
    a: `Just ask before your pickup date, and we confirm with you before charging anything. Extra time pricing is on our Fees & Charges page.`,
    link: { href: '/extend', label: 'Request an extension' },
  },
  {
    q: 'Do I need to be home for delivery or pickup?',
    a: "No, as long as we can reach the spot you tell us to leave or collect the totes. For pickup, have your totes emptied and ready on the pickup date. We count what we pick up.",
  },
  {
    q: 'What if something is damaged or lost?',
    a: "Normal wear is expected and never charged. Fees for missing, damaged or very dirty equipment are listed on our Fees & Charges page, and we email you an itemized receipt for any charge.",
    link: { href: '/fees', label: 'See Fees & Charges' },
  },
  {
    q: 'Can I cancel or reschedule?',
    a: `Yes. With ${POLICY.cancelFreeHours}+ hours' notice before delivery, cancelling or rescheduling is free. Fees for later changes are listed on our Fees & Charges page.`,
    link: { href: '/fees', label: 'See Fees & Charges' },
  },
  {
    q: 'How many totes do I need?',
    a: "Small Move (20 totes) fits a studio or one-bedroom. Home Move (40 totes) is the most popular for 2–3 bedrooms. Big Move (60 totes) is for 4+ bedrooms or a house that's been collecting for years. These numbers are suggestions, not a guarantee of how many totes you'll need. Every home is different. You can add extra totes on the reservation form.",
  },
  {
    q: 'What areas do you serve?',
    a: "Delivery and pickup are free in select ZIP codes, with a small fee for nearby and outlying ZIP codes. Check the service area section above, or enter your addresses on the reservation form and the fee shows up before you submit. If your ZIP isn't on our list, we'll email you a quote to approve first.",
  },
  {
    q: 'Do you rent moving bins, crates, dollies and blankets?',
    a: "Yes. Our moving totes are heavy-duty plastic bins with lids, sometimes called moving crates, and every package includes dollies. Extra totes, extra dollies and moving blankets (set of 6) can be added with a package. We rent them, deliver them and pick them up.",
  },
  {
    q: 'Do you provide movers or trucks?',
    a: "No. We rent the moving totes, dollies and blankets and deliver and pick them up. We don't provide movers or trucks, so you can pair us with whoever is moving the furniture, or do it yourself.",
  },
  {
    q: 'Is sales tax included?',
    a: 'No. Texas sales tax (8.25%) is added to your rental total and to any fee or charge, and you see the exact rental amount before you submit.',
  },
];

export default function Faq() {
  return (
    <section className="faq-section" id="faq">
      <div className="wrap">
        <div className="section-eyebrow">Questions</div>
        <h2 className="section-title">Good to know before you reserve.</h2>
        <div style={{ maxWidth: 780 }}>
          {FAQ_ITEMS.map((item) => (
            <details className="faq-item" key={item.q}>
              <summary>{item.q}</summary>
              {item.image && <img className="faq-photo" src={item.image.src} alt={item.image.alt} loading="lazy" />}
              <p>{item.a}{item.link && <>{' '}<a href={item.link.href} style={{ textDecoration: 'underline' }}>{item.link.label}</a></>}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
