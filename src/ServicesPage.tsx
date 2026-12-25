import { Link } from 'react-router-dom';
import SEO from './components/SEO';

const services = [
  { name: 'SEO', path: '/seo-services', text: 'Rank higher and get found faster, with technical fixes, content and local search.', items: ['Technical SEO audits', 'Keyword research and strategy', 'Content optimisation', 'Backlink building', 'Local SEO'] },
  { name: 'Paid ads', path: '/google-ads-management', text: 'Google, Meta and LinkedIn campaigns that make every rupee of ad spend work harder.', items: ['Google Ads', 'Facebook and Instagram ads', 'LinkedIn ads', 'Retargeting campaigns', 'A/B testing'] },
  { name: 'Social media', path: '/social-media-marketing', text: 'Content calendars, community building and posts made for each platform.', items: ['Content strategy', 'Community management', 'Influencer marketing', 'Social listening', 'Platform-specific creative'] },
  { name: 'Websites and apps', path: '/website-design-and-development', text: 'Fast websites that turn visitors into customers, and apps they use every day.', items: ['Custom web design', 'Online stores', 'Web apps and dashboards', 'Mobile apps', 'Edit it yourself (CMS)'] },
  { name: 'Brand and logo', path: '/branding-and-logo-design', text: 'Logos, visual systems and guidelines that make your company hard to forget.', items: ['Logo design', 'Visual identity systems', 'Brand guidelines', 'Marketing collateral', 'UI/UX design'] },
  { name: 'Full-funnel marketing', path: '/digital-marketing-services', text: 'SEO, ads, social and landing pages, planned together by one team.', items: ['Search engine optimisation', 'Google and Meta ads', 'Landing pages', 'Content and copywriting', 'Conversion rate optimisation'] },
];

const hyderabadPages = [
  { name: 'Digital marketing', path: '/digital-marketing-services-in-hyderabad' },
  { name: 'SEO services', path: '/seo-services-in-hyderabad' },
  { name: 'Website design', path: '/website-design-company-in-hyderabad' },
  { name: 'Mobile apps', path: '/mobile-app-development-company-in-hyderabad' },
  { name: 'Social media', path: '/social-media-marketing-hyderabad' },
  { name: 'Google Ads', path: '/google-ads-management-hyderabad' },
  { name: 'Logo design and branding', path: '/logo-design-and-branding-hyderabad' },
];

export default function ServicesPage({ openContactModal }: { openContactModal: (serviceTitle?: string) => void }) {
  return (
    <main id="services-main" className="hp">
      <SEO 
        title="Our Services: Websites, Apps, SEO & Ads | Digistellar"
        description="Everything Digistellar does: websites, mobile apps, SEO, Google Ads, social media and branding. Pick one service, or have one team run it all."
        canonical="https://digistellar.in/services"
        schema={{
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "Digital Marketing Services",
          "provider": {
            "@type": "ProfessionalService",
            "name": "Digistellar Digital Marketing",
            "@id": "https://digistellar.in/#organization"
          },
          "serviceType": "Digital Marketing",
          "areaServed": ["India", "Worldwide (remote)"]
        }}
      />

      <section className="hp-services hp-top">
        <div className="hp-wrap">
          <h1>Services built for growth</h1>
          <p className="hp-intro">Pick one service or have us run all of them together. Every one is done by the same Hyderabad team.</p>
          <ul className="hp-gap">
            {services.map(service => (
              <li key={service.path} className="hp-service">
                <div className="hp-service-name">
                  <h2><Link to={service.path}>{service.name}</Link></h2>
                </div>
                <div className="hp-service-info">
                  <p>{service.text}</p>
                  <ul className="hp-ticks">
                    {service.items.map(item => <li key={item}>{item}</li>)}
                  </ul>
                  <div className="hp-card-links">
                    <Link className="hp-link" to={service.path} aria-label={`About ${service.name}`}>See what’s included</Link>
                    <button type="button" className="hp-link" onClick={() => openContactModal(service.name)} aria-label={`Get a quote for ${service.name}`}>Get a quote</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <div className="hp-wrap">
          <h2>Based in Hyderabad, working everywhere</h2>
          <p className="hp-intro">We work remotely with businesses across India and abroad, and in person with clients in Hyderabad.</p>
          <ul className="hp-chips hp-gap">
            {hyderabadPages.map(page => (
              <li key={page.path}><Link className="pg-chip" to={page.path}>{page.name} in Hyderabad</Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="hp-audit">
        <div className="hp-wrap">
          <div className="hp-audit-copy">
            <h2>Not sure which one you need?</h2>
            <p>Tell us about your business and we’ll suggest where to start.</p>
            <div className="hp-actions">
              <button type="button" className="hp-btn hp-btn-solid" onClick={() => openContactModal()}>Talk to us</button>
              <Link className="hp-btn hp-btn-line" to="/pricing">See prices</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
