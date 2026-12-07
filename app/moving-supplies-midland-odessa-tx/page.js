import ContentPage, { PackageTable, faqSchema, FaqList } from '../../components/ContentPage';
import { SITE_URL, withSocial } from '../../lib/site';
import { ADDONS } from '../../lib/constants';

const PATH = '/moving-supplies-midland-odessa-tx';
export const metadata = withSocial({
  title: 'Moving Supplies in Midland & Odessa, TX | Midland Moving Box Co.',
  description: 'Rent moving totes, moving dollies and moving blankets in Midland and Odessa, TX. Delivered to your door and picked up when you are done. Packages from $109.',
  alternates: { canonical: PATH },
});

const FAQ = [
  { q: 'Do you rent moving dollies in Midland and Odessa?', a: 'Yes. Every rental package includes dollies: 1 with the Small Move, 2 with the Home Move and 3 with the Big Move. Extra dollies can be added when you reserve. Each dolly is rated to 330 lb.' },
  { q: 'Do you rent moving blankets?', a: 'Yes. Moving blankets are available as a set of 6, each 40 inches by 50 inches, as an add-on to a rental package.' },
  { q: 'Can I rent just a dolly or just blankets?', a: 'No. Extra totes, extra dollies and moving blankets are add-ons to a package. Start with a package and add what you need.' },
  { q: 'Are the totes sold or rented?', a: 'Rented. Totes, dollies and blankets are rented for two weeks and picked up from you when you are done, so there is nothing to store or throw away.' },
];

export default function Page() {
  const price = (id) => ADDONS.find((a) => a.id === id).price;
  const t = { price: price('tote') }, d = { price: price('dolly') }, b = { price: price('blankets') };
  const service = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Moving totes, dollies and blankets rental in Midland and Odessa, TX',
    serviceType: 'Moving supplies rental',
    provider: { '@type': 'LocalBusiness', name: 'Midland Moving Box Co.', url: SITE_URL },
    areaServed: [{ '@type': 'City', name: 'Midland, TX' }, { '@type': 'City', name: 'Odessa, TX' }],
    url: SITE_URL + PATH,
  };
  return (
    <ContentPage path={PATH} crumb="Moving supplies: totes, dollies & blankets" schema={[service, faqSchema(FAQ)]}>
      <h1 style={{ marginTop: 16 }}>Moving supplies in Midland &amp; Odessa, TX</h1>
      <p>Midland Moving Box Co. rents the supplies that make a move easier: reusable moving totes, moving dollies and moving blankets. They are delivered to your door in Midland and Odessa and picked up when you are finished, so there is nothing to buy, break down or throw away.</p>

      <h2>What you can rent</h2>
      <ul>
        <li><strong>Moving totes:</strong> 27-gallon plastic totes with lids, rated to 100 lb each. No tape, and they stack.</li>
        <li><strong>Moving dollies:</strong> included with every package, rated to 330 lb each, for totes, appliances and small furniture.</li>
        <li><strong>Moving blankets:</strong> a set of 6, each 40" x 50", to protect furniture and fragile items.</li>
      </ul>

      <h2>Rental packages</h2>
      <PackageTable />
      <p>Every package is a two-week rental with delivery and pickup. Totes arrive clean and sanitized.</p>

      <h2>Add-ons</h2>
      <table className="fee-table"><tbody>
        <tr><td><strong>Extra tote</strong></td><td>${t.price}</td></tr>
        <tr><td><strong>Extra dolly</strong></td><td>${d.price}</td></tr>
        <tr><td><strong>Moving blankets (set of 6)</strong></td><td>${b.price}</td></tr>
      </tbody></table>
      <p>Add-ons are available with a package. Texas sales tax is added, and every possible charge is listed on our <a href="/fees" style={{ textDecoration: 'underline' }}>Fees &amp; Charges</a> page.</p>

      <h2>How to get them</h2>
      <p>Reserve online, pick your delivery and pickup dates, and enter your addresses. Your card is saved but not charged until we approve the request. See <a href="/moving-box-rental-midland-tx" style={{ textDecoration: 'underline' }}>Midland</a> and <a href="/moving-box-rental-odessa-tx" style={{ textDecoration: 'underline' }}>Odessa</a> delivery details, or <a href="/how-many-moving-boxes-do-i-need" style={{ textDecoration: 'underline' }}>how many totes you need</a>.</p>

      <FaqList heading="Moving supplies: common questions" items={FAQ} />
    </ContentPage>
  );
}
