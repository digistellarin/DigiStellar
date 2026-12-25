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
  BarChart3, 
  Clock, 
  MapPin, 
  Globe2, 
  ShieldAlert, 
  FileText, 
  Link as LinkIcon, 
  Sliders, 
  Cpu, 
  TrendingUp, 
  HelpCircle 
} from 'lucide-react';

interface PageProps {
  handleMouseEnter?: () => void;
  handleMouseLeave?: () => void;
  openContactModal?: (service?: string) => void;
}

export default function SeoHubPage({ handleMouseEnter, handleMouseLeave, openContactModal }: PageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': 'https://digistellar.in/seo-services#service',
        'name': 'SEO Services',
        'url': 'https://digistellar.in/seo-services',
        'description': 'SEO services that bring qualified traffic and enquiries. Technical SEO, on-page optimisation, local SEO and content strategy for businesses across India and worldwide. Get a free SEO audit.',
        'provider': {
          '@id': 'https://digistellar.in/#organization'
        },
        'serviceType': 'Search Engine Optimization',
        'areaServed': [
          { '@type': 'Country', 'name': 'India' },
          { '@type': 'Place', 'name': 'Worldwide (remote)' }
        ]
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://digistellar.in/seo-services#breadcrumb',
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
            'name': 'SEO Services',
            'item': 'https://digistellar.in/seo-services'
          }
        ]
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://digistellar.in/seo-services#faq',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'How much do SEO services cost?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Monthly SEO retainers typically run ₹20,000–₹60,000 depending on how competitive your market is and how much work the site needs up front. A local business in a smaller city sits at the lower end; a competitive metro market with established competitors sits higher. We quote after looking at your site and your competitors, not before.'
            }
          },
          {
            '@type': 'Question',
            'name': 'How long does SEO take to work?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Expect three to six months before you see meaningful movement, and longer for competitive terms. The first month is usually technical fixes and content planning, which produce no visible change. Anyone promising first-page rankings in 30 days is either targeting keywords nobody searches for, or not being straight with you.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Can you guarantee first page rankings?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'No, and be careful of anyone who does. Google\'s ranking systems are not something an agency controls. What we do guarantee is the work: technical fixes, content, and monthly reporting showing exactly what changed and what it produced.'
            }
          },
          {
            '@type': 'Question',
            'name': 'What is local SEO and do I need it?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Local SEO is what makes you appear in Google Maps and in "near me" searches. It runs on your Google Business Profile, your reviews, and location signals — not on your website content. If customers come to you physically, or you serve a specific city, you need it. It is often the fastest-returning SEO work for a local business.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Do you provide SEO reports?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Yes, monthly. Rankings, traffic, and — most importantly — enquiries. Traffic that does not turn into enquiries is not a result, and we report it that way.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Do you work with clients outside India?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Yes. All work is delivered remotely and we work with clients across India and internationally.'
            }
          }
        ]
      }
    ]
  };

  const otherServices = [
    { name: 'Digital Marketing Services', path: '/digital-marketing-services', desc: 'Integrated full-funnel marketing uniting SEO, PPC, websites and social media.' },
    { name: 'Website Design & Development', path: '/website-design-and-development', desc: 'Sub-second loading, mobile-first websites engineered to turn organic traffic into buyers.' },
    { name: 'Google Ads Management', path: '/google-ads-management', desc: 'Instant high-intent search visibility while your organic SEO authority matures.' },
    { name: 'Social Media Marketing', path: '/social-media-marketing', desc: 'Community engagement and video storytelling that reinforces brand search signals.' },
    { name: 'Branding & Logo Design', path: '/branding-and-logo-design', desc: 'Credibility-building brand identities that increase organic click-through rates.' }
  ];

  const cityLinks = [
    { name: 'Hyderabad (Spoke Page)', path: '/seo-services-in-hyderabad' },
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
        title="SEO Services | Technical, On-Page & Local SEO | Digistellar"
        description="SEO services that bring qualified traffic and enquiries. Technical SEO, on-page optimisation, local SEO and content strategy for businesses across India and worldwide. Get a free SEO audit."
        canonical="https://digistellar.in/seo-services"
        schema={schema}
      />

      {/* Header & Meta Info */}
      <header className="mb-12 border-b border-border-soft pb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/25 text-accent text-xs font-semibold tracking-wide uppercase">
            <Search size={13} /> Organic Search Authority
          </div>
          <div className="flex items-center gap-2 text-xs text-muted">
            <Clock size={14} />
            <span>Last updated: September 2026</span>
          </div>
        </div>

        <h1 className="font-display text-[length:min(1.875rem,8.2vw)] sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] mb-6 text-white-soft">
          SEO Services
        </h1>

        {/* 40-60 Word Direct Answer Block */}
        <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft/80 shadow-inner max-w-4xl">
          <p className="text-base sm:text-lg text-white-soft/95 leading-relaxed font-normal">
            SEO services encompass technical website auditing, on-page optimization, local Google Business Profile management, strategic content architecture, and authoritative link building. Digistellar builds sustainable, zero-marginal-cost organic search visibility that captures active buyers without paying for every click, serving businesses across India and internationally.
          </p>
        </div>
      </header>

      {/* SECTION 1: Why your business is not showing up on Google */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Why Your Business Is Not Showing Up on Google
        </h2>
        <div className="space-y-4 text-muted text-base sm:text-[1.05rem] leading-relaxed max-w-4xl">
          <p>
            When potential clients search for the exact services you provide, they are finding your competitors instead of you. This is rarely an accident of luck or company age. In almost every case, a business fails to rank on Google due to one of three structural vulnerabilities: technical crawl barriers, topical keyword misalignment, or a deficit in external domain authority.
          </p>
          <p>
            Many websites look visually modern to human visitors but appear completely unintelligible to Google’s indexing bots. Slow server response times, bloated JavaScript frameworks, missing canonical tags, orphan URLs, and broken internal linking confuse search engine crawlers. Alternatively, the website features superficial copy that fails to address the specific commercial queries and sub-questions buyers actually type into the search bar.
          </p>
          <p>
            Without methodical technical correction, structured on-page content architecture, and reputable backlink signals, search algorithms will systematically favor older, better-optimized competitors who have satisfied Google’s quality criteria.
          </p>
        </div>
      </section>

      {/* SECTION 2: What our SEO service includes */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          What Our SEO Service Includes
        </h2>
        <p className="text-muted text-base leading-relaxed mb-8 max-w-4xl">
          We do not sell generic "SEO packages" that submit your website to spammy link farms. We execute a disciplined, multi-layered engineering framework built to withstand every algorithmic update:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
            <Cpu size={22} className="text-accent mb-4" />
            <h3 className="font-display text-xl font-bold mb-2 text-white-soft">Technical SEO</h3>
            <p className="text-sm text-muted leading-relaxed">
              Crawl budget audits, indexing verification, schema markup, Core Web Vitals acceleration, and site architecture restructuring.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
            <FileText size={22} className="text-accent mb-4" />
            <h3 className="font-display text-xl font-bold mb-2 text-white-soft">On-Page Optimization</h3>
            <p className="text-sm text-muted leading-relaxed">
              Targeted title tags, semantic H1-H3 structuring, commercial search intent clustering, image optimization, and internal anchor text mapping.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
            <MapPin size={22} className="text-accent mb-4" />
            <h3 className="font-display text-xl font-bold mb-2 text-white-soft">Local SEO & Google Maps</h3>
            <p className="text-sm text-muted leading-relaxed">
              Google Business Profile claiming, NAP citation audits, local review generation protocols, and regional map pack ranking.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
            <Sliders size={22} className="text-accent mb-4" />
            <h3 className="font-display text-xl font-bold mb-2 text-white-soft">Content Strategy</h3>
            <p className="text-sm text-muted leading-relaxed">
              Deep, authoritative service landing pages, commercial comparison articles, and comprehensive buyer answer guides that establish topical authority.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
            <LinkIcon size={22} className="text-accent mb-4" />
            <h3 className="font-display text-xl font-bold mb-2 text-white-soft">Authority Link Building</h3>
            <p className="text-sm text-muted leading-relaxed">
              100% white-hat editorial outreach, industry publication contributions, digital PR, and contextually relevant backlink acquisitions.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
            <BarChart3 size={22} className="text-accent mb-4" />
            <h3 className="font-display text-xl font-bold mb-2 text-white-soft">Analytics & Attribution</h3>
            <p className="text-sm text-muted leading-relaxed">
              Google Search Console monitoring, GA4 event tracking, conversion attribution, and monthly keyword ranking intelligence.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: Technical SEO Deep Dive */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Technical SEO: Building a Foundation Search Engines Can Crawl
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            No amount of high-quality writing can rank a website that search engine bots cannot index. Our technical optimization inspects every layer of your server and code infrastructure:
          </p>
          <ul className="space-y-3 pt-2">
            {[
              'Resolving redirect loops, 404 broken links, and duplicate content canonicalization',
              'Core Web Vitals acceleration: Largest Contentful Paint (LCP < 2.5s), Cumulative Layout Shift (CLS < 0.1)',
              'XML sitemap validation and clean robots.txt directives for optimal crawl allocation',
              'Structured JSON-LD schema integration (Organization, Service, FAQPage, BreadcrumbList, LocalBusiness)',
              'Mobile rendering verification across varying viewports and browser engines'
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-white-soft/90">
                <CheckCircle2 size={16} className="text-accent shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SECTION 4: On-Page SEO */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          On-Page SEO and Search Intent Mapping
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            Old-fashioned keyword stuffing has been obsolete for a decade. Modern Google algorithms utilize Natural Language Processing (NLP) to evaluate topical depth, entity relationships, and user satisfaction.
          </p>
          <p>
            We optimize your pages by mapping them directly to transactional and commercial search intents. We rewrite title tags and meta descriptions to maximize click-through rates from search engine result pages (SERPs), organize content logically under H1, H2, and H3 headers, embed self-contained direct answer blocks, and build an intentional internal linking graph that directs link equity toward your most valuable commercial pages.
          </p>
        </div>
      </section>

      {/* SECTION 5: Local SEO and Google Business Profile */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Local SEO and Google Business Profile (Google Map 3-Pack)
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            For regional businesses, capturing the coveted "Google 3-Pack" map box above standard organic links produces immediate inbound calls. Local SEO hinges on three specific signals: relevance, distance, and prominence.
          </p>
          <p>
            We audit and harmonize your Name, Address, and Phone number (NAP) across all authoritative business directories. We optimize your Google Business Profile with exact secondary categories, geo-tagged photography, localized service descriptions, and regular promotional updates, accompanied by an actionable framework for gathering legitimate 5-star customer reviews.
          </p>
        </div>
      </section>

      {/* SECTION 6: Content Strategy */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Content Strategy: Establishing Topical Authority
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            Google does not rank individual isolated pages in a vacuum; it evaluates whether a website represents an authoritative domain in its specific subject matter.
          </p>
          <p>
            We develop comprehensive content cluster models. A core hub page is supported by tightly related sub-topic articles, FAQs, and comparison guides that answer every tangential question your prospects hold. This topical coverage signals to Google that your website possesses genuine subject-matter expertise, allowing all pages in the cluster to rank higher collectively.
          </p>
        </div>
      </section>

      {/* SECTION 7: Link Building */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Ethical Link Building and Digital PR
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            Backlinks remain one of Google's primary trust signals, functioning as digital votes of confidence. However, algorithmic penalties from Google's SpamBrain will devastate domains using automated private blog networks (PBNs), directory blast packages, or low-quality paid forum links.
          </p>
          <p>
            Digistellar practices exclusively ethical, white-hat link acquisition. We secure editorial mentions on genuine industry portals, publish data-driven research that journalists cite, pitch thought leadership commentary to relevant business publications, and reclaim unlinked brand mentions.
          </p>
        </div>
      </section>

      {/* MID-PAGE CTA */}
      <section className="my-16 p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-bg-secondary to-bg-tertiary border border-border-soft relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <h3 className="font-display text-2xl sm:text-3xl font-bold mb-4 text-white-soft">
            Get Your Complimentary SEO & Technical Site Audit
          </h3>
          <p className="text-muted text-base sm:text-lg mb-8 leading-relaxed">
            Wondering why your website is stuck on page 3? Request a manual, human-reviewed SEO audit. We examine your crawl errors, Core Web Vitals, keyword gaps, and competitor authority.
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

      {/* SECTION 8: SEO vs Google Ads Comparison Table */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          SEO vs Google Ads: Strategic Comparison Table
        </h2>
        <p className="text-muted text-base leading-relaxed mb-8 max-w-4xl">
          Both search channels deliver high-intent prospects, but they function on completely different economic principles:
        </p>

        <div className="overflow-x-auto rounded-2xl border border-border-soft bg-bg-secondary">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-border-soft bg-bg-tertiary/70 text-xs font-bold uppercase tracking-wider text-muted">
                <th className="p-4 sm:p-5">Feature</th>
                <th className="p-4 sm:p-5 text-accent">Organic SEO</th>
                <th className="p-4 sm:p-5">Google Ads (PPC)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-soft/60 text-sm text-muted">
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-white-soft">Time to Results</td>
                <td className="p-4 sm:p-5 text-white-soft">3 to 6 months of compounding momentum</td>
                <td className="p-4 sm:p-5">Immediate (within 24 to 72 hours of campaign launch)</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-white-soft">Click Cost</td>
                <td className="p-4 sm:p-5 text-white-soft">₹0 per click (Zero marginal traffic cost)</td>
                <td className="p-4 sm:p-5">Paid per click (₹20 to ₹500+ depending on keyword competition)</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-white-soft">Traffic Durability</td>
                <td className="p-4 sm:p-5 text-white-soft">Persistent; traffic continues even if work pauses</td>
                <td className="p-4 sm:p-5">Stops immediately when ad budget runs out</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-white-soft">User Trust & Perception</td>
                <td className="p-4 sm:p-5 text-white-soft">Higher click-through rate; perceived as authentic authority</td>
                <td className="p-4 sm:p-5">Labeled as "Sponsored"; some users deliberately skip ads</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-white-soft">Long-Term Economics</td>
                <td className="p-4 sm:p-5 text-white-soft">Cost per lead declines dramatically over time</td>
                <td className="p-4 sm:p-5">Cost per lead remains steady or increases with auction competition</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* SECTION 9: Month-by-Month Process */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Our SEO Process Month by Month
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
            <span className="text-xs uppercase tracking-widest font-bold text-accent mb-2 block">Month 1</span>
            <h3 className="font-display text-lg font-bold text-white-soft mb-2">Audit & Technical Foundation</h3>
            <p className="text-xs text-muted leading-relaxed">
              Complete technical overhaul, canonical tags, sitemaps, robots.txt, schema markup, Google Search Console cleanup, and baseline keyword ranking indexing.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
            <span className="text-xs uppercase tracking-widest font-bold text-accent mb-2 block">Months 2 – 3</span>
            <h3 className="font-display text-lg font-bold text-white-soft mb-2">On-Page & Content Clusters</h3>
            <p className="text-xs text-muted leading-relaxed">
              Targeted rewriting of core service pages, creation of localized hub pages, internal link restructuring, and initial authority link acquisition.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
            <span className="text-xs uppercase tracking-widest font-bold text-accent mb-2 block">Months 4 – 6+</span>
            <h3 className="font-display text-lg font-bold text-white-soft mb-2">Authority Scale & Conversion</h3>
            <p className="text-xs text-muted leading-relaxed">
              Aggressive digital PR, editorial backlinks, conversion rate optimization on ranking pages, and expansion into secondary high-intent commercial keywords.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 10: How we measure and report */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          How We Measure and Report SEO Success
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            We do not bury clients under 80-page automated PDF reports filled with meaningless vanity figures. Our monthly reviews focus on clear, verified commercial indicators:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {[
              { title: 'Organic Search Clicks', desc: 'Real human visitors landing on your website from unpaid Google searches.' },
              { title: 'Commercial Keyword Positions', desc: 'Ranking movements for keywords typed by actual prospective buyers.' },
              { title: 'Search Console Impressions', desc: 'Total market visibility for relevant queries across your category.' },
              { title: 'Attributed Inbound Enquiries', desc: 'Phone calls, WhatsApp clicks, and form submissions originating from organic search.' }
            ].map((stat, i) => (
              <div key={i} className="p-4 rounded-xl bg-bg-secondary border border-border-soft/80">
                <p className="font-bold text-white-soft text-sm mb-1">{stat.title}</p>
                <p className="text-xs text-muted leading-relaxed">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11: Where we work */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Where We Work: National Execution and International Reach
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            Digistellar is headquartered in Hyderabad, Telangana, but our search engine optimization campaigns are deployed remotely for businesses across India and around the globe.
          </p>
          <p>
            Whether your target audience is located in Hyderabad or in other major Indian commercial centres, our search intent analysis adapts to local language nuances, regional search behavior, and city-level competition:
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
        </div>
      </section>

      {/* SECTION 12: SEO pricing */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Transparent SEO Pricing Retainers
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
            <h3 className="font-display text-lg font-bold text-white-soft mb-1">Local & Regional SEO</h3>
            <p className="text-2xl font-extrabold text-accent mb-3">₹15,000 – ₹25,000<span className="text-xs text-muted font-normal"> /mo</span></p>
            <p className="text-xs text-muted leading-relaxed mb-4">
              Best for clinics, local service companies, and single-location businesses targeting regional Google Map 3-Pack and city search queries.
            </p>
            <ul className="text-xs text-muted space-y-2">
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Google Business Profile Setup</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Up to 15 Core Local Keywords</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Technical Site Health Monitoring</li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-bg-secondary border border-accent/40 relative">
            <div className="absolute -top-3 right-4 px-2.5 py-0.5 rounded-full bg-accent text-[0.65rem] font-bold uppercase tracking-wider text-white">
              Most Popular
            </div>
            <h3 className="font-display text-lg font-bold text-white-soft mb-1">National Growth SEO</h3>
            <p className="text-2xl font-extrabold text-accent mb-3">₹35,000 – ₹55,000<span className="text-xs text-muted font-normal"> /mo</span></p>
            <p className="text-xs text-muted leading-relaxed mb-4">
              Designed for expanding businesses, manufacturing firms, and B2B enterprises competing for nationwide commercial search terms.
            </p>
            <ul className="text-xs text-muted space-y-2">
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Comprehensive Technical Overhaul</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Up to 40 Strategic Keywords</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Monthly Content Cluster Creation</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> White-Hat Editorial Link Building</li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
            <h3 className="font-display text-lg font-bold text-white-soft mb-1">Enterprise & International</h3>
            <p className="text-2xl font-extrabold text-accent mb-3">₹75,000+<span className="text-xs text-muted font-normal"> /mo</span></p>
            <p className="text-xs text-muted leading-relaxed mb-4">
              For high-competition sectors, e-commerce platforms, and global SaaS companies requiring multi-market and multi-language organic dominance.
            </p>
            <ul className="text-xs text-muted space-y-2">
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> International hreflang Architecture</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> High-Authority Digital PR Mentions</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Dedicated Senior SEO Strategist</li>
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 13: Free SEO Audit */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Claim Your Free, No-Obligation SEO Audit
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl bg-bg-secondary/70 p-6 sm:p-8 rounded-2xl border border-border-soft">
          <p>
            Most automated SEO audit tools generate 50-page reports filled with meaningless code warnings that don't impact your business.
          </p>
          <p>
            Our free SEO audit is conducted manually by a senior specialist. We evaluate your true commercial keyword rankings, analyze why competitors are outranking you, inspect your crawl indexation in Google Search Console, and pinpoint the exact technical roadblocks preventing you from generating leads.
          </p>
          <div className="pt-2">
            <button
              onClick={() => openContactModal?.('Free SEO Audit')}
              className="px-6 py-3 rounded-xl bg-accent text-white font-semibold text-sm hover:bg-accent-hover transition-all inline-flex items-center gap-2"
            >
              Request Manual SEO Audit <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 14: Frequently Asked Questions */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Frequently Asked Questions About SEO Services
        </h2>
        <div className="space-y-4 max-w-4xl">
          {[
            {
              q: 'How much do SEO services cost?',
              a: 'Monthly SEO retainers typically run ₹20,000–₹60,000 depending on how competitive your market is and how much work the site needs up front. A local business in a smaller city sits at the lower end; a competitive metro market with established competitors sits higher. We quote after looking at your site and your competitors, not before.',
              link: { text: 'See our full breakdown on our pricing page.', to: '/pricing' }
            },
            {
              q: 'How long does SEO take to work?',
              a: 'Expect three to six months before you see meaningful movement, and longer for competitive terms. The first month is usually technical fixes and content planning, which produce no visible change. Anyone promising first-page rankings in 30 days is either targeting keywords nobody searches for, or not being straight with you.'
            },
            {
              q: 'Can you guarantee first page rankings?',
              a: 'No, and be careful of anyone who does. Google\'s ranking systems are not something an agency controls. What we do guarantee is the work: technical fixes, content, and monthly reporting showing exactly what changed and what it produced.'
            },
            {
              q: 'What is local SEO and do I need it?',
              a: 'Local SEO is what makes you appear in Google Maps and in "near me" searches. It runs on your Google Business Profile, your reviews, and location signals — not on your website content. If customers come to you physically, or you serve a specific city, you need it. It is often the fastest-returning SEO work for a local business.'
            },
            {
              q: 'Do you provide SEO reports?',
              a: 'Yes, monthly. Rankings, traffic, and — most importantly — enquiries. Traffic that does not turn into enquiries is not a result, and we report it that way.'
            },
            {
              q: 'Do you work with clients outside India?',
              a: 'Yes. All work is delivered remotely and we work with clients across India and internationally.'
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

        {/* SEO Case Studies Linkage */}
        <div className="mt-8 p-6 rounded-2xl bg-bg-secondary border border-border-soft max-w-4xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-wider text-accent font-bold mb-1">Proven Search Architecture</div>
            <div className="text-sm font-semibold text-white-soft">
              Inspect how we engineered search-ready platforms for <Link to="/portfolio/reymedic" className="text-accent hover:underline">Reymedic Healthcare</Link> and <Link to="/portfolio/cravio-food-delivery-platform" className="text-accent hover:underline">Quick Bite Multi-City Platform</Link>.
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
          Start Ranking for High-Intent Commercial Searches
        </h2>
        <p className="text-muted text-base sm:text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
          Stop losing customers to competitors who rank above you. Talk with our search strategists about your organic roadmap today.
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
            <MessageCircle size={18} /> Chat with an SEO Strategist on WhatsApp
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
          Office in Hyderabad, Telangana • Delivering High-Ranking SEO Sprints Across India & Worldwide
        </p>
      </footer>
    </main>
  );
}
