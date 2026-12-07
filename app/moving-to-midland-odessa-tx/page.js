import ContentPage, { faqSchema, FaqList } from '../../components/ContentPage';
import { SITE_URL, withSocial } from '../../lib/site';

const PATH = '/moving-to-midland-odessa-tx';
export const metadata = withSocial({
  title: 'Moving to Midland or Odessa, TX | Midland Moving Box Co.',
  description: 'Planning a move to Midland or Odessa, Texas? A practical guide to timing, packing and getting settled in the Permian Basin, plus how reusable tote rental fits in.',
  alternates: { canonical: PATH },
});

const FAQ = [
  { q: 'How far apart are Midland and Odessa?', a: 'Midland and Odessa are roughly 20 miles apart along Interstate 20 in the Permian Basin of West Texas. Many people live in one and work or shop in the other, and a move between them is a short local trip.' },
  { q: 'Do you move furniture or provide trucks?', a: 'No. We rent reusable moving totes, dollies and moving blankets, and deliver and pick them up. We do not provide movers or trucks, and we do not move long distances.' },
  { q: 'Can I get totes delivered to my new Midland or Odessa address?', a: 'Yes, as long as the address is in our delivery area. You can enter a different address for where you are moving from and where you are moving to on the reservation form, and any travel fee shows before you submit.' },
];

export default function Page() {
  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Moving to Midland or Odessa, TX',
    author: { '@type': 'Organization', name: 'Midland Moving Box Co.' },
    publisher: { '@type': 'Organization', name: 'Midland Moving Box Co.', url: SITE_URL },
    mainEntityOfPage: SITE_URL + PATH,
  };
  return (
    <ContentPage path={PATH} crumb="Moving to Midland & Odessa, TX" schema={[article, faqSchema(FAQ)]}>
      <h1 style={{ marginTop: 16 }}>Moving to Midland &amp; Odessa, TX</h1>
      <p>Midland and Odessa sit about 20 miles apart on Interstate 20 in the Permian Basin. Whether you are coming for work, family or a fresh start, or just moving from one side of town to the other, a little planning makes the move easier.</p>

      <h2>Plan your timing</h2>
      <ul>
        <li>Line up your move-in date with your lease, closing or employer start date, and leave a day or two of cushion.</li>
        <li>If you are arriving from out of town, plan how your belongings will get here. We handle the local packing equipment, not the long-distance haul.</li>
        <li>Book the days you need for packing and unpacking, not just moving day.</li>
      </ul>

      <h2>Pack in a way that fits a local move</h2>
      <p>For a move within Midland or Odessa, or between them, reusable totes are an easy fit. They are delivered to your door, stack on a dolly, and need no tape or cardboard cleanup. Our rental runs two weeks, which covers most packing and unpacking.</p>
      <ul>
        <li>Moving between the two cities? Enter both addresses on one reservation.</li>
        <li>Moving from out of town? Have totes delivered to your new address and unpack straight into them.</li>
        <li>Using a larger crew or truck for the heavy furniture? Use totes for everything else.</li>
      </ul>

      <h2>Get settled</h2>
      <ul>
        <li>Set up utilities and internet before you arrive.</li>
        <li>Update your driver license and vehicle registration to your new Texas address.</li>
        <li>Change your address with the U.S. Postal Service, your bank and your employer.</li>
      </ul>
      <p>Our <a href="/moving-checklist-midland-odessa-tx" style={{ textDecoration: 'underline' }}>moving checklist</a> walks through all of this in order. See <a href="/moving-box-rental-midland-tx" style={{ textDecoration: 'underline' }}>moving box rentals in Midland</a> or <a href="/moving-box-rental-odessa-tx" style={{ textDecoration: 'underline' }}>Odessa</a>.</p>

      <FaqList heading="Moving to Midland and Odessa: common questions" items={FAQ} />
    </ContentPage>
  );
}
