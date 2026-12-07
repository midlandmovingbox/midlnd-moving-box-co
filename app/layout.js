import './globals.css';
import LegalBar from '../components/LegalBar';

export const metadata = {
  metadataBase: new URL('https://midlandmovingbox.com'),
  title: {
    default: 'Moving Box & Tote Rentals in Midland & Odessa, TX | Midland Moving Box Co.',
    template: '%s',
  },
  description:
    'Rent reusable plastic moving totes and dollies in Midland & Odessa, TX. Delivered to your door, picked up when you are done. No cardboard, no tape. Packages from $109.',
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  openGraph: {
    title: 'Moving Box & Tote Rentals in Midland & Odessa, TX | Midland Moving Box Co.',
    description: 'Skip the cardboard. Rent heavy-duty moving totes, delivered in Midland & Odessa, TX.',
    url: 'https://midlandmovingbox.com',
    siteName: 'Midland Moving Box Co.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image' },
  formatDetection: { telephone: false },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif&family=Figtree:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <LegalBar />
      </body>
    </html>
  );
}
