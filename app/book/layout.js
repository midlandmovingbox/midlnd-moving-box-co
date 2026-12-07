import { withSocial } from '../../lib/site';
import Script from 'next/script';

export const metadata = withSocial({
  title: 'Reserve Moving Totes in Midland & Odessa, TX | Midland Moving Box Co.',
  description: 'Reserve reusable moving tote rentals in Midland & Odessa, TX. Your card is saved but not charged until we approve your request.',
  alternates: { canonical: '/book' },
});

// The Square card form is only needed here, so it is not loaded on any other page (faster home and guide pages).
const squareSdkSrc =
  process.env.SQUARE_ENV === 'production'
    ? 'https://web.squarecdn.com/v1/square.js'
    : 'https://sandbox.web.squarecdn.com/v1/square.js';

export default function Layout({ children }) {
  return (
    <>
      <Script src={squareSdkSrc} strategy="afterInteractive" />
      {children}
    </>
  );
}
