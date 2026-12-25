import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import { websitePackages } from '../data/websitePackages';

interface PageProps {
  handleMouseEnter?: () => void;
  handleMouseLeave?: () => void;
  openContactModal?: (service?: string) => void;
}

export default function WebsiteDesignCostPage({
  handleMouseEnter,
  handleMouseLeave,
  openContactModal
}: PageProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    'name': 'Website Design and Development Cost in India | Digistellar',
    'headline': 'Website Design and Development Cost in India',
    'description': 'Real website design costs in India. Starter sites from ₹7,000, business sites from ₹35,000, online stores from ₹50,000 and mobile apps from ₹1,50,000. Understand what drives the price.',
    'url': 'https://digistellar.in/website-design-cost',
    'author': {
      '@type': 'Organization',
      'name': 'Digistellar'
    },
    'publisher': {
      '@type': 'Organization',
      'name': 'Digistellar'
    }
  };

  return (
    <main id="website-design-cost-main" className="pg pg-sun">
      <SEO
        title="Website Design & Development Cost in India | Digistellar"
        description="What a website costs in India: starter sites from ₹7,000, small business sites from ₹15,000, online stores from ₹50,000. See what changes the price."
        canonical="https://digistellar.in/website-design-cost"
        schema={schema}
      />

      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="pg-crumb">
          <Link to="/" className="hover:text-white-soft transition-colors">Home</Link>
          <span>/</span>
          <Link to="/pricing" className="hover:text-white-soft transition-colors">Pricing</Link>
          <span>/</span>
          <span className="text-accent font-medium">Website Cost in India</span>
        </nav>

        {/* HERO */}
        <header className="pg-hero">

          <h1 className="pg-title">
            Website Design and Development Cost in India
          </h1>

          <p className="text-muted text-base sm:text-xl leading-relaxed mb-6">
            A website in India costs from ₹7,000 with us for a starter site, up to ₹90,000 for an online store. Here is what changes website design and development cost, and what you should get at each price.
          </p>

          <div className="pg-lead">
            <span className="text-muted">Looking for our direct pricing packages?</span>
            <Link to="/pricing" className="text-accent font-semibold hover:underline inline-flex items-center gap-1">
              <span>View All Pricing Tables</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </header>

        {/* QUICK COST SUMMARY TABLE */}
        <section className="pg-section">
          <h2 className="pg-h2">
            Website and App Prices
          </h2>

          <div className="pg-table">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white-soft">
                  <th className="py-3.5 px-4 font-bold text-white-soft text-base">Project Type</th>
                  <th className="py-3.5 px-4 font-bold text-accent text-base">Our Price</th>
                  <th className="py-3.5 px-4 font-bold text-white-soft text-base">Typical Scope</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-soft text-muted">
                {websitePackages.map(pkg => (
                  <tr key={pkg.name}>
                    <td className="py-3.5 px-4 font-semibold text-white-soft">{pkg.name}</td>
                    <td className="py-3.5 px-4 font-bold text-white-soft">{pkg.price}</td>
                    <td className="py-3.5 px-4">{pkg.scope}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-base text-muted leading-relaxed">
            See our live references: Inspect our <Link to="/portfolio/cravio-food-delivery-platform" className="text-accent hover:underline">Quick Bite Multi-City Admin Console</Link> and <Link to="/portfolio/reymedic" className="text-accent hover:underline">Reymedic Corporate Healthcare Platform</Link> to see the exact fidelity these tiers represent.
          </p>
        </section>

        {/* SECTION: WHAT DRIVES THE COST */}
        <section className="pg-section pg-split">
          <h2 className="pg-h2">
            The 4 Major Drivers of Website Design Pricing
          </h2>

          <div className="space-y-4">
            <div className="pg-card">
              <h3 className="pg-h3">
                1. Page Volume and Content Readiness
              </h3>
              <p className="text-base">
                A 5-page portfolio site for a dental clinic and a 35-page multi-service corporate website with distinct case studies and service hubs require fundamentally different design and testing hours. If you already have vetted photography and written copy ready, the project moves faster and stays at the lower end of the range.
              </p>
            </div>

            <div className="pg-card">
              <h3 className="pg-h3">
                2. Custom Code vs. Bloated Templates
              </h3>
              <p className="text-base">
                Anyone can install a ₹3,000 WordPress theme or build a drag-and-drop site on Wix. The hidden penalty is 6-second page load times, dozens of conflicting plugins that break during updates, and messy HTML that Google refuses to rank. Hand-crafted, modern code (React, Next.js, clean CSS) loads in under 1.2 seconds and costs more to build initially, but converts substantially better.
              </p>
            </div>

            <div className="pg-card">
              <h3 className="pg-h3">
                3. Technical SEO and Semantic Markup
              </h3>
              <p className="text-base">
                A website that Google cannot crawl or understand is an invisible asset. Proper web design includes Open Graph tags, canonical links, XML sitemaps, structured schema data, and mobile Core Web Vitals compliance from day one.
              </p>
            </div>

            <div className="pg-card">
              <h3 className="pg-h3">
                4. Self-Serve Content Management (CMS)
              </h3>
              <p className="text-base">
                If your staff needs to update team members, publish blogs, edit pricing, or post notices without paying a developer every time, the website needs a structured CMS integration. Building intuitive editing panels adds upfront development time but saves recurring maintenance fees.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION: WHAT A STARTER SITE INCLUDES */}
        <section className="pg-section pg-split">

          <h2 className="pg-h2">
            What You Should Get for ₹7,000 – ₹10,000
          </h2>

          <div className="space-y-4 text-base text-muted leading-relaxed">
            <p>
              A small budget buys a small site, and that is enough for many new businesses. Our Starter Website keeps the price low by keeping the scope clear:
            </p>
            <ul className="space-y-2 list-disc list-inside">
              <li>One page, or a static site of up to 4 pages, that works properly on phones.</li>
              <li>A contact form and a WhatsApp button, so customers can reach you.</li>
              <li>Basic Google setup and 2 rounds of changes.</li>
              <li>You send the text, photos and logo. Domain and hosting are separate.</li>
              <li>Extra pages cost ₹1,500 each.</li>
            </ul>
            <p>
              Whoever you hire at this price, check three things: that the site opens quickly on a phone, that Google can read it, and that someone will answer if it breaks. If you want to edit pages yourself or sell online, choose a bigger package.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="pg-cta pg-cta-end text-center">
          <h2 className="pg-h2">
            Want an Exact Quote for Your Site?
          </h2>
          <p className="text-muted text-base max-w-lg mx-auto mb-6">
            Tell us what you need. We provide a transparent, line-by-line proposal with fixed scope, timeline, and zero hidden costs.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/pricing"
              className="pg-btn pg-btn-solid"
            >
              See All Packages on Pricing Page
            </Link>
            <Link
              to="/website-design-and-development"
              className="pg-btn pg-btn-line"
            >
              Explore Website Services Hub
            </Link>
            <button
              type="button"
              onClick={() => openContactModal && openContactModal('Website Cost Inquiry')}
              className="pg-btn pg-btn-line"
            >
              Contact Us Directly
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
