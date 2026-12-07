export const SITE_URL = 'https://midlandmovingbox.com';
export const BUSINESS_NAME = 'Midland Moving Box Co.';

// Every search-landing / guide page. Used for breadcrumbs, "more guides" links, the sitemap and llms.txt.
export const GUIDES = [
  { path: '/moving-box-rental-midland-tx', title: 'Moving box rentals in Midland, TX', blurb: 'Reusable totes and dollies delivered in Midland.' },
  { path: '/moving-box-rental-odessa-tx', title: 'Moving box rentals in Odessa, TX', blurb: 'Reusable totes and dollies delivered in Odessa.' },
  { path: '/moving-tote-rental-vs-cardboard-boxes', title: 'Moving totes vs. cardboard boxes', blurb: 'A plain comparison of cost, effort and cleanup.' },
  { path: '/how-many-moving-boxes-do-i-need', title: 'How many moving boxes do I need?', blurb: 'A home-size guide, from studio to 4+ bedrooms.' },
  { path: '/moving-checklist-midland-odessa-tx', title: 'Moving checklist for Midland & Odessa', blurb: 'What to do and when, from four weeks out to move-in day.' },
  { path: '/moving-supplies-midland-odessa-tx', title: 'Moving supplies: totes, dollies & blankets', blurb: 'What we rent, what it costs and what it holds.' },
  { path: '/moving-to-midland-odessa-tx', title: 'Moving to Midland & Odessa, TX', blurb: 'Planning a move into the Permian Basin.' },
];

// Adds page-specific social-share (Open Graph / Twitter) tags that match the page's own title, description and URL.
export function withSocial(meta) {
  const url = meta.alternates && meta.alternates.canonical ? meta.alternates.canonical : '/';
  return {
    ...meta,
    openGraph: { title: meta.title, description: meta.description, url, siteName: BUSINESS_NAME, type: 'website', locale: 'en_US' },
    twitter: { card: 'summary_large_image', title: meta.title, description: meta.description },
  };
}
