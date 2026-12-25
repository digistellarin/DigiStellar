import React from 'react';
import { Link } from 'react-router-dom';
import { 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Layers, 
  Cpu, 
  AlertTriangle, 
  HelpCircle, 
  FileCode,
  DollarSign,
  TrendingUp,
  MessageCircle
} from 'lucide-react';
import SEO from '../components/SEO';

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
    'name': 'Website Design Cost in India: 2025–2026 Price Guide | Digistellar',
    'headline': 'Website Design Cost in India: Complete Transparent Price Breakdown',
    'description': 'Real website design costs in India. Starter sites from ₹25,000, business sites from ₹50,000, and e-commerce from ₹85,000. Understand what drives price and avoid common agency traps.',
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
    <main id="website-design-cost-main" className="min-h-screen bg-bg text-white-soft pt-32 sm:pt-40 pb-24 px-[5vw]">
      <SEO
        title="Website Design Cost in India (2025–2026 Price Guide) | Digistellar"
        description="Detailed breakdown of website design costs in India. Starter sites from ₹25,000, business sites from ₹50,000, e-commerce from ₹85,000. Honest pricing by Digistellar."
        canonical="https://digistellar.in/website-design-cost"
        schema={schema}
      />

      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-muted">
          <Link to="/" className="hover:text-white-soft transition-colors">Home</Link>
          <span>/</span>
          <Link to="/pricing" className="hover:text-white-soft transition-colors">Pricing</Link>
          <span>/</span>
          <span className="text-accent font-medium">Website Design Cost</span>
        </nav>

        {/* HERO */}
        <header className="mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-accent bg-accent/10 border border-accent/20 uppercase tracking-widest mb-6">
            <span>Market Analysis & Cost Breakdown</span>
          </div>

          <h1 className="font-display uppercase text-[clamp(min(2.25rem,8.2vw),5.5vw,3.75rem)] leading-[1.02] font-black tracking-tight text-white-soft mb-6">
            Website Design Cost in India
          </h1>

          <p className="text-muted text-base sm:text-xl leading-relaxed mb-6">
            A practical, no-nonsense breakdown of what professional website design costs in India, what variables dictate the quote, and why cheap websites usually end up costing double.
          </p>

          <div className="p-4 rounded-xl bg-bg-secondary border border-border-soft flex items-center justify-between gap-4 text-xs">
            <span className="text-muted">Looking for our direct pricing packages?</span>
            <Link to="/pricing" className="text-accent font-semibold hover:underline inline-flex items-center gap-1">
              <span>View All Pricing Tables</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </header>

        {/* QUICK COST SUMMARY TABLE */}
        <section className="mb-16">
          <h2 className="font-display uppercase text-xl sm:text-2xl font-bold text-white-soft mb-6">
            Realistic Cost Ranges for Website Projects in India
          </h2>

          <div className="overflow-x-auto rounded-2xl border border-border-soft bg-bg-secondary mb-6">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-border-soft bg-bg-tertiary">
                  <th className="py-3.5 px-4 font-bold text-white-soft uppercase text-[0.7rem] tracking-wider">Project Type</th>
                  <th className="py-3.5 px-4 font-bold text-accent uppercase text-[0.7rem] tracking-wider">Realistic Price</th>
                  <th className="py-3.5 px-4 font-bold text-white-soft uppercase text-[0.7rem] tracking-wider">Typical Scope</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-soft text-muted">
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-white-soft">Starter Business Site</td>
                  <td className="py-3.5 px-4 font-bold text-white-soft">₹25,000 – ₹40,000</td>
                  <td className="py-3.5 px-4">Up to 5 pages, mobile-first design, basic SEO, contact forms, Google Maps.</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-white-soft">Custom Corporate Site</td>
                  <td className="py-3.5 px-4 font-bold text-white-soft">₹50,000 – ₹85,000</td>
                  <td className="py-3.5 px-4">10–15 pages, self-editable CMS, complete on-page SEO, analytics, 3-month support.</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-white-soft">E-commerce Store</td>
                  <td className="py-3.5 px-4 font-bold text-white-soft">₹85,000 – ₹1,50,000</td>
                  <td className="py-3.5 px-4">Payment gateway, inventory, product catalog, customer accounts, tax rules.</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-white-soft">Custom Web Application</td>
                  <td className="py-3.5 px-4 font-bold text-white-soft">From ₹1,50,000</td>
                  <td className="py-3.5 px-4">Custom backend/frontend, admin consoles, user roles, real-time data integrations.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-xs text-muted leading-relaxed">
            See our live references: Inspect our <Link to="/portfolio/cravio-food-delivery-platform" className="text-accent hover:underline">Quick Bite Multi-City Admin Console</Link> and <Link to="/portfolio/reymedic" className="text-accent hover:underline">Reymedic Corporate Healthcare Platform</Link> to see the exact fidelity these tiers represent.
          </p>
        </section>

        {/* SECTION: WHAT DRIVES THE COST */}
        <section className="mb-16 space-y-6 text-muted text-base leading-relaxed">
          <h2 className="font-display uppercase text-xl sm:text-2xl font-bold text-white-soft">
            The 4 Major Drivers of Website Design Pricing
          </h2>

          <div className="space-y-4">
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <h3 className="font-display uppercase text-base font-bold text-white-soft mb-2">
                1. Page Volume and Content Readiness
              </h3>
              <p className="text-sm">
                A 5-page portfolio site for a dental clinic and a 35-page multi-service corporate website with distinct case studies and service hubs require fundamentally different design and testing hours. If you already have vetted photography and written copy ready, the project moves faster and stays at the lower end of the range.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <h3 className="font-display uppercase text-base font-bold text-white-soft mb-2">
                2. Custom Code vs. Bloated Templates
              </h3>
              <p className="text-sm">
                Anyone can install a ₹3,000 WordPress theme or build a drag-and-drop site on Wix. The hidden penalty is 6-second page load times, dozens of conflicting plugins that break during updates, and messy HTML that Google refuses to rank. Hand-crafted, modern code (React, Next.js, clean CSS) loads in under 1.2 seconds and costs more to build initially, but converts substantially better.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <h3 className="font-display uppercase text-base font-bold text-white-soft mb-2">
                3. Technical SEO and Semantic Markup
              </h3>
              <p className="text-sm">
                A website that Google cannot crawl or understand is an invisible asset. Proper web design includes Open Graph tags, canonical links, XML sitemaps, structured schema data, and mobile Core Web Vitals compliance from day one.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <h3 className="font-display uppercase text-base font-bold text-white-soft mb-2">
                4. Self-Serve Content Management (CMS)
              </h3>
              <p className="text-sm">
                If your staff needs to update team members, publish blogs, edit pricing, or post notices without paying a developer every time, the website needs a structured CMS integration. Building intuitive editing panels adds upfront development time but saves recurring maintenance fees.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION: THE DANGER OF "₹5,000 WEBSITES" */}
        <section className="mb-16 p-8 rounded-2xl bg-bg-secondary border border-accent/30">
          <div className="flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-wider mb-3">
            <AlertTriangle size={16} />
            <span>The Reality of Cheap Web Design</span>
          </div>

          <h2 className="font-display uppercase text-xl sm:text-2xl font-bold text-white-soft mb-4">
            Why ₹5,000 – ₹10,000 Websites End Up Costing Double
          </h2>

          <div className="space-y-4 text-sm text-muted leading-relaxed">
            <p>
              In India, thousands of freelancers and budget agencies offer "complete websites for ₹6,999". Here is what usually happens:
            </p>
            <ul className="space-y-2 list-disc list-inside">
              <li>They install a pirated, bloated theme containing unpatched security vulnerabilities.</li>
              <li>The site takes 5–8 seconds to open on phones, causing 70%+ of prospective buyers to bounce immediately.</li>
              <li>No SEO is implemented — meta descriptions are left blank, headings are broken, and the site cannot be found on Google.</li>
              <li>When something breaks after launch, the freelancer stops answering calls, forcing you to pay an agency to rebuild the site from scratch.</li>
            </ul>
            <p>
              A website is a commercial tool meant to win trust and generate inquiries. Paying a realistic amount up front protects your brand and produces compounding business returns.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="p-8 sm:p-10 rounded-3xl bg-bg-secondary border border-border-soft text-center">
          <h2 className="font-display uppercase text-xl sm:text-3xl font-bold text-white-soft mb-3">
            Want an Exact Quote for Your Site?
          </h2>
          <p className="text-muted text-sm max-w-lg mx-auto mb-6">
            Tell us what you need. We provide a transparent, line-by-line proposal with fixed scope, timeline, and zero hidden costs.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/pricing"
              className="px-6 py-3 rounded-full font-bold text-xs sm:text-sm text-white bg-accent hover:bg-accent-hover transition-all"
            >
              See All Packages on Pricing Page
            </Link>
            <Link
              to="/website-design-and-development"
              className="px-6 py-3 rounded-full font-semibold text-xs sm:text-sm text-white-soft bg-bg border border-border-soft hover:border-accent transition-all"
            >
              Explore Website Services Hub
            </Link>
            <button
              type="button"
              onClick={() => openContactModal && openContactModal('Website Cost Inquiry')}
              className="px-6 py-3 rounded-full font-semibold text-xs sm:text-sm text-white-soft bg-bg border border-border-soft hover:border-accent transition-all"
            >
              Contact Us Directly
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
