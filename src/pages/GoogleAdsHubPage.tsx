import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO.tsx';
import { 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  ArrowRight, 
  Phone, 
  MessageCircle, 
  Sparkles, 
  Search, 
  Clock, 
  MapPin, 
  Target, 
  TrendingUp, 
  ShieldAlert, 
  Sliders, 
  BarChart3, 
  DollarSign, 
  Layers, 
  Eye, 
  Zap, 
  FileCheck 
} from 'lucide-react';

interface PageProps {
  handleMouseEnter?: () => void;
  handleMouseLeave?: () => void;
  openContactModal?: (service?: string) => void;
}

export default function GoogleAdsHubPage({ handleMouseEnter, handleMouseLeave, openContactModal }: PageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': 'https://digistellar.in/google-ads-management#service',
        'name': 'Google Ads Management Services',
        'url': 'https://digistellar.in/google-ads-management',
        'description': 'Google Ads management that stops wasted spend and delivers qualified leads. Search, Display, Remarketing and Performance Max campaigns for businesses across India and worldwide.',
        'provider': {
          '@id': 'https://digistellar.in/#organization'
        },
        'serviceType': 'Pay Per Click Advertising',
        'areaServed': [
          { '@type': 'Country', 'name': 'India' },
          { '@type': 'Place', 'name': 'Worldwide (remote)' }
        ]
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://digistellar.in/google-ads-management#breadcrumb',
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
            'name': 'Services',
            'item': 'https://digistellar.in/services'
          },
          {
            '@type': 'ListItem',
            'position': 3,
            'name': 'Google Ads Management Services',
            'item': 'https://digistellar.in/google-ads-management'
          }
        ]
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://digistellar.in/google-ads-management#faq',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'How much should I spend on Google Ads?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'We recommend a minimum ad spend of ₹30,000 per month (paid directly to Google), plus our management fee. Below that level, there usually isn\'t enough data for Google\'s bidding algorithm to optimize, and you end up learning very slowly. If your budget is smaller, we\'ll tell you honestly whether Google Ads makes sense for you right now.'
            }
          },
          {
            '@type': 'Question',
            'name': 'How much is your management fee?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Google Ads management starts at ₹15,000/month or 15% of ad spend (whichever is higher). That includes campaign build, copy, ongoing negative keyword pruning, bid management, and monthly reporting.'
            }
          },
          {
            '@type': 'Question',
            'name': 'How quickly do Google Ads work?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Traffic starts the day campaigns are approved — usually within 24–48 hours. Leads usually begin in the first week. The first month is about finding which search terms actually produce paying customers, not just clicks, so performance typically improves from month two.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Do I pay Google directly or through you?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Directly to Google. You add your own card to your Google Ads account, and Google bills you directly. We never touch your ad spend budget. You can see every rupee spent in your own dashboard.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Why did my previous Google Ads campaigns fail?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Usually one of three reasons: broad match keywords bringing in irrelevant searches, sending traffic to a homepage instead of a specific landing page, or no conversion tracking (so Google was optimizing for clicks instead of calls or form fills). These are the first three things we audit.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Can you guarantee leads from Google Ads?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'We can guarantee relevant traffic to a page designed to convert. We cannot guarantee what happens after someone calls your business — that part is your sales process. What we can do is track calls, form fills, and WhatsApp clicks so you know exactly which ads are generating enquiries.'
            }
          }
        ]
      }
    ]
  };

  const otherServices = [
    { name: 'SEO Services', path: '/seo-services', desc: 'Build compounding long-term organic authority to reduce paid advertising dependency.' },
    { name: 'Website Design & Development', path: '/website-design-and-development', desc: 'Build high-converting dedicated landing pages that maximize ad Quality Scores.' },
    { name: 'Digital Marketing Services', path: '/digital-marketing-services', desc: 'Integrate Google Ads with multi-channel search, web and social engines.' },
    { name: 'Social Media Marketing', path: '/social-media-marketing', desc: 'Retarget search visitors with compelling social video and carousel proof.' },
    { name: 'Branding & Logo Design', path: '/branding-and-logo-design', desc: 'Establish professional visual assets to command higher average order values.' }
  ];

  const cityLinks = [
    { name: 'Hyderabad (Spoke Page)', path: '/google-ads-agency-in-hyderabad' },
    { name: 'Bangalore', path: '/contact' },
    { name: 'Mumbai', path: '/contact' },
    { name: 'Delhi NCR', path: '/contact' },
    { name: 'Chennai', path: '/contact' },
    { name: 'Pune', path: '/contact' },
    { name: 'Kolkata', path: '/contact' },
    { name: 'Ahmedabad', path: '/contact' },
    { name: 'Kochi', path: '/contact' },
    { name: 'Visakhapatnam', path: '/contact' }
  ];

  return (
    <main className="min-h-screen bg-bg text-white-soft pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto selection:bg-accent selection:text-white">
      <SEO
        title="Google Ads Management Services | Digistellar"
        description="Google Ads management that stops wasted spend and delivers qualified leads. Search, Display, Remarketing and Performance Max campaigns for businesses across India and worldwide."
        canonical="https://digistellar.in/google-ads-management"
        schema={schema}
      />

      {/* Header & Meta Info */}
      <header className="mb-12 border-b border-border-soft pb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/25 text-accent text-xs font-semibold tracking-wide uppercase">
            <Target size={13} /> High-Intent PPC Advertising
          </div>
          <div className="flex items-center gap-2 text-xs text-muted">
            <Clock size={14} />
            <span>Last updated: September 2026</span>
          </div>
        </div>

        <h1 className="font-display text-[length:min(1.875rem,8.2vw)] sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] mb-6 text-white-soft">
          Google Ads Management Services
        </h1>

        {/* 40-60 Word Direct Answer Block */}
        <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft/80 shadow-inner max-w-4xl">
          <p className="text-base sm:text-lg text-white-soft/95 leading-relaxed font-normal">
            Google Ads management encompasses precision keyword targeting, rigorous negative match structuring, dedicated landing page conversion rate optimization, and automated bidding management. Digistellar eliminates wasted ad spend and connects your business with active commercial buyers searching on Google, delivering measurable returns for clients across India and worldwide.
          </p>
        </div>
      </header>

      {/* SECTION 1: Why most Google Ads campaigns waste money */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Why Most Google Ads Campaigns Waste Money
        </h2>
        <div className="space-y-4 text-muted text-base sm:text-[1.05rem] leading-relaxed max-w-4xl">
          <p>
            Google Ads is the single fastest mechanism to get in front of customers who are ready to buy today. However, Google’s automated default settings are designed to maximize Google's ad revenue, not your corporate profitability. When business owners click "Smart Campaign" or accept automated optimization recommendations without deep structural understanding, up to 60% of their ad spend is squandered on irrelevant search terms.
          </p>
          <p>
            Wasted budget typically stems from unchecked broad match keywords that trigger ads for informational or completely unrelated queries (such as people searching for "free courses", "jobs", or "definition of"). Compounding this issue, many businesses send expensive paid traffic directly to their generic homepage, forcing visitors to hunt through navigation menus rather than guiding them toward a streamlined contact form.
          </p>
          <p>
            At Digistellar, we treat your marketing budget with the same fiduciary discipline as our own. We dismantle inefficient legacy campaign structures, introduce aggressive negative keyword firewalls, engineer bespoke landing pages, and tune automated bid strategies around actual cost-per-acquisition metrics.
          </p>
        </div>
      </section>

      {/* SECTION 2: What our management includes */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          What Our Google Ads Management Includes
        </h2>
        <p className="text-muted text-base leading-relaxed mb-8 max-w-4xl">
          We handle every layer of your pay-per-click acquisition engine with meticulous weekly oversight:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
            <Search size={22} className="text-accent mb-4" />
            <h3 className="font-display text-xl font-bold mb-2 text-white-soft">Search Intent Architecture</h3>
            <p className="text-sm text-muted leading-relaxed">
              Granular ad group segmentation using exact and phrase match types targeting strictly commercial, high-intent buyer searches.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
            <ShieldAlert size={22} className="text-accent mb-4" />
            <h3 className="font-display text-xl font-bold mb-2 text-white-soft">Negative Keyword Library</h3>
            <p className="text-sm text-muted leading-relaxed">
              Exhaustive universal and campaign-level negative keyword lists preventing wasted clicks on job seekers, student research, and bargain hunters.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
            <Zap size={22} className="text-accent mb-4" />
            <h3 className="font-display text-xl font-bold mb-2 text-white-soft">Landing Page Optimization</h3>
            <p className="text-sm text-muted leading-relaxed">
              Dedicated, friction-free landing page consultation and A/B split testing to increase visitor-to-lead conversion rates and lower CPA.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
            <Eye size={22} className="text-accent mb-4" />
            <h3 className="font-display text-xl font-bold mb-2 text-white-soft">Remarketing & Display</h3>
            <p className="text-sm text-muted leading-relaxed">
              Dynamic retargeting banners reminding past website visitors of your solutions as they browse trusted media publications and YouTube.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
            <Layers size={22} className="text-accent mb-4" />
            <h3 className="font-display text-xl font-bold mb-2 text-white-soft">Performance Max (PMax)</h3>
            <p className="text-sm text-muted leading-relaxed">
              Precision asset groups, customer audience signals, and brand exclusion parameters to scale conversions across YouTube, Discover, and Maps.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
            <BarChart3 size={22} className="text-accent mb-4" />
            <h3 className="font-display text-xl font-bold mb-2 text-white-soft">Server-Side Tracking</h3>
            <p className="text-sm text-muted leading-relaxed">
              Google Tag Manager, GA4 event validation, offline conversion imports, and enhanced conversion tracking for 100% data integrity.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: Search campaigns */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Search Campaigns: Capturing High-Intent Demand
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            Google Search Ads represent the purest form of pull marketing in existence. Unlike social media ads that interrupt users while scrolling, Google Search Ads appear at the exact moment a person is actively seeking a solution.
          </p>
          <p>
            We structure campaigns into Single-Theme Ad Groups (STAGs). We craft responsive search ads featuring 15 compelling headlines, dynamic keyword insertion where relevant, persuasive callout extensions, structured snippets, and site links that maximize visual real estate on the search results page.
          </p>
        </div>
      </section>

      {/* SECTION 4: Negative keywords */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Negative Keywords: The Ultimate Budget Protection
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            What you refuse to bid on is just as vital as what you choose to target. Without proactive negative keyword management, Google's algorithm will match your ad for search terms like "how to do [service] yourself", "[service] salary", or "[service] course free".
          </p>
          <p>
            Before your campaign launches, we deploy a pre-built negative list comprising hundreds of non-commercial terms. We conduct weekly search term query audits to identify and exclude newly emerging irrelevant variations, ensuring that every rupee goes exclusively toward bona fide commercial prospects.
          </p>
        </div>
      </section>

      {/* SECTION 5: Landing page optimization */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Landing Page Optimization and Quality Score Engineering
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            Google assigns every keyword a Quality Score from 1 to 10 based on expected click-through rate, ad relevance, and landing page experience. Achieving a high Quality Score (8–10) provides an immediate discount on your cost per click, allowing you to outrank competitors while paying less.
          </p>
          <p>
            We optimize your landing pages to ensure message match continuity. When a user clicks an ad promising "Commercial HVAC Maintenance", the landing page headline immediately mirrors that exact query, displays social proof, loads in under two seconds, and features an instant click-to-call or enquiry form.
          </p>
        </div>
      </section>

      {/* SECTION 6: Remarketing campaigns */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Remarketing Campaigns: Re-Engaging High-Value Visitors
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            Over 95% of first-time website visitors do not convert immediately. High-ticket B2B services, real estate purchases, and medical procedures involve deliberation periods that span days or weeks.
          </p>
          <p>
            We establish remarketing funnels using Google Display Network and YouTube. When an interested prospect leaves your website without submitting a form, tasteful visual banners keep your brand top-of-mind across their digital journey, dramatically increasing eventual conversion rates.
          </p>
        </div>
      </section>

      {/* MID-PAGE CTA */}
      <section className="my-16 p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-bg-secondary to-bg-tertiary border border-border-soft relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <h3 className="font-display text-2xl sm:text-3xl font-bold mb-4 text-white-soft">
            Get a Free Google Ads Account Audit
          </h3>
          <p className="text-muted text-base sm:text-lg mb-8 leading-relaxed">
            Running ads currently? Let our Google Certified specialists inspect your account. We will pinpoint wasted search terms, Quality Score bottlenecks, and immediate revenue opportunities.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://wa.me/917684865330"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-accent text-white font-semibold text-sm hover:bg-accent-hover transition-all shadow-lg shadow-accent/20"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <MessageCircle size={18} /> Request Free Audit on WhatsApp
            </a>
            <a
              href="tel:+919951112341"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-bg border border-border-soft hover:border-accent text-white-soft font-semibold text-sm transition-all"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <Phone size={18} /> Call +91 99511 12341
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 7: Performance Max campaigns */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Performance Max (PMax) Campaigns Done Right
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            Performance Max is Google’s automated multi-channel campaign type that displays ads across Search, YouTube, Display, Discover, Gmail, and Google Maps simultaneously. While powerful, an unmonitored PMax campaign will cannibalize your brand keywords and generate spam lead form submissions.
          </p>
          <p>
            We implement strict brand exclusion lists, feed high-value first-party customer audience signals, and audit placement reports to prevent ad delivery on junk mobile apps or click-farm websites.
          </p>
        </div>
      </section>

      {/* SECTION 8: Campaign structure */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Granular Campaign Structuring for Maximum Control
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            We never lump all services into one giant campaign. Our account architecture separates campaigns by commercial intent, geographic market, and margin profile:
          </p>
          <ul className="space-y-2 pt-2">
            <li className="flex items-center gap-2 text-sm text-white-soft/90"><CheckCircle2 size={16} className="text-accent" /> <strong>High-Intent Commercial Search:</strong> Exact/phrase keywords representing urgent customer needs.</li>
            <li className="flex items-center gap-2 text-sm text-white-soft/90"><CheckCircle2 size={16} className="text-accent" /> <strong>Brand Protection:</strong> Safeguarding your company name against competitors bidding on your brand.</li>
            <li className="flex items-center gap-2 text-sm text-white-soft/90"><CheckCircle2 size={16} className="text-accent" /> <strong>Competitor Conquesting:</strong> Carefully targeted campaigns presenting your advantages when buyers search alternatives.</li>
            <li className="flex items-center gap-2 text-sm text-white-soft/90"><CheckCircle2 size={16} className="text-accent" /> <strong>Remarketing:</strong> Re-engaging past visitors who left the site without converting.</li>
          </ul>
        </div>
      </section>

      {/* SECTION 9: Search vs Display vs Performance Max Comparison Table */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Campaign Types: Search vs Display vs Performance Max
        </h2>
        <p className="text-muted text-base leading-relaxed mb-8 max-w-4xl">
          Compare the primary campaign mechanisms to determine how your marketing budget should be allocated:
        </p>

        <div className="overflow-x-auto rounded-2xl border border-border-soft bg-bg-secondary">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-border-soft bg-bg-tertiary/70 text-xs font-bold uppercase tracking-wider text-muted">
                <th className="p-4 sm:p-5">Campaign Format</th>
                <th className="p-4 sm:p-5 text-accent">Search Ads</th>
                <th className="p-4 sm:p-5">Display Network</th>
                <th className="p-4 sm:p-5">Performance Max</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-soft/60 text-sm text-muted">
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-white-soft">Primary Buyer Intent</td>
                <td className="p-4 sm:p-5 text-white-soft">Very High (Actively searching to purchase)</td>
                <td className="p-4 sm:p-5">Low to Medium (Browsing articles/apps)</td>
                <td className="p-4 sm:p-5">Mixed (Omnichannel automated discovery)</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-white-soft">Average Cost Per Click</td>
                <td className="p-4 sm:p-5">Moderate to High (Competitive bidding)</td>
                <td className="p-4 sm:p-5">Very Low (Volume based)</td>
                <td className="p-4 sm:p-5">Dynamic (Algorithmically optimized)</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-white-soft">Primary Use Case</td>
                <td className="p-4 sm:p-5 text-white-soft">Direct lead generation & urgent services</td>
                <td className="p-4 sm:p-5">Brand awareness & remarketing touchpoints</td>
                <td className="p-4 sm:p-5">E-commerce catalog sales & multi-channel reach</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-white-soft">Placement Channels</td>
                <td className="p-4 sm:p-5 text-white-soft">Google Search Engine Results Pages only</td>
                <td className="p-4 sm:p-5">3+ million partner websites & apps</td>
                <td className="p-4 sm:p-5">Search, YouTube, Gmail, Maps, Discover</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* SECTION 10: Our optimization cadence */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Our Weekly and Monthly Optimization Cadence
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            Campaign performance decays if left unattended. We execute a disciplined management routine:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-5 rounded-xl bg-bg-secondary border border-border-soft">
              <p className="font-bold text-white-soft text-base mb-2">Weekly Actions</p>
              <ul className="text-xs text-muted space-y-1.5">
                <li>• Search term query audit & negative keyword additions</li>
                <li>• Bid strategy adjustment & device bid modifier tuning</li>
                <li>• Ad copy split testing & headline rotation</li>
                <li>• Anomaly detection to stop sudden click surges</li>
              </ul>
            </div>
            <div className="p-5 rounded-xl bg-bg-secondary border border-border-soft">
              <p className="font-bold text-white-soft text-base mb-2">Monthly Actions</p>
              <ul className="text-xs text-muted space-y-1.5">
                <li>• Comprehensive search impression share evaluation</li>
                <li>• Competitor auction insights breakdown</li>
                <li>• Landing page conversion rate optimization review</li>
                <li>• ROI attribution & strategic growth planning call</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: Tracking and attribution */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Conversion Tracking and Closed-Loop Attribution
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            Without accurate conversion tracking, running Google Ads is gambling. We implement rigorous tracking mechanisms using Google Tag Manager and GA4:
          </p>
          <ul className="space-y-2 pt-2">
            <li className="flex items-center gap-2 text-sm text-white-soft/90"><CheckCircle2 size={16} className="text-accent" /> Tracking phone calls generated from ad call assets and website call triggers.</li>
            <li className="flex items-center gap-2 text-sm text-white-soft/90"><CheckCircle2 size={16} className="text-accent" /> WhatsApp chat click event triggers passing unique UTM campaign parameters.</li>
            <li className="flex items-center gap-2 text-sm text-white-soft/90"><CheckCircle2 size={16} className="text-accent" /> Contact form submissions and appointment bookings registered as primary conversions.</li>
            <li className="flex items-center gap-2 text-sm text-white-soft/90"><CheckCircle2 size={16} className="text-accent" /> Enhanced conversions passing hashed user data to restore visibility post-cookie restrictions.</li>
          </ul>
        </div>
      </section>

      {/* SECTION 12: Where we work */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Where We Work: Serving Clients Across India and Worldwide
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            Digistellar is based in Hyderabad, Telangana, but our Google Ads specialists manage ad spend for businesses competing across India's largest metropolitan markets:
          </p>
          <div className="flex flex-wrap gap-2.5 pt-2">
            {cityLinks.map((city, idx) => (
              <Link
                key={idx}
                to={city.path}
                className="px-3.5 py-1.5 rounded-lg bg-bg-secondary border border-border-soft hover:border-accent hover:text-accent transition-all text-xs font-medium text-white-soft/80 inline-flex items-center gap-1.5"
              >
                <MapPin size={12} className="text-accent" />
                {city.name}
              </Link>
            ))}
          </div>
          <p className="pt-2 text-sm">
            We also manage PPC campaigns targeting buyers in the United States, UK, UAE, Canada, and Australia, handling international bidding currencies and timezone-specific dayparting.
          </p>
        </div>
      </section>

      {/* SECTION 13: Management fees */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Transparent Google Ads Management Fees
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
            <h3 className="font-display text-lg font-bold text-white-soft mb-1">Starter PPC Campaign</h3>
            <p className="text-2xl font-extrabold text-accent mb-3">₹15,000 – ₹25,000<span className="text-xs text-muted font-normal"> /mo</span></p>
            <p className="text-xs text-muted leading-relaxed mb-4">
              For local service providers with monthly ad spend up to ₹1,00,000. Covers targeted Google Search campaigns and conversion setup.
            </p>
            <ul className="text-xs text-muted space-y-2">
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Google Search Campaigns</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Pre-built Negative Keyword List</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Call & Form Conversion Tracking</li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-bg-secondary border border-accent/40 relative">
            <div className="absolute -top-3 right-4 px-2.5 py-0.5 rounded-full bg-accent text-[0.65rem] font-bold uppercase tracking-wider text-white">
              Most Popular
            </div>
            <h3 className="font-display text-lg font-bold text-white-soft mb-1">Growth & Remarketing</h3>
            <p className="text-2xl font-extrabold text-accent mb-3">₹35,000 – ₹50,000<span className="text-xs text-muted font-normal"> /mo</span></p>
            <p className="text-xs text-muted leading-relaxed mb-4">
              For expanding businesses with monthly ad spend between ₹1,00,000 and ₹3,00,000. Includes remarketing and landing page CRO.
            </p>
            <ul className="text-xs text-muted space-y-2">
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Multi-Campaign Search & PMax</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Dynamic Display Remarketing</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Landing Page A/B Testing</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Bi-weekly Performance Reviews</li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
            <h3 className="font-display text-lg font-bold text-white-soft mb-1">Enterprise Scale</h3>
            <p className="text-2xl font-extrabold text-accent mb-3">12% – 15%<span className="text-xs text-muted font-normal"> of spend</span></p>
            <p className="text-xs text-muted leading-relaxed mb-4">
              For high-volume accounts spending ₹3,00,000+ monthly. Dedicated senior media buyer, custom reporting, and offline conversion sync.
            </p>
            <ul className="text-xs text-muted space-y-2">
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Full Omnichannel Campaign Suite</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> CRM Offline Conversion Sync</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Dedicated PPC Lead Strategist</li>
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 14: Free account audit */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Claim Your Free, In-Depth Google Ads Audit
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl bg-bg-secondary/70 p-6 sm:p-8 rounded-2xl border border-border-soft">
          <p>
            Are your current campaigns delivering high click costs with few closed sales? We offer a confidential, manual audit of your active Google Ads account.
          </p>
          <p>
            We review your search term reports, negative keyword gaps, Quality Scores, bid strategy settings, and landing page bounce rates. We identify exact wasted budget line items and outline actionable steps to reduce your cost per lead.
          </p>
          <div className="pt-2">
            <button
              onClick={() => openContactModal?.('Free Google Ads Audit')}
              className="px-6 py-3 rounded-xl bg-accent text-white font-semibold text-sm hover:bg-accent-hover transition-all inline-flex items-center gap-2"
            >
              Request Confidential PPC Audit <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 15: Frequently Asked Questions */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Frequently Asked Questions About Google Ads Management
        </h2>
        <div className="space-y-4 max-w-4xl">
          {[
            {
              q: 'How much should I spend on Google Ads?',
              a: 'We recommend a minimum ad spend of ₹30,000 per month (paid directly to Google), plus our management fee. Below that level, there usually isn\'t enough data for Google\'s bidding algorithm to optimize, and you end up learning very slowly. If your budget is smaller, we\'ll tell you honestly whether Google Ads makes sense for you right now.',
              link: { text: 'Our management fees are published on our pricing page.', to: '/pricing' }
            },
            {
              q: 'How much is your management fee?',
              a: 'Google Ads management starts at ₹15,000/month or 15% of ad spend (whichever is higher). That includes campaign build, copy, ongoing negative keyword pruning, bid management, and monthly reporting.',
              link: { text: 'Full pricing details here.', to: '/pricing' }
            },
            {
              q: 'How quickly do Google Ads work?',
              a: 'Traffic starts the day campaigns are approved — usually within 24–48 hours. Leads usually begin in the first week. The first month is about finding which search terms actually produce paying customers, not just clicks, so performance typically improves from month two.'
            },
            {
              q: 'Do I pay Google directly or through you?',
              a: 'Directly to Google. You add your own card to your Google Ads account, and Google bills you directly. We never touch your ad spend budget. You can see every rupee spent in your own dashboard.'
            },
            {
              q: 'Why did my previous Google Ads campaigns fail?',
              a: 'Usually one of three reasons: broad match keywords bringing in irrelevant searches, sending traffic to a homepage instead of a specific landing page, or no conversion tracking (so Google was optimizing for clicks instead of calls or form fills). These are the first three things we audit.'
            },
            {
              q: 'Can you guarantee leads from Google Ads?',
              a: 'We can guarantee relevant traffic to a page designed to convert. We cannot guarantee what happens after someone calls your business — that part is your sales process. What we can do is track calls, form fills, and WhatsApp clicks so you know exactly which ads are generating enquiries.'
            }
          ].map((faq, i) => (
            <div
              key={i}
              className="rounded-2xl bg-bg-secondary border border-border-soft overflow-hidden transition-colors"
            >
              <button
                type="button"
                onClick={() => toggleFaq(i)}
                className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 font-semibold text-white-soft hover:text-accent transition-colors"
              >
                <span className="text-base sm:text-lg">{faq.q}</span>
                {openFaq === i ? <ChevronUp size={18} className="text-accent shrink-0" /> : <ChevronDown size={18} className="text-muted shrink-0" />}
              </button>
              {openFaq === i && (
                <div className="px-5 sm:px-6 pb-6 text-sm sm:text-base text-muted leading-relaxed border-t border-border-soft/60 pt-4">
                  <p>{faq.a}</p>
                  {faq.link && (
                    <div className="mt-3">
                      <Link to={faq.link.to} className="text-accent hover:underline font-semibold inline-flex items-center gap-1 text-sm">
                        <span>{faq.link.text}</span>
                        <ArrowRight size={13} />
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Google Ads Case Studies Linkage */}
        <div className="mt-8 p-6 rounded-2xl bg-bg-secondary border border-border-soft max-w-4xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-wider text-accent font-bold mb-1">Conversion Proof</div>
            <div className="text-sm font-semibold text-white-soft">
              See how conversion landing pages convert for <Link to="/portfolio/reymedic" className="text-accent hover:underline">Reymedic</Link> and high-throughput systems like <Link to="/portfolio/cravio-food-delivery-platform" className="text-accent hover:underline">Quick Bite</Link>.
            </div>
          </div>
          <Link
            to="/portfolio"
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-bg border border-border-soft text-white-soft hover:border-accent transition-all shrink-0"
          >
            Explore Case Studies →
          </Link>
        </div>
      </section>

      {/* Cross-Service Hub Navigation */}
      <section className="mb-16 pt-8 border-t border-border-soft">
        <h3 className="font-display text-xl font-bold mb-6 text-white-soft">
          Explore Other Core Disciplines
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {otherServices.map((srv, idx) => (
            <Link
              key={idx}
              to={srv.path}
              className="p-5 rounded-xl bg-bg-secondary/70 border border-border-soft hover:border-accent hover:bg-bg-secondary transition-all group"
            >
              <h4 className="font-display font-bold text-white-soft group-hover:text-accent flex items-center justify-between text-base mb-1.5 transition-colors">
                <span>{srv.name}</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </h4>
              <p className="text-xs text-muted leading-relaxed">{srv.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* FINAL END-OF-PAGE CTA */}
      <footer className="p-8 sm:p-12 rounded-3xl bg-bg-secondary border border-border-soft text-center max-w-4xl mx-auto">
        <h2 className="font-display text-[length:min(1.5rem,7vw)] sm:text-4xl font-extrabold mb-4 text-white-soft">
          Start Capturing High-Intent Buyers on Google
        </h2>
        <p className="text-muted text-base sm:text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
          Eliminate wasted ad spend and scale your customer acquisition with transparent, data-driven PPC management.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="https://wa.me/917684865330"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-accent text-white font-bold text-sm hover:bg-accent-hover transition-all shadow-xl shadow-accent/25"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <MessageCircle size={18} /> Chat with a Google Ads Specialist (+91 76848 65330)
          </a>
          <a
            href="tel:+919951112341"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-bg border border-border-soft hover:border-accent text-white font-semibold text-sm transition-all"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <Phone size={18} /> Call +91 99511 12341
          </a>
        </div>
        <p className="text-xs text-muted mt-6">
          Office in Hyderabad, Telangana • Managing High-ROI Google Ads Accounts Across India & Worldwide
        </p>
      </footer>
    </main>
  );
}
