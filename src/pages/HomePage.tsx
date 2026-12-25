import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SEO from '../components/SEO';
import LineRocket from '../components/LineRocket';
import { trackContactConversion } from '../utils/analytics';

const quickBiteScreens = [
  { img: 'quick-bite-menu', app: 'Customer app', text: 'Pick a restaurant and order', alt: 'Quick Bite customer app showing a restaurant menu with dishes, prices and an offer' },
  { img: 'quick-bite-cart', app: 'Customer app', text: 'Check the cart and pay', alt: 'Quick Bite customer app showing the cart, an applied offer and the total' },
  { img: 'quick-bite-orders', app: 'Restaurant app', text: 'Accept and cook orders', alt: 'Quick Bite restaurant app showing a new order to accept and one being cooked' },
  { img: 'quick-bite-rider', app: 'Rider app', text: 'Deliver and track pay', alt: 'Quick Bite rider app showing online status, cash in hand and earnings today' },
];

const projects = [
  { name: 'Reymedic Healthcare', text: 'A pharmaceutical catalogue that Google can read and buyers can search.', url: 'https://www.reymedic.com/', label: 'reymedic.com', slug: 'reymedic', img: 'reymedic', bg: '#BFD6F6', fg: '#141414' },
  { name: 'Satyanarayan Group', text: 'A multi-campus college site where staff publish notices themselves.', url: 'https://www.satyanarayancollege.in/', label: 'satyanarayancollege.in', slug: 'satyanarayan-group-of-institutions', img: 'satyanarayan', bg: '#FB5A3C', fg: '#141414' },
  { name: 'Rapid Care Pharma', text: 'A company site built around finding products and sending enquiries.', url: 'https://rapidcarepharma.com/', label: 'rapidcarepharma.com', slug: 'rapid-care-pharma', img: 'rapid-care', bg: '#2B4BE0', fg: '#FFFFFF' },
  { name: 'Websynix', text: 'A fast agency site for a technology consultancy.', url: 'https://www.webscynix.com/', label: 'webscynix.com', slug: 'websynix', img: 'websynix', bg: '#DDD3F2', fg: '#141414' },
];

const services = [
  { name: 'Website design', text: 'Fast sites, online stores and custom dashboards.', path: '/website-design-and-development' },
  { name: 'SEO', text: 'Technical fixes, keywords, content and your Google Business Profile.', path: '/seo-services' },
  { name: 'Paid ads', text: 'Google and Meta campaigns, tracked back to real enquiries.', path: '/google-ads-management' },
  { name: 'Social media', text: 'Content calendar, posts, reels and community replies.', path: '/social-media-marketing' },
  { name: 'Brand and logo', text: 'Logo, colours, type and a guide your team can follow.', path: '/branding-and-logo-design' },
  { name: 'Full-funnel marketing', text: 'All of it, planned together by one team.', path: '/digital-marketing-services' },
];

const steps = [
  { when: 'Days 1–3', name: 'Discovery', text: 'We audit your site, search health and competitors.', grow: 1, bg: '#F6B73C', fg: '#141414' },
  { when: 'Week 1', name: 'Strategy', text: 'You get a clear plan: pages, keywords, ads and budget.', grow: 1.3, bg: '#FB5A3C', fg: '#141414' },
  { when: 'Weeks 2–4', name: 'Build and launch', text: 'We ship the site, start campaigns and set up tracking.', grow: 2.4, bg: '#2B4BE0', fg: '#FFFFFF' },
  { when: 'Ongoing', name: 'Improve', text: 'Weekly tests on ads, keywords and pages.', grow: 1.7, bg: '#141414', fg: '#F7F3E8' },
];

const prices = [
  {
    title: 'Websites, one-time',
    rows: [
      { name: 'Starter website', text: 'Up to 5 pages', price: '₹25,000–40,000' },
      { name: 'Business website', text: '10–15 pages, edit it yourself. Most popular', price: '₹50,000–85,000', pick: true },
      { name: 'Online store', text: 'Payments and order management', price: '₹85,000–1,50,000' },
      { name: 'Web application', text: 'Dashboards and custom software', price: 'From ₹1,50,000' },
    ],
    link: { to: '/website-design-cost', text: 'Website cost guide' },
  },
  {
    title: 'Marketing, per month',
    rows: [
      { name: 'Growth essentials', text: 'SEO and Google Business Profile', price: '₹20,000–30,000' },
      { name: 'Growth plus', text: 'SEO, social and content. Recommended', price: '₹40,000–60,000', pick: true },
      { name: 'Full partnership', text: 'Everything, ads included', price: '₹75,000–1,20,000' },
    ],
    link: { to: '/pricing', text: 'See everything that’s included' },
  },
];

const faqs = [
  { q: 'How soon will we see results?', a: 'Ads usually bring enquiries within the first 14 business days. SEO builds over 3 to 6 months. We set up tracking on day one so you can follow it week by week.' },
  { q: 'Who actually does the work?', a: 'The same senior people who plan it. You talk to them directly on WhatsApp and email.' },
  { q: 'Can you fix our current site instead of rebuilding?', a: 'Yes, if it’s in good shape. If it’s holding you back, we’ll say so and suggest a move.' },
  { q: 'Do you work outside Hyderabad?', a: 'Yes, across India, North America, the UAE and Europe.' },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

function AuditForm() {
  const navigate = useNavigate();
  const [isSending, setIsSending] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const body = new FormData(e.currentTarget);
    setIsSending(true);
    setHasFailed(false);
    try {
      const response = await fetch('https://formspree.io/f/xlgpkden', {
        method: 'POST',
        body,
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error(`Form service answered ${response.status}`);
      trackContactConversion();
      navigate('/thank-you');
    } catch (err) {
      console.error('Audit form submission error:', err);
      setHasFailed(true);
      setIsSending(false);
    }
  };

  return (
    <form className="hp-form" onSubmit={handleSubmit}>
      <input type="hidden" name="_source" value="homepage_audit" />
      <input type="hidden" name="_subject" value="New video audit request — Digistellar" />
      <div>
        <label htmlFor="audit-website">Your website</label>
        <input id="audit-website" name="website" type="text" inputMode="url" autoComplete="url" autoCapitalize="none" placeholder="yourbusiness.in" required />
      </div>
      <div>
        <label htmlFor="audit-email">Email</label>
        <input id="audit-email" name="email" type="email" autoComplete="email" placeholder="you@yourbusiness.in" required />
      </div>
      <div>
        <label htmlFor="audit-mobile">WhatsApp number (optional)</label>
        <input id="audit-mobile" name="mobile" type="tel" autoComplete="tel" placeholder="+91" />
      </div>
      {hasFailed && (
        <p className="hp-form-error" role="alert">
          That didn’t send. Please try again, or{' '}
          <a href="https://wa.me/917684865330" target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>.
        </p>
      )}
      <button type="submit" disabled={isSending}>
        {isSending ? 'Sending…' : 'Send me the video audit'}
      </button>
    </form>
  );
}

export default function HomePage() {
  return (
    <main id="main-content" className="hp">
      <SEO
        title="Digital Marketing Agency | Websites, SEO & Ads | Digistellar"
        description="Digistellar builds websites and runs the marketing that fills them — SEO, Google Ads, social media and branding. One team for your website, your traffic and your leads. Working with clients across India and worldwide."
        themeColor="#f7f3e8"
        schema={faqSchema}
      />

      <section id="top" className="hp-hero" aria-label="Introduction">
        <div className="hp-wrap">
          <div className="hp-hero-copy">
            <h1>We launch brands into the stars.</h1>
            <p>One team in Hyderabad builds your website, then runs the search, ads and social that bring customers to it.</p>
            <div className="hp-actions">
              <a className="hp-btn hp-btn-solid" href="#audit">Get a free video audit</a>
              <a className="hp-btn hp-btn-line" href="#work">See our work</a>
            </div>
          </div>
          <div className="hp-rocket"><LineRocket /></div>
        </div>
      </section>

      <section id="work" className="hp-work">
        <div className="hp-wrap">
          <h2>Real projects, built by us</h2>
          <div className="hp-cards hp-gap">
            <article className="hp-qb">
              <div className="hp-qb-head">
                <h3>Quick Bite</h3>
                <p>A food delivery platform we built end to end: three Android apps for customers, restaurants and riders, and a web console to run it all.</p>
              </div>
              <div className="hp-phones hp-gap">
                {quickBiteScreens.map(screen => (
                  <figure key={screen.img}>
                    <div className="hp-phone">
                      <img src={`/images/home/${screen.img}.webp`} alt={screen.alt} width={640} height={1388} loading="lazy" />
                    </div>
                    <figcaption><strong>{screen.app}</strong>{screen.text}</figcaption>
                  </figure>
                ))}
              </div>
              <div className="hp-qb-foot">
                <p>Real app screens, shown with sample restaurants and orders.</p>
                <Link className="hp-link" to="/portfolio/cravio-food-delivery-platform">How we built Quick Bite</Link>
              </div>
            </article>

            {projects.map(project => (
              <article key={project.slug} className="hp-card" style={{ background: project.bg, color: project.fg }}>
                <div className="hp-card-copy">
                  <h3>{project.name}</h3>
                  <p>{project.text}</p>
                  <div className="hp-card-links">
                    <a className="hp-link" href={project.url} target="_blank" rel="noopener noreferrer">{project.label}</a>
                    <Link className="hp-link" to={`/portfolio/${project.slug}`} aria-label={`Case study: ${project.name}`}>Case study</Link>
                  </div>
                </div>
                <div className="hp-card-shot">
                  <img src={`/images/home/${project.img}.webp`} alt={`${project.name} website`} width={1300} height={650} loading="lazy" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="hp-services">
        <div className="hp-wrap">
          <h2>One team, so nobody can blame the other agency</h2>
          <ul className="hp-gap">
            {services.map(service => (
              <li key={service.path}>
                <Link className="hp-service" to={service.path}>
                  <h3>{service.name}</h3>
                  <p>{service.text}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="process">
        <div className="hp-wrap">
          <h2>What happens after you say yes</h2>
          <ol className="hp-steps hp-gap">
            {steps.map(step => (
              <li key={step.name} style={{ '--grow': step.grow } as React.CSSProperties}>
                <div style={{ background: step.bg, color: step.fg }}>{step.when}</div>
                <h3>{step.name}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="pricing" className="hp-pricing">
        <div className="hp-wrap">
          <h2>What this costs, before you have to ask</h2>
          <div className="hp-price-cols hp-gap">
            {prices.map(group => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.rows.map(row => (
                    <li key={row.name} className={row.pick ? 'hp-price is-pick' : 'hp-price'}>
                      <div>
                        <h4>{row.name}</h4>
                        <p>{row.text}</p>
                      </div>
                      <p>{row.price}</p>
                    </li>
                  ))}
                </ul>
                <Link className="hp-link" style={{ marginLeft: 20 }} to={group.link.to}>{group.link.text}</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="audit" className="hp-audit">
        <div className="hp-wrap">
          <div className="hp-audit-copy">
            <h2>See what your website is costing you</h2>
            <p>Send us your link. We record a short video of what’s broken, what’s missing and what to fix first. It’s free, and we reply within one business day.</p>
          </div>
          <AuditForm />
        </div>
      </section>

      <section id="questions" className="hp-faq">
        <div className="hp-wrap">
          <h2>Questions people ask us</h2>
          <div className="hp-faq-list">
            {faqs.map((item, i) => (
              <details key={item.q} open={i === 0}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
