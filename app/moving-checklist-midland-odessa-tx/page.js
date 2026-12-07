import ContentPage, { faqSchema, FaqList } from '../../components/ContentPage';
import { SITE_URL, withSocial } from '../../lib/site';

const PATH = '/moving-checklist-midland-odessa-tx';
export const metadata = withSocial({
  title: 'Moving Checklist for Midland & Odessa, TX | Midland Moving Box Co.',
  description: 'A simple moving checklist for Midland and Odessa, TX, from four weeks out to move-in day. Includes Texas address-change reminders and when to book moving totes.',
  alternates: { canonical: PATH },
});

const FAQ = [
  { q: 'When should I start packing for a move?', a: 'Most people start packing about two weeks before moving day, and start with the things they use least. If you are renting totes, schedule the delivery for the day you plan to start packing, since a rental runs for two weeks.' },
  { q: 'When should I reserve moving totes?', a: 'Reserve a week or two before you want them delivered, and sooner if your move date is a busy one such as the end or beginning of a month. You pick your delivery and pickup dates on the reservation form.' },
  { q: 'How do I change my address in Texas after a move?', a: 'File a change of address with the U.S. Postal Service, update your driver license address with the Texas Department of Public Safety, and update your vehicle registration. Requirements and deadlines can change, so check the official agency websites.' },
];

export default function Page() {
  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Moving checklist for Midland and Odessa, TX',
    author: { '@type': 'Organization', name: 'Midland Moving Box Co.' },
    publisher: { '@type': 'Organization', name: 'Midland Moving Box Co.', url: SITE_URL },
    mainEntityOfPage: SITE_URL + PATH,
  };
  return (
    <ContentPage path={PATH} crumb="Moving checklist for Midland & Odessa" schema={[article, faqSchema(FAQ)]}>
      <h1 style={{ marginTop: 16 }}>Moving checklist for Midland &amp; Odessa, TX</h1>
      <p>A move goes smoothly when the small things happen in the right order. Use this timeline whether you are moving across Midland, from Midland to Odessa, or into the area.</p>

      <h2>Four weeks before</h2>
      <ul>
        <li>Set your move date and confirm your move-out and move-in dates with your landlord, lender or buyer.</li>
        <li>Decide what you are taking. Sell, donate or toss the rest before you pack it.</li>
        <li>Book any help you need: friends, a truck, or movers for the heavy furniture.</li>
        <li>Choose your packing supplies. <a href="/moving-box-rental-midland-tx" style={{ textDecoration: 'underline' }}>Renting reusable totes</a> means no tape and no cardboard to deal with afterward.</li>
      </ul>

      <h2>Two weeks before</h2>
      <ul>
        <li>Reserve and schedule delivery of your totes and dollies. <a href="/how-many-moving-boxes-do-i-need" style={{ textDecoration: 'underline' }}>Not sure how many you need?</a></li>
        <li>Start packing rooms you rarely use: guest rooms, storage, books, seasonal items.</li>
        <li>Set up utilities and internet at the new place, and schedule stop dates at the old one.</li>
        <li>File your change of address with the U.S. Postal Service.</li>
      </ul>

      <h2>One week before</h2>
      <ul>
        <li>Pack most of the house. Label each tote with its room.</li>
        <li>Keep each tote under its weight limit. Our totes are rated to 100 lb, so use smaller loads for books and tools.</li>
        <li>Confirm your delivery and pickup dates and make sure someone can receive or access the totes.</li>
        <li>Plan to keep essentials separate: medications, chargers, documents, a change of clothes and basic tools.</li>
      </ul>

      <h2>Moving day</h2>
      <ul>
        <li>Load heavy totes first and keep the dolly nearby for stairs and long carries.</li>
        <li>Take photos of any valuable furniture or electronics before they move.</li>
        <li>Do a final walk-through of every room, closet and the garage.</li>
      </ul>

      <h2>After the move</h2>
      <ul>
        <li>Unpack the essentials first, then rooms in order of need.</li>
        <li>Empty the totes and have them ready for pickup by your return date.</li>
        <li>Update your driver license and vehicle registration addresses, and tell your bank, employer and insurers where you live now.</li>
      </ul>

      <p>Ready to skip the cardboard? See our <a href="/moving-box-rental-odessa-tx" style={{ textDecoration: 'underline' }}>Odessa</a> and <a href="/moving-box-rental-midland-tx" style={{ textDecoration: 'underline' }}>Midland</a> moving box rentals, or compare <a href="/moving-tote-rental-vs-cardboard-boxes" style={{ textDecoration: 'underline' }}>totes vs. cardboard</a>.</p>

      <FaqList heading="Moving checklist: common questions" items={FAQ} />
    </ContentPage>
  );
}
