import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Check, 
  ArrowRight, 
  Sparkles, 
  HelpCircle, 
  ShieldCheck, 
  Clock, 
  FileCode, 
  TrendingUp, 
  Search, 
  Megaphone, 
  Palette, 
  Video, 
  Layers, 
  AlertCircle,
  ExternalLink,
  MessageCircle,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import SEO from '../components/SEO';

interface PricingPageProps {
  handleMouseEnter?: () => void;
  handleMouseLeave?: () => void;
  openContactModal?: (service?: string) => void;
}

export default function PricingPage({
  handleMouseEnter,
  handleMouseLeave,
  openContactModal
}: PricingPageProps) {
  const websitePackages = [
    {
      name: 'Starter Website',
      price: '₹25,000 – ₹40,000',
      period: 'one-time',
      desc: 'Ideal for local businesses, clinics, and professional practices needing an authoritative online foundation.',
      features: [
        'Up to 5 pages engineered for conversion',
        'Fully mobile-responsive & fast loading',
        'Foundational technical & on-page SEO setup',
        'Google Business Profile integration & map setup',
        'Direct inquiry contact form & spam protection',
        '1 month post-launch technical support'
      ],
      ctaText: 'Get Starter Scope',
      popular: false
    },
    {
      name: 'Business Website',
      price: '₹50,000 – ₹85,000',
      period: 'one-time',
      desc: 'For growing companies that require self-serve editing, multi-service architecture, and search indexation.',
      features: [
        '10–15 structured content pages',
        'Content management system (CMS) so you edit yourself',
        'Full on-page SEO, schema markup & meta hierarchy',
        'Google Analytics 4 & conversion event tracking',
        'High-speed server architecture & caching',
        '3 months post-launch technical support'
      ],
      ctaText: 'Get Business Scope',
      popular: true
    },
    {
      name: 'E-commerce Store',
      price: '₹85,000 – ₹1,50,000',
      period: 'one-time',
      desc: 'Complete commercial digital storefront built for seamless transaction flows and mobile checkout speed.',
      features: [
        'Full online store architecture',
        'Indian & international payment gateway integration',
        'Structured product catalogue & taxonomy',
        'Automated order management & notifications',
        'Product-level schema & commercial SEO',
        'Inventory tracking & customer portal'
      ],
      ctaText: 'Get E-commerce Scope',
      popular: false
    },
    {
      name: 'Web Application',
      price: 'From ₹1,50,000',
      period: 'custom quote',
      desc: 'Custom software platforms, operations consoles, and multi-tenant systems engineered to scale.',
      features: [
        'Custom frontend & backend engineering (Next.js/React)',
        'Administrative operations consoles & dashboards',
        'Role-Based Access Control (RBAC) & permissions',
        'Third-party API integrations & database systems',
        'Live data telemetry, audit logs & settlements',
        'Dedicated deployment infrastructure'
      ],
      ctaText: 'Discuss Custom App',
      popular: false
    }
  ];

  const monthlyRetainers = [
    {
      name: 'Growth Essentials',
      price: '₹20,000 – ₹30,000',
      period: '/ month',
      desc: 'Foundation for steady search authority and local customer acquisition.',
      features: [
        'Continuous technical & on-page SEO execution',
        'Google Business Profile active management & audit',
        'Monthly search performance & enquiry reporting',
        'Quarterly site speed and health audits'
      ],
      ctaText: 'Start Essentials'
    },
    {
      name: 'Growth Plus',
      price: '₹40,000 – ₹60,000',
      period: '/ month',
      desc: 'Comprehensive multi-channel push for businesses competing in metro markets.',
      features: [
        'Comprehensive technical & commercial keyword SEO',
        'Active social media marketing on two primary platforms',
        'High-value content production (articles, creatives, copy)',
        'Competitor search gap monitoring & monthly reporting'
      ],
      ctaText: 'Start Growth Plus',
      popular: true
    },
    {
      name: 'Full Partnership',
      price: '₹75,000 – ₹1,20,000',
      period: '/ month',
      desc: 'Your outsourced digital growth team uniting websites, search, and paid acquisition.',
      features: [
        'Everything included in Growth Plus',
        'End-to-end paid advertising management (Google & Meta)',
        'Continuous website optimization & feature development',
        'Conversion rate optimization (CRO) & A/B testing',
        'Priority Slack/WhatsApp communication channel'
      ],
      ctaText: 'Engage Full Partnership'
    }
  ];

  const pricingSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    'name': 'Digital Marketing & Website Pricing in India | Digistellar',
    'url': 'https://digistellar.in/pricing',
    'description': 'Clear pricing for websites, SEO, ads and branding. Websites from ₹25,000, monthly retainers from ₹20,000. No hidden costs, no lock-in contracts.',
    'breadcrumb': {
      '@type': 'BreadcrumbList',
      'itemListElement': [
        {
          '@type': 'ListItem',
          'position': 1,
          'name': 'Home',
          'item': 'https://digistellar.in/'
        },
        {
          '@type': 'ListItem',
          'position': 2,
          'name': 'Pricing',
          'item': 'https://digistellar.in/pricing'
        }
      ]
    },
    'mainEntity': {
      '@type': 'PriceSpecification',
      'priceCurrency': 'INR',
      'minPrice': '20000',
      'description': 'Website development from ₹25,000, monthly marketing retainers from ₹20,000.'
    }
  };

  return (
    <main id="pricing-main" className="min-h-screen bg-bg text-white-soft pt-32 sm:pt-40 pb-24 px-[5vw]">
      <SEO
        title="Digital Marketing & Website Pricing in India | Digistellar"
        description="Clear pricing for websites, SEO, ads and branding. Websites from ₹25,000, monthly retainers from ₹20,000. No hidden costs, no lock-in contracts."
        canonical="https://digistellar.in/pricing"
        schema={pricingSchema}
      />

      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-muted">
          <Link to="/" className="hover:text-white-soft transition-colors">Home</Link>
          <span>/</span>
          <span className="text-accent font-medium">Pricing</span>
        </nav>

        {/* HERO SECTION */}
        <header className="mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-accent bg-accent/10 border border-accent/20 uppercase tracking-widest mb-6">
            <span>Transparent Pricing · No Sales Traps</span>
          </div>

          <h1 className="font-display uppercase text-[clamp(min(2.5rem,8.2vw),6vw,4.5rem)] leading-[0.98] font-black tracking-tight text-white-soft mb-6">
            Pricing
          </h1>

          <h2 className="text-xl sm:text-2xl font-bold text-white-soft/90 mb-4">
            What this costs, before you have to ask
          </h2>

          <div className="space-y-4 text-muted text-base sm:text-lg leading-relaxed max-w-3xl">
            <p>
              Most agencies make you book a call to find out whether you can afford them. We think that wastes everyone's time — yours and ours.
            </p>
            <p>
              Below are real starting prices. The final number depends on scope, how competitive your market is, and how much already exists. But you will not find a range here that turns out to be triple after a discovery call.
            </p>
          </div>

          {/* Quick cluster links */}
          <div className="flex flex-wrap items-center gap-3 mt-8 pt-6 border-t border-border-soft text-xs">
            <span className="text-muted uppercase tracking-wider font-semibold">Deep-Dive Guides:</span>
            <Link 
              to="/website-design-cost" 
              className="px-3 py-1.5 rounded-lg bg-bg-secondary border border-border-soft hover:border-accent text-white-soft hover:text-accent transition-colors"
            >
              Website Design Cost Guide →
            </Link>
            <Link 
              to="/seo-packages-and-pricing" 
              className="px-3 py-1.5 rounded-lg bg-bg-secondary border border-border-soft hover:border-accent text-white-soft hover:text-accent transition-colors"
            >
              SEO Packages & Pricing Guide →
            </Link>
          </div>
        </header>

        {/* SECTION 1: WEBSITE PROJECTS */}
        <section className="mb-20 sm:mb-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-border-soft">
            <div>
              <div className="text-xs uppercase tracking-widest text-accent font-bold mb-1">One-Time Investments</div>
              <h2 className="font-display uppercase text-2xl sm:text-3xl font-bold text-white-soft">
                Website Projects
              </h2>
            </div>
            <Link 
              to="/website-design-and-development" 
              className="text-xs text-accent hover:underline inline-flex items-center gap-1 font-semibold"
            >
              <span>Explore Website Services Hub</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {websitePackages.map((pkg, idx) => (
              <div 
                key={idx} 
                className={`flex flex-col justify-between p-6 rounded-2xl bg-bg-secondary border ${pkg.popular ? 'border-accent shadow-[0_0_24px_rgba(249,69,45,0.15)] relative' : 'border-border-soft'} transition-all hover:border-accent/60`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-6 px-3 py-0.5 rounded-full bg-accent text-[0.65rem] font-extrabold uppercase tracking-wider text-white">
                    Most Popular
                  </div>
                )}
                <div>
                  <h3 className="font-display uppercase font-bold text-lg text-white-soft mb-2">
                    {pkg.name}
                  </h3>
                  <div className="mb-3">
                    <span className="text-xl sm:text-2xl font-extrabold text-white-soft">{pkg.price}</span>
                    <span className="text-xs text-muted block mt-0.5">{pkg.period}</span>
                  </div>
                  <p className="text-xs text-muted leading-relaxed mb-6">
                    {pkg.desc}
                  </p>

                  <div className="text-xs uppercase font-semibold text-white-soft/80 tracking-wider mb-3">
                    What's included:
                  </div>
                  <ul className="space-y-2.5 mb-6 text-xs text-muted">
                    {pkg.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2">
                        <CheckCircle2 size={14} className="text-accent shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => openContactModal && openContactModal(`Website Project: ${pkg.name}`)}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  className={`w-full py-2.5 px-4 rounded-xl font-semibold text-xs transition-all ${
                    pkg.popular 
                      ? 'bg-accent text-white hover:bg-accent-hover shadow-[0_0_16px_rgba(249,69,45,0.3)]' 
                      : 'bg-bg border border-border-soft text-white-soft hover:border-accent'
                  }`}
                >
                  {pkg.ctaText}
                </button>
              </div>
            ))}
          </div>

          <div className="p-5 rounded-xl bg-bg-secondary/60 border border-border-soft text-xs sm:text-sm text-muted leading-relaxed flex items-start gap-3">
            <ShieldCheck size={20} className="text-accent shrink-0 mt-0.5" />
            <div>
              <strong className="text-white-soft font-semibold">Our foundational standard: </strong>
              Every website is built to load fast, work properly on phones, and be readable by Google from day one. That last part is not standard — plenty of agencies ship sites that search engines cannot read at all.
            </div>
          </div>
        </section>

        {/* SECTION 2: MONTHLY RETAINERS */}
        <section className="mb-20 sm:mb-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-border-soft">
            <div>
              <div className="text-xs uppercase tracking-widest text-accent font-bold mb-1">Ongoing Growth & Partnership</div>
              <h2 className="font-display uppercase text-2xl sm:text-3xl font-bold text-white-soft">
                Monthly Retainers
              </h2>
            </div>
            <Link 
              to="/seo-services" 
              className="text-xs text-accent hover:underline inline-flex items-center gap-1 font-semibold"
            >
              <span>Explore SEO Services Hub</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {monthlyRetainers.map((ret, idx) => (
              <div 
                key={idx} 
                className={`flex flex-col justify-between p-7 rounded-2xl bg-bg-secondary border ${ret.popular ? 'border-accent shadow-[0_0_24px_rgba(249,69,45,0.15)] relative' : 'border-border-soft'} transition-all hover:border-accent/60`}
              >
                {ret.popular && (
                  <div className="absolute -top-3 left-6 px-3 py-0.5 rounded-full bg-accent text-[0.65rem] font-extrabold uppercase tracking-wider text-white">
                    Recommended Retainer
                  </div>
                )}
                <div>
                  <h3 className="font-display uppercase font-bold text-lg text-white-soft mb-2">
                    {ret.name}
                  </h3>
                  <div className="mb-3">
                    <span className="text-2xl sm:text-3xl font-extrabold text-white-soft">{ret.price}</span>
                    <span className="text-xs text-muted block mt-0.5">{ret.period}</span>
                  </div>
                  <p className="text-xs text-muted leading-relaxed mb-6">
                    {ret.desc}
                  </p>

                  <div className="text-xs uppercase font-semibold text-white-soft/80 tracking-wider mb-3">
                    What's included:
                  </div>
                  <ul className="space-y-3 mb-6 text-xs text-muted">
                    {ret.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2">
                        <CheckCircle2 size={14} className="text-accent shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => openContactModal && openContactModal(`Monthly Retainer: ${ret.name}`)}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  className={`w-full py-3 px-4 rounded-xl font-semibold text-xs transition-all ${
                    ret.popular 
                      ? 'bg-accent text-white hover:bg-accent-hover shadow-[0_0_16px_rgba(249,69,45,0.3)]' 
                      : 'bg-bg border border-border-soft text-white-soft hover:border-accent'
                  }`}
                >
                  {ret.ctaText}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 3: BRANDING & DESIGN + AD MANAGEMENT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20 sm:mb-24">
          {/* Branding and Design */}
          <section className="p-7 sm:p-8 rounded-2xl bg-bg-secondary border border-border-soft flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="text-xs uppercase tracking-widest text-accent font-bold">Visual Identity</div>
                <Link to="/branding-and-logo-design" className="text-xs text-accent hover:underline inline-flex items-center gap-1">
                  <span>Branding Hub</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
              <h2 className="font-display uppercase text-xl sm:text-2xl font-bold text-white-soft mb-4">
                Branding and Design
              </h2>
              <p className="text-xs text-muted mb-6 leading-relaxed">
                Distinctive graphic identities engineered for longevity, scalable typography systems, and commercial trademark ownership.
              </p>

              <div className="divide-y divide-border-soft border-t border-b border-border-soft mb-6">
                <div className="py-3.5 flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-sm text-white-soft block">Logo design</span>
                    <span className="text-[0.72rem] text-muted">3 initial concepts, vector source files, complete commercial rights</span>
                  </div>
                  <span className="text-base font-bold text-accent">₹8,000 – ₹20,000</span>
                </div>
                <div className="py-3.5 flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-sm text-white-soft block">Brand identity system</span>
                    <span className="text-[0.72rem] text-muted">Logo, color palette, typography hierarchy, social asset kit</span>
                  </div>
                  <span className="text-base font-bold text-accent">₹20,000 – ₹50,000</span>
                </div>
                <div className="py-3.5 flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-sm text-white-soft block">Brand guidelines document</span>
                    <span className="text-[0.72rem] text-muted">Comprehensive usage rules, minimum clear space, digital & print specs</span>
                  </div>
                  <span className="text-base font-bold text-accent">₹15,000 – ₹30,000</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openContactModal && openContactModal('Branding & Design Pricing')}
              className="w-full py-2.5 px-4 rounded-xl font-semibold text-xs bg-bg border border-border-soft text-white-soft hover:border-accent transition-all"
            >
              Discuss Branding Requirements
            </button>
          </section>

          {/* Ad Management */}
          <section className="p-7 sm:p-8 rounded-2xl bg-bg-secondary border border-border-soft flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="text-xs uppercase tracking-widest text-accent font-bold">Paid Performance</div>
                <Link to="/google-ads-management" className="text-xs text-accent hover:underline inline-flex items-center gap-1">
                  <span>Google Ads Hub</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
              <h2 className="font-display uppercase text-xl sm:text-2xl font-bold text-white-soft mb-4">
                Ad Management
              </h2>

              <div className="p-4 rounded-xl bg-bg border border-border-soft mb-6">
                <div className="text-xs uppercase tracking-wider text-muted mb-1">Standard Fee Structure</div>
                <div className="text-xl sm:text-2xl font-extrabold text-accent mb-2">
                  15–20% <span className="text-sm font-normal text-muted">of monthly ad spend</span>
                </div>
                <div className="text-xs text-muted">
                  Minimum management fee: <strong className="text-white-soft">₹15,000 / month</strong>
                </div>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-muted leading-relaxed mb-6">
                <p>
                  Your ad budget is separate and goes directly to Google or Meta. We never take a margin on your ad spend, and you keep ownership of the ad account.
                </p>
                <p>
                  If you leave, the account, its historical conversion data, and its machine-learning optimizations go with you.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openContactModal && openContactModal('Paid Ads Management Inquiry')}
              className="w-full py-2.5 px-4 rounded-xl font-semibold text-xs bg-bg border border-border-soft text-white-soft hover:border-accent transition-all"
            >
              Inquire About Paid Advertising
            </button>
          </section>
        </div>

        {/* SECTION 4: WHAT CHANGES THE PRICE & WHAT WE DON'T DO */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20 sm:mb-24">
          {/* What changes the price */}
          <section className="p-7 sm:p-8 rounded-2xl bg-bg-secondary border border-border-soft">
            <h2 className="font-display uppercase text-xl sm:text-2xl font-bold text-white-soft mb-6 flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-accent" />
              <span>What changes the price</span>
            </h2>
            <ul className="space-y-4 text-xs sm:text-sm text-muted leading-relaxed">
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                <div>
                  <strong className="text-white-soft">How competitive your market is.</strong> SEO for a dental clinic in a small town costs less than SEO for a real estate developer in a metro.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                <div>
                  <strong className="text-white-soft">How much content exists.</strong> If you have product descriptions, photos and copy ready, the build is faster.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                <div>
                  <strong className="text-white-soft">How many pages.</strong> A 5-page site and a 40-page site are different projects.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                <div>
                  <strong className="text-white-soft">Whether anything needs fixing first.</strong> Sometimes an existing site needs repair before new work makes sense. We'll tell you if that's the case, and it usually costs less than you expect.
                </div>
              </li>
            </ul>
          </section>

          {/* What we don't do */}
          <section className="p-7 sm:p-8 rounded-2xl bg-bg-secondary border border-border-soft">
            <h2 className="font-display uppercase text-xl sm:text-2xl font-bold text-white-soft mb-6 flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-accent" />
              <span>What we don't do</span>
            </h2>
            <ul className="space-y-4 text-xs sm:text-sm text-muted leading-relaxed">
              <li className="flex items-start gap-3">
                <XCircle size={16} className="text-accent shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white-soft">No lock-in contracts.</strong> Retainers are monthly. If we're not producing, you leave.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <XCircle size={16} className="text-accent shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white-soft">No ranking guarantees.</strong> Nobody can guarantee a Google position. Any agency that does is either misunderstanding how search works or hoping you do.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <XCircle size={16} className="text-accent shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white-soft">No charging for our own mistakes.</strong> If we build something wrong, we fix it.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <XCircle size={16} className="text-accent shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white-soft">No hidden add-ons.</strong> Hosting, domains and third-party tools are quoted up front, not billed as surprises later.
                </div>
              </li>
            </ul>
          </section>
        </div>

        {/* SECTION 5: WHERE TO START IF YOU'RE NOT SURE (Free Video Audit CTA) */}
        <section className="mb-20 sm:mb-24 p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-bg-secondary to-bg-tertiary border border-accent/30 text-center relative overflow-hidden shadow-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-accent bg-accent/10 border border-accent/20 uppercase tracking-widest mb-6">
            <Video size={13} />
            <span>Free Diagnostic Review</span>
          </div>

          <h2 className="font-display uppercase text-[length:min(1.5rem,7vw)] sm:text-4xl font-extrabold text-white-soft tracking-tight mb-4">
            Where to start if you're not sure
          </h2>

          <div className="max-w-2xl mx-auto space-y-4 text-muted text-sm sm:text-base mb-8 leading-relaxed">
            <p>
              Send us your website. We'll record a short video showing exactly what's costing you customers — what's broken, what's missing, what to fix first. It's free, it takes us about twenty minutes, and there's no obligation attached.
            </p>
            <p>
              Most people find it more useful than a sales call, because it's specific to their actual site rather than a generic pitch.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => openContactModal && openContactModal('Free 20-Minute Video Audit Request')}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="px-8 py-3.5 rounded-full font-bold text-sm text-white-soft bg-accent hover:bg-accent-hover shadow-[0_0_24px_rgba(249,69,45,0.35)] transition-all"
            >
              Get Free Video Audit
            </button>
            <a
              href="https://wa.me/917684865330?text=Hi%20Digistellar%2C%20I%20want%20to%20request%20the%20free%20video%20audit%20for%20my%20website."
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm text-white-soft bg-bg border border-border-soft hover:border-accent transition-all"
            >
              <MessageCircle size={16} className="text-accent" />
              <span>Request on WhatsApp</span>
            </a>
          </div>
        </section>

        {/* SECTION 6: CORE HUBS & PROVEN WORK INTERNAL LINKS */}
        <section className="pt-12 border-t border-border-soft">
          <div className="text-xs uppercase tracking-widest text-accent font-bold mb-2">Explore Related Services & Proof</div>
          <h2 className="font-display uppercase text-xl sm:text-2xl font-bold text-white-soft mb-8">
            Detailed Service Hubs & Client Case Studies
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            {[
              { title: 'SEO & Organic Growth', path: '/seo-services', desc: 'Technical audits, search authority and keyword strategy.' },
              { title: 'Website Design & Development', path: '/website-design-and-development', desc: 'Sub-second loading sites engineered for conversions.' },
              { title: 'Digital Marketing Services', path: '/digital-marketing-services', desc: 'Full-funnel marketing uniting SEO, PPC, and social.' },
              { title: 'Google Ads Management', path: '/google-ads-management', desc: 'Precision campaigns that maximize acquisition ROI.' },
              { title: 'Social Media Marketing', path: '/social-media-marketing', desc: 'Organic authority, reels, and paid community building.' },
              { title: 'Branding & Logo Design', path: '/branding-and-logo-design', desc: 'Visual identity systems, typography, and guidelines.' }
            ].map((hub, idx) => (
              <Link
                key={idx}
                to={hub.path}
                className="p-5 rounded-xl bg-bg-secondary border border-border-soft hover:border-accent transition-all group"
              >
                <div className="font-display uppercase text-sm font-bold text-white-soft group-hover:text-accent transition-colors mb-1">
                  {hub.title}
                </div>
                <p className="text-xs text-muted leading-relaxed">{hub.desc}</p>
              </Link>
            ))}
          </div>

          <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-sm font-bold text-white-soft mb-1">Want to review verified software & site builds first?</div>
              <div className="text-xs text-muted">
                Inspect our multi-city food delivery platform (<Link to="/portfolio/cravio-food-delivery-platform" className="text-accent hover:underline">Quick Bite</Link>) or pharmaceutical catalog (<Link to="/portfolio/reymedic" className="text-accent hover:underline">Reymedic</Link>).
              </div>
            </div>
            <Link
              to="/portfolio"
              className="px-5 py-2.5 rounded-full text-xs font-semibold bg-bg border border-border-soft text-white-soft hover:border-accent transition-all shrink-0"
            >
              View Full Portfolio →
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
