import SiteLogo from '../components/SiteLogo';
import { GUIDES } from '../lib/site';

export const metadata = { title: 'Page not found | Midland Moving Box Co.', robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <main className="legal-page">
      <div style={{ background: 'var(--ink)', display: 'inline-block', padding: '10px 14px', borderRadius: 6 }}>
        <a href="/"><SiteLogo height={44} /></a>
      </div>
      <h1 style={{ marginTop: 16 }}>We couldn&apos;t find that page</h1>
      <p>Try one of these instead:</p>
      <ul>
        <li><a href="/" style={{ textDecoration: 'underline' }}>Home</a></li>
        <li><a href="/book" style={{ textDecoration: 'underline' }}>Reserve moving totes</a></li>
        {GUIDES.map((g) => <li key={g.path}><a href={g.path} style={{ textDecoration: 'underline' }}>{g.title}</a></li>)}
      </ul>
    </main>
  );
}
