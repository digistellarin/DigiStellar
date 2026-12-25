import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, ShieldAlert, Search, XCircle } from 'lucide-react';
import SEO from '../components/SEO';

interface PageProps {
  handleMouseEnter?: () => void;
  handleMouseLeave?: () => void;
  openContactModal?: (service?: string) => void;
}

export default function SeoPackagesPricingPage({
  handleMouseEnter,
  handleMouseLeave,
  openContactModal
}: PageProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    'name': 'SEO Packages & Pricing in India | Digistellar',
    'headline': 'SEO Packages and Monthly Retainer Pricing Guide in India',
    'description': 'Transparent SEO packages and retainer pricing in India. Local SEO from ₹15,000/mo, national growth from ₹35,000/mo. No lock-in contracts, verifiable reporting.',
    'url': 'https://digistellar.in/seo-packages-and-pricing',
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
    <main id="seo-packages-pricing-main" className="pg pg-sky">
      <SEO
        title="SEO Cost in India: Monthly Packages & Prices | Digistellar"
        description="What SEO costs in India each month: local SEO from ₹15,000, national growth from ₹35,000. See what each package includes and what changes the price."
        canonical="https://digistellar.in/seo-packages-and-pricing"
        schema={schema}
      />

      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="pg-crumb">
          <Link to="/" className="hover:text-white-soft transition-colors">Home</Link>
          <span>/</span>
          <Link to="/pricing" className="hover:text-white-soft transition-colors">Pricing</Link>
          <span>/</span>
          <span className="text-accent font-medium">SEO Cost and Packages in India</span>
        </nav>

        {/* HERO */}
        <header className="pg-hero">

          <h1 className="pg-title">
            SEO Cost and Packages in India
          </h1>

          <p className="text-muted text-base sm:text-xl leading-relaxed mb-6">
            Our SEO costs from ₹15,000 a month for a local business and from ₹35,000 a month for a company competing across India. Here is what each package includes and how to judge if it is working.
          </p>

          <div className="pg-lead">
            <span className="text-muted">Want our standard agency packages?</span>
            <Link to="/pricing" className="text-accent font-semibold hover:underline inline-flex items-center gap-1">
              <span>View Digistellar Pricing Page</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </header>

        {/* SECTION: SUMMARY OF PACKAGES */}
        <section className="pg-section">
          <h2 className="pg-h2">
            Monthly SEO Package Breakdown
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="pg-card">
              <h3 className="pg-h3">Local SEO Package</h3>
              <div className="text-xl font-extrabold text-white-soft mb-3">₹15,000 – ₹25,000<span className="text-base text-muted font-normal"> /mo</span></div>
              <p className="text-base text-muted leading-relaxed mb-4">
                Google Business Profile optimization, local citations, map pack rankings, and geo-targeted keywords for service areas or clinics.
              </p>
              <ul className="text-base text-muted space-y-2">
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Google Business Profile audit</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Up to 15 regional keywords</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Monthly inquiry reporting</li>
              </ul>
            </div>

            <div className="pg-card pg-card-pick relative">
              <div className="pg-flag">
                Most Common
              </div>
              <h3 className="pg-h3">Growth SEO Package</h3>
              <div className="text-xl font-extrabold text-white-soft mb-3">₹35,000 – ₹55,000<span className="text-base text-muted font-normal"> /mo</span></div>
              <p className="text-base text-muted leading-relaxed mb-4">
                For established businesses competing for high-volume commercial keywords nationwide against entrenched competitors.
              </p>
              <ul className="text-base text-muted space-y-2">
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Technical site architecture fixes</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Content cluster production</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> White-hat link acquisition</li>
              </ul>
            </div>

            <div className="pg-card">
              <h3 className="pg-h3">Full Partnership</h3>
              <div className="text-xl font-extrabold text-white-soft mb-3">₹75,000 – ₹1,20,000<span className="text-base text-muted font-normal"> /mo</span></div>
              <p className="text-base text-muted leading-relaxed mb-4">
                High-competition sectors, e-commerce stores, and brands scaling across international and Indian metropolitan territories.
              </p>
              <ul className="text-base text-muted space-y-2">
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> SEO + Paid ad management</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Continuous site development</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Dedicated growth team</li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION: WHAT REAL SEO DELIVERABLES LOOK LIKE */}
        <section className="pg-section pg-split">
          <h2 className="pg-h2">
            What You Should Actually Expect from an SEO Retainer
          </h2>
          <p>
            Many businesses pay for "SEO" for months without knowing what was done. A legitimate SEO engagement includes three tangible pillars every single month:
          </p>

          <div className="space-y-4">
            <div className="pg-card">
              <h3 className="pg-h3">
                Month 1: Technical Foundation & Index Cleanup
              </h3>
              <p className="text-base">
                Resolving 404/410 errors, eliminating duplicate content, auditing XML sitemaps, fixing canonical tag leaks, implementing structured JSON-LD schemas, and boosting mobile Core Web Vitals.
              </p>
            </div>

            <div className="pg-card">
              <h3 className="pg-h3">
                Months 2–3: Intent Mapping & Content Production
              </h3>
              <p className="text-base">
                Auditing competitor keyword rankings, identifying search gaps, writing high-intent service and hub pages, and rewriting thin copy to answer genuine customer questions.
              </p>
            </div>

            <div className="pg-card">
              <h3 className="pg-h3">
                Months 4+: Compounding Authority & Conversion Tracking
              </h3>
              <p className="text-base">
                Securing authoritative digital PR mentions and editorial links, tracking verified conversions in Google Analytics, and refining on-page elements to turn search visitors into paying customers.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION: RED FLAGS */}
        <section className="pg-section pg-split">
          <div className="flex items-center gap-2 text-accent font-bold text-base mb-3">
            <ShieldAlert size={16} />
            <span>Buyer Beware</span>
          </div>

          <h2 className="pg-h2">
            Red Flags in Low-Cost "₹5,000 / Month" SEO Packages
          </h2>

          <div className="space-y-4 text-base text-muted leading-relaxed">
            <p>
              When an agency charges ₹5,000 a month for SEO, they are not performing manual work on your site. They are using automated software that does active damage:
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <XCircle size={15} className="text-accent shrink-0 mt-0.5" />
                <span><strong>Spam backlink blasts:</strong> Generating thousands of low-quality directory and forum links that trigger manual Google penalties.</span>
              </li>
              <li className="flex items-start gap-2">
                <XCircle size={15} className="text-accent shrink-0 mt-0.5" />
                <span><strong>Keyword guarantees:</strong> Promising "1st page in 30 days" by ranking for useless, zero-volume keywords that never bring a single customer.</span>
              </li>
              <li className="flex items-start gap-2">
                <XCircle size={15} className="text-accent shrink-0 mt-0.5" />
                <span><strong>Automated PDF reports:</strong> Sending auto-generated tool exports that report impressions without connecting them to inquiries or sales.</span>
              </li>
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section className="pg-cta pg-cta-end text-center">
          <h2 className="pg-h2">
            Want an Honest Review of Your Site's Search Health?
          </h2>
          <p className="text-muted text-base max-w-lg mx-auto mb-6">
            We review your current keyword footprint, identify why competitors outrank you, and give you an exact monthly retainer quote without lock-in contracts.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/pricing"
              className="pg-btn pg-btn-solid"
            >
              See All Packages on Pricing Page
            </Link>
            <Link
              to="/seo-services"
              className="pg-btn pg-btn-line"
            >
              Explore SEO Services Hub
            </Link>
            <button
              type="button"
              onClick={() => openContactModal && openContactModal('SEO Retainer Inquiry')}
              className="pg-btn pg-btn-line"
            >
              Request SEO Assessment
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
