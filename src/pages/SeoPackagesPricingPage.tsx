import React from 'react';
import { Link } from 'react-router-dom';
import { 
  CheckCircle2, 
  ArrowRight, 
  ShieldAlert, 
  TrendingUp, 
  Search, 
  BarChart3, 
  Clock, 
  HelpCircle,
  XCircle,
  MessageCircle
} from 'lucide-react';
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
    'description': 'Transparent SEO packages and retainer pricing in India. Local SEO from ₹20,000/mo, national growth from ₹40,000/mo. No lock-in contracts, verifiable reporting.',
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
    <main id="seo-packages-pricing-main" className="min-h-screen bg-bg text-white-soft pt-32 sm:pt-40 pb-24 px-[5vw]">
      <SEO
        title="SEO Packages & Pricing in India | Digistellar"
        description="Transparent SEO packages and monthly retainer pricing in India. Local SEO from ₹20,000/mo, national growth from ₹40,000/mo. No lock-ins. Digistellar."
        canonical="https://digistellar.in/seo-packages-and-pricing"
        schema={schema}
      />

      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-muted">
          <Link to="/" className="hover:text-white-soft transition-colors">Home</Link>
          <span>/</span>
          <Link to="/pricing" className="hover:text-white-soft transition-colors">Pricing</Link>
          <span>/</span>
          <span className="text-accent font-medium">SEO Packages and Pricing</span>
        </nav>

        {/* HERO */}
        <header className="mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-accent bg-accent/10 border border-accent/20 uppercase tracking-widest mb-6">
            <span>Market Guide · Retainers & Scope</span>
          </div>

          <h1 className="font-display uppercase text-[clamp(min(2.25rem,8.2vw),5.5vw,3.75rem)] leading-[1.02] font-black tracking-tight text-white-soft mb-6">
            SEO Packages and Pricing in India
          </h1>

          <p className="text-muted text-base sm:text-xl leading-relaxed mb-6">
            Everything you need to know about professional SEO retainer costs in India: what reputable agencies charge, what deliverables matter, and how to evaluate return on investment.
          </p>

          <div className="p-4 rounded-xl bg-bg-secondary border border-border-soft flex items-center justify-between gap-4 text-xs">
            <span className="text-muted">Want our standard agency packages?</span>
            <Link to="/pricing" className="text-accent font-semibold hover:underline inline-flex items-center gap-1">
              <span>View Digistellar Pricing Page</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </header>

        {/* SECTION: SUMMARY OF PACKAGES */}
        <section className="mb-16">
          <h2 className="font-display uppercase text-xl sm:text-2xl font-bold text-white-soft mb-6">
            Monthly SEO Package Breakdown
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <div className="text-xs uppercase tracking-wider text-accent font-bold mb-1">Single-Market</div>
              <h3 className="font-display uppercase font-bold text-base text-white-soft mb-2">Local SEO Package</h3>
              <div className="text-xl font-extrabold text-white-soft mb-3">₹20,000 – ₹30,000<span className="text-xs text-muted font-normal"> /mo</span></div>
              <p className="text-xs text-muted leading-relaxed mb-4">
                Google Business Profile optimization, local citations, map pack rankings, and geo-targeted keywords for service areas or clinics.
              </p>
              <ul className="text-xs text-muted space-y-2">
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Google Business Profile audit</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Up to 15 regional keywords</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Monthly inquiry reporting</li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-bg-secondary border border-accent relative">
              <div className="absolute -top-3 left-4 px-2.5 py-0.5 rounded-full bg-accent text-[0.65rem] font-bold uppercase tracking-wider text-white">
                Most Common
              </div>
              <div className="text-xs uppercase tracking-wider text-accent font-bold mb-1">Multi-City / National</div>
              <h3 className="font-display uppercase font-bold text-base text-white-soft mb-2">Growth SEO Package</h3>
              <div className="text-xl font-extrabold text-white-soft mb-3">₹40,000 – ₹60,000<span className="text-xs text-muted font-normal"> /mo</span></div>
              <p className="text-xs text-muted leading-relaxed mb-4">
                For established businesses competing for high-volume commercial keywords nationwide against entrenched competitors.
              </p>
              <ul className="text-xs text-muted space-y-2">
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Technical site architecture fixes</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Content cluster production</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> White-hat link acquisition</li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <div className="text-xs uppercase tracking-wider text-accent font-bold mb-1">Aggressive Scale</div>
              <h3 className="font-display uppercase font-bold text-base text-white-soft mb-2">Full Partnership</h3>
              <div className="text-xl font-extrabold text-white-soft mb-3">₹75,000 – ₹1,20,000<span className="text-xs text-muted font-normal"> /mo</span></div>
              <p className="text-xs text-muted leading-relaxed mb-4">
                High-competition sectors, e-commerce stores, and brands scaling across international and Indian metropolitan territories.
              </p>
              <ul className="text-xs text-muted space-y-2">
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> SEO + Paid ad management</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Continuous site development</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Dedicated growth team</li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION: WHAT REAL SEO DELIVERABLES LOOK LIKE */}
        <section className="mb-16 space-y-6 text-muted text-base leading-relaxed">
          <h2 className="font-display uppercase text-xl sm:text-2xl font-bold text-white-soft">
            What You Should Actually Expect from an SEO Retainer
          </h2>
          <p>
            Many businesses pay for "SEO" for months without knowing what was done. A legitimate SEO engagement includes three tangible pillars every single month:
          </p>

          <div className="space-y-4">
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <h3 className="font-display uppercase text-base font-bold text-white-soft mb-2">
                Month 1: Technical Foundation & Index Cleanup
              </h3>
              <p className="text-sm">
                Resolving 404/410 errors, eliminating duplicate content, auditing XML sitemaps, fixing canonical tag leaks, implementing structured JSON-LD schemas, and boosting mobile Core Web Vitals.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <h3 className="font-display uppercase text-base font-bold text-white-soft mb-2">
                Months 2–3: Intent Mapping & Content Production
              </h3>
              <p className="text-sm">
                Auditing competitor keyword rankings, identifying search gaps, writing high-intent service and hub pages, and rewriting thin copy to answer genuine customer questions.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <h3 className="font-display uppercase text-base font-bold text-white-soft mb-2">
                Months 4+: Compounding Authority & Conversion Tracking
              </h3>
              <p className="text-sm">
                Securing authoritative digital PR mentions and editorial links, tracking verified conversions in Google Analytics, and refining on-page elements to turn search visitors into paying customers.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION: RED FLAGS */}
        <section className="mb-16 p-8 rounded-2xl bg-bg-secondary border border-accent/30">
          <div className="flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-wider mb-3">
            <ShieldAlert size={16} />
            <span>Buyer Beware</span>
          </div>

          <h2 className="font-display uppercase text-xl sm:text-2xl font-bold text-white-soft mb-4">
            Red Flags in Low-Cost "₹5,000 / Month" SEO Packages
          </h2>

          <div className="space-y-4 text-sm text-muted leading-relaxed">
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
        <section className="p-8 sm:p-10 rounded-3xl bg-bg-secondary border border-border-soft text-center">
          <h2 className="font-display uppercase text-xl sm:text-3xl font-bold text-white-soft mb-3">
            Want an Honest Review of Your Site's Search Health?
          </h2>
          <p className="text-muted text-sm max-w-lg mx-auto mb-6">
            We review your current keyword footprint, identify why competitors outrank you, and give you an exact monthly retainer quote without lock-in contracts.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/pricing"
              className="px-6 py-3 rounded-full font-bold text-xs sm:text-sm text-white bg-accent hover:bg-accent-hover transition-all"
            >
              See All Packages on Pricing Page
            </Link>
            <Link
              to="/seo-services"
              className="px-6 py-3 rounded-full font-semibold text-xs sm:text-sm text-white-soft bg-bg border border-border-soft hover:border-accent transition-all"
            >
              Explore SEO Services Hub
            </Link>
            <button
              type="button"
              onClick={() => openContactModal && openContactModal('SEO Retainer Inquiry')}
              className="px-6 py-3 rounded-full font-semibold text-xs sm:text-sm text-white-soft bg-bg border border-border-soft hover:border-accent transition-all"
            >
              Request SEO Assessment
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
