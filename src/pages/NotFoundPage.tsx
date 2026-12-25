import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const popularLinks = [
  { title: 'Website design', path: '/website-design-and-development' },
  { title: 'SEO', path: '/seo-services' },
  { title: 'Google and Meta ads', path: '/google-ads-management' },
  { title: 'Our work', path: '/portfolio' },
  { title: 'Prices', path: '/pricing' },
];

export default function NotFoundPage() {
  return (
    <main id="not-found-main" className="hp">
      <SEO
        title="404 — Page Not Found | Digistellar"
        description="The requested page could not be found. Return to Digistellar homepage or explore our digital marketing, SEO, and web development services."
        noindex={true}
      />

      <section className="hp-lilac hp-top hp-tall">
        <div className="hp-wrap">
          <h1>This page isn’t here</h1>
          <p className="hp-intro">The link may be old or mistyped. Try one of these instead.</p>
          <ul className="hp-chips hp-gap">
            {popularLinks.map(link => (
              <li key={link.path}><Link className="pg-chip" to={link.path}>{link.title}</Link></li>
            ))}
          </ul>
          <div className="hp-actions">
            <Link className="hp-btn hp-btn-solid" to="/">Go to the homepage</Link>
            <Link className="hp-btn hp-btn-line" to="/contact">Contact us</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
