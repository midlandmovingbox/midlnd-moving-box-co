import ContentPage, { PackageTable, faqSchema, FaqList } from '../../components/ContentPage';
import { SITE_URL, withSocial } from '../../lib/site';

const PATH = '/how-many-moving-boxes-do-i-need';
export const metadata = withSocial({
  title: 'How Many Moving Boxes Do I Need? | Midland Moving Box Co.',
  description: 'How many moving boxes or totes does a studio, 2-bedroom or 4-bedroom home need? A simple home-size guide, plus how to estimate your own move in Midland & Odessa, TX.',
  alternates: { canonical: PATH },
});

const FAQ = [
  { q: 'How many boxes do I need for a 2-bedroom apartment or house?', a: 'For a 2 to 3 bedroom home, about 40 moving totes is a common starting point, which is our Home Move package and our most-booked size. This is a suggestion, not a guarantee. Every home is different, and extra totes can be added when you reserve.' },
  { q: 'How many boxes do I need for a studio or 1-bedroom?', a: 'A studio or one-bedroom usually fits in about 20 totes, which is our Small Move package. If you have a lot of books, kitchenware or clothes, add a few extra totes.' },
  { q: 'How many boxes do I need for a 4-bedroom house?', a: 'A 4+ bedroom house, or a home that has been collecting for years, often needs around 60 totes or more. Our Big Move package includes 60 totes and 3 dollies, and you can add more.' },
  { q: 'Is it better to have too many or too few boxes?', a: 'A few extra is safer. Running out mid-pack stalls the whole move. With a rental you can add extra totes up front, and you only pay for the ones you add.' },
];

export default function Page() {
  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'How many moving boxes do I need?',
    author: { '@type': 'Organization', name: 'Midland Moving Box Co.' },
    publisher: { '@type': 'Organization', name: 'Midland Moving Box Co.', url: SITE_URL },
    mainEntityOfPage: SITE_URL + PATH,
  };
  return (
    <ContentPage path={PATH} crumb="How many moving boxes do I need?" schema={[article, faqSchema(FAQ)]}>
      <h1 style={{ marginTop: 16 }}>How many moving boxes do I need?</h1>
      <p>The honest answer is: it depends on how much you own. But there is a reliable starting point by home size, and a quick way to check it against your own place. These numbers are for 27-gallon moving totes, which is what we rent in Midland and Odessa.</p>

      <h2>A starting point by home size</h2>
      <table className="fee-table"><tbody>
        <tr><td><strong>Studio or 1 bedroom / apartment</strong></td><td style={{ textAlign: 'left', fontWeight: 400 }}>About 20 totes and 1 dolly</td></tr>
        <tr><td><strong>2 to 3 bedrooms</strong></td><td style={{ textAlign: 'left', fontWeight: 400 }}>About 40 totes and 2 dollies</td></tr>
        <tr><td><strong>4+ bedrooms, or a full house</strong></td><td style={{ textAlign: 'left', fontWeight: 400 }}>About 60 totes and 3 dollies, often more</td></tr>
      </tbody></table>
      <p>These are suggestions, not a guarantee. Treat them as a starting point and adjust for how much you actually have.</p>

      <h2>How to check your own number</h2>
      <ol>
        <li><strong>Walk the house with a clipboard.</strong> For each room, estimate how many totes it will fill. A kitchen and a packed closet each take more than a living room.</li>
        <li><strong>Count the heavy stuff separately.</strong> Books, canned goods, tools and dishes fill a tote by weight long before they fill it by volume. Each tote is rated to 100 lb, so plan on several half-full totes for books.</li>
        <li><strong>Add a buffer.</strong> A little extra, roughly 10 to 15 percent, covers the things you find in the garage and the back of the closet.</li>
        <li><strong>Count your furniture trips.</strong> Dollies move totes, appliances and small furniture easily. Each dolly is rated to 330 lb.</li>
      </ol>

      <h2>What goes in each room</h2>
      <ul>
        <li><strong>Kitchen:</strong> the biggest surprise for most people. Dishes, pots and pantry goods add up quickly.</li>
        <li><strong>Bedrooms and closets:</strong> clothes fold into totes easily, and shoes, linens and bags fill more than you expect.</li>
        <li><strong>Garage and storage:</strong> tools and seasonal items. Keep each tote under 100 lb.</li>
        <li><strong>Living areas and office:</strong> books, electronics, decor and papers.</li>
      </ul>

      <h2>Rent the amount you need</h2>
      <p>Our rental packages cover the three common sizes, and extra totes and dollies can be added when you reserve. Every rental is two weeks and includes delivery and pickup.</p>
      <PackageTable />
      <p>Learn more about <a href="/moving-tote-rental-vs-cardboard-boxes" style={{ textDecoration: 'underline' }}>moving totes vs. cardboard boxes</a>, or see the full list of charges on our <a href="/fees" style={{ textDecoration: 'underline' }}>Fees &amp; Charges</a> page.</p>

      <FaqList heading="How many boxes: common questions" items={FAQ} />
    </ContentPage>
  );
}
