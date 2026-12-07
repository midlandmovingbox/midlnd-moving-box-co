import SiteLogo from './SiteLogo';
import JsonLd from './JsonLd';
import { PACKAGES } from '../lib/constants';
import { GUIDES, SITE_URL } from '../lib/site';

export function PackageTable() {
  return (
    <table className="fee-table"><tbody>
      {Object.values(PACKAGES).map((p) => (
        <tr key={p.name}>
          <td><strong>{p.name}</strong><br />{p.totes} totes · {p.dollies} dolly{p.dollies > 1 ? 's' : ''} · two-week rental</td>
          <td>${p.price}</td>
        </tr>
      ))}
    </tbody></table>
  );
}

export function faqSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
  };
}

export function FaqList({ items, heading }) {
  return (
    <>
      <h2>{heading}</h2>
      {items.map((f) => (
        <div key={f.q}>
          <h3 style={{ fontSize: 18, margin: '18px 0 6px' }}>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}
    </>
  );
}

// Shared shell for the search-landing pages: logo, breadcrumbs, content, more guides, reserve button.
export default function ContentPage({ children, schema = [], path, crumb }) {
  const crumbs = path && crumb ? {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL + '/' },
      { '@type': 'ListItem', position: 2, name: crumb, item: SITE_URL + path },
    ],
  } : null;
  const more = GUIDES.filter((g) => g.path !== path);
  return (
    <main className="legal-page">
      {schema.map((s, i) => <JsonLd key={i} data={s} />)}
      {crumbs && <JsonLd data={crumbs} />}
      <div style={{ background: 'var(--ink)', display: 'inline-block', padding: '10px 14px', borderRadius: 6 }}>
        <a href="/"><SiteLogo height={44} /></a>
      </div>
      <div style={{ marginTop: 14 }}>
        <a href="/" style={{ fontSize: 14, textDecoration: 'underline' }}>← Back to home</a>
      </div>
      {children}
      <h2>More moving guides</h2>
      <ul>
        {more.map((g) => (
          <li key={g.path}><a href={g.path} style={{ textDecoration: 'underline' }}>{g.title}</a> — {g.blurb}</li>
        ))}
      </ul>
      <p style={{ marginTop: 32 }}>
        <a className="btn-primary" href="/book" style={{ display: 'inline-block' }}>Reserve in 2 Minutes →</a>
      </p>
    </main>
  );
}
