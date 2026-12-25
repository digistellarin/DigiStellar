import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  CheckCircle2, 
  ArrowRight, 
  Phone, 
  MessageCircle, 
  ChevronDown, 
  ChevronUp, 
  Search, 
  FileText, 
  Globe, 
  MapPin, 
  BarChart3, 
  ShieldAlert, 
  Calendar, 
  HelpCircle,
  Clock,
  Layers
} from 'lucide-react';
import SEO from '../components/SEO.tsx';

interface PageProps {
  handleMouseEnter?: () => void;
  handleMouseLeave?: () => void;
  openContactModal?: (service?: string) => void;
}

const faqs = [
  {
    q: 'How much does SEO cost in Hyderabad?',
    a: 'SEO retainers in Hyderabad typically range from ₹20,000 to ₹60,000 per month for small-to-medium businesses. For highly competitive enterprise verticals (such as real estate developers in Gachibowli, specialized healthcare hospitals in Banjara Hills, or B2B SaaS firms in Hitech City), monthly retainers can range from ₹60,000 to ₹1,00,000+. This investment directly covers dedicated technical development, custom content generation, schema architecture, and authentic digital PR outreach.'
  },
  {
    q: 'How long does SEO take to work?',
    a: 'For established websites with existing crawl history, technical improvements and on-page re-optimizations often produce early movement within 6 to 10 weeks. However, ranking competitively for high-intent commercial keywords in Hyderabad typically requires 3 to 6 months of sustained optimization. More saturated markets with entrenched incumbents can require 6 to 9 months. Anyone claiming they can rank a website on page one in 15 or 30 days is either using high-risk black-hat tactics that result in algorithmic penalties or targeting meaningless zero-search keywords.'
  },
  {
    q: 'What is local SEO and do I need it?',
    a: 'Local SEO is the specialized discipline of optimizing your digital presence to rank in Google’s Local 3-Pack (the map listings that appear above regular organic results) and location-specific queries such as "near me" or "in Hyderabad". If your business operates a physical office, clinic, showroom, or serves customers in geographic clusters like Madhapur, Kukatpally, Jubilee Hills, or Secunderabad, Local SEO is critical. It involves verifying and optimizing your Google Business Profile, managing local NAP (Name, Address, Phone) consistency, gathering genuine client reviews, and building local citations.'
  },
  {
    q: 'Can you guarantee first page rankings?',
    a: 'No, and no legitimate agency can. Google’s public Webmaster Guidelines explicitly warn: "Beware of SEOs that claim to guarantee rankings." Search algorithms incorporate hundreds of dynamic signals, frequent core updates, and active competitor actions that no outside vendor directly controls. What we do guarantee is meticulous technical execution, exhaustive keyword intent mapping, rigorous content quality, transparent monthly reporting, and a verifiable history of driving qualified organic traffic.'
  },
  {
    q: 'Do you provide SEO reports?',
    a: 'Yes. Every client receives a detailed monthly performance report coupled with access to a live dashboard. Rather than burying you in vanity statistics, our reports focus on three core metrics: rankings for commercial intent keywords, organic visitor growth, and verifiable conversion actions (form enquiries, WhatsApp clicks, and phone calls received from organic search).'
  }
];

const otherServices = [
  { title: 'Digital Marketing Services in Hyderabad', path: '/digital-marketing-services-in-hyderabad', desc: 'Holistic full-funnel digital marketing combining SEO, paid ads, and brand growth.' },
  { title: 'Website Design Company in Hyderabad', path: '/website-design-company-in-hyderabad', desc: 'Modern, ultra-fast web development pre-engineered for Google ranking and conversions.' },
  { title: 'Social Media Marketing Hyderabad', path: '/social-media-marketing-hyderabad', desc: 'Creative social media management and brand positioning across Meta and LinkedIn.' },
  { title: 'Google Ads Management Hyderabad', path: '/google-ads-management-hyderabad', desc: 'Precision Google Search and Performance Max campaigns with low cost per lead.' },
  { title: 'Logo Design & Branding Hyderabad', path: '/logo-design-and-branding-hyderabad', desc: 'Distinctive visual identities, logo marks, and corporate brand guidelines.' }
];

export default function SeoServicesHyderabadPage({ handleMouseEnter, handleMouseLeave, openContactModal }: PageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const pageSchema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": "https://digistellar.in/seo-services-in-hyderabad#service",
      "name": "SEO Services in Hyderabad",
      "url": "https://digistellar.in/seo-services-in-hyderabad",
      "description": "SEO services in Hyderabad that bring qualified traffic and enquiries. Technical SEO, local SEO, content and link building for businesses across Hyderabad. Get a free SEO audit.",
      "provider": {
        "@type": "ProfessionalService",
        "@id": "https://digistellar.in/#organization",
        "name": "Digistellar Digital Marketing",
        "telephone": "+91-99511-12341",
        "email": "hello@digistellar.in"
      },
      "areaServed": [
        { "@type": "City", "name": "Hyderabad" },
        { "@type": "State", "name": "Telangana" }
      ],
      "serviceType": "Search Engine Optimization"
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://digistellar.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Services",
          "item": "https://digistellar.in/services"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "SEO Services in Hyderabad",
          "item": "https://digistellar.in/seo-services-in-hyderabad"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqs.map(item => ({
        "@type": "Question",
        "name": item.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": item.a
        }
      }))
    }
  ];

  return (
    <div className="min-h-screen bg-bg text-white-soft pt-24 pb-20">
      <SEO 
        title="SEO Services in Hyderabad | Digistellar"
        description="SEO services in Hyderabad that bring qualified traffic and enquiries. Technical SEO, local SEO, content and link building for businesses across Hyderabad. Get a free SEO audit."
        canonical="https://digistellar.in/seo-services-in-hyderabad"
        schema={pageSchema}
      />

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="px-[5vw] max-w-7xl mx-auto py-4 text-xs text-muted flex items-center gap-2">
        <Link to="/" className="hover:text-white-soft transition-colors">Home</Link>
        <span>/</span>
        <Link to="/services" className="hover:text-white-soft transition-colors">Services</Link>
        <span>/</span>
        <span className="text-accent font-medium">SEO Services in Hyderabad</span>
      </nav>

      {/* Hero Section */}
      <header className="px-[5vw] max-w-6xl mx-auto pt-10 pb-16 text-center md:text-left">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-semibold uppercase tracking-widest mb-6">
          <Search size={14} /> Search Engine Optimization
        </div>
        <h1 className="font-display text-[clamp(min(2.5rem,8.2vw),5.5vw,4.2rem)] font-extrabold tracking-tight leading-[1.08] mb-6">
          SEO Services in Hyderabad
        </h1>
        <p className="text-muted text-lg md:text-xl leading-[1.7] max-w-3xl mb-8">
          Technical search engine optimization, local Google Map Pack rankings, high-intent content architecture, and authoritative link acquisition engineered to turn organic search into your most profitable enquiry channel.
        </p>

        <div className="flex flex-wrap items-center gap-4 justify-center md:justify-start">
          <a
            href="https://wa.me/917684865330"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-accent text-white-soft font-semibold text-sm hover:bg-[#e33420] transition-all shadow-[0_0_24px_rgba(249,69,45,0.3)]"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <MessageCircle size={18} /> Request Free SEO Audit
          </a>
          <a
            href="tel:+919951112341"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-bg-secondary border border-border-soft text-white-soft font-medium text-sm hover:border-accent transition-colors"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <Phone size={18} /> Call +91 99511 12341
          </a>
        </div>
      </header>

      {/* Main Narrative Article */}
      <main className="px-[5vw] max-w-5xl mx-auto space-y-20 text-[1.02rem] leading-[1.8] text-white-soft/90">

        {/* Section 1 */}
        <section className="bg-bg-secondary/40 border border-border-soft p-8 md:p-12 rounded-3xl">
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Why Your Business Is Not Showing Up on Google
          </h2>
          <p className="mb-4">
            If your business website is languishing on page three or four of Google for core commercial queries, you are practically invisible to over 92% of prospective buyers. When prospective clients in Hyderabad need a commercial service, they rarely click past the first five organic listings.
          </p>
          <p className="mb-4">
            Most underperforming websites suffer from one or more of four underlying structural issues:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
            <div className="p-5 rounded-xl bg-bg-secondary border border-border-soft">
              <h3 className="font-bold text-white-soft mb-1 text-base flex items-center gap-2">
                <ShieldAlert size={16} className="text-accent" /> Technical Indexing Traps
              </h3>
              <p className="text-muted text-xs leading-relaxed">
                Broken redirect chains, missing sitemaps, duplicate canonical URLs, or unindexed single-page application routes preventing search engine bots from crawling content.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-bg-secondary border border-border-soft">
              <h3 className="font-bold text-white-soft mb-1 text-base flex items-center gap-2">
                <FileText size={16} className="text-accent" /> Thin or Cannibalized Content
              </h3>
              <p className="text-muted text-xs leading-relaxed">
                Pages containing 300 words of generic marketing copy that fail to demonstrate depth, direct answers, or semantic relevance compared to leading competitors.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-bg-secondary border border-border-soft">
              <h3 className="font-bold text-white-soft mb-1 text-base flex items-center gap-2">
                <MapPin size={16} className="text-accent" /> Misaligned Local Signals
              </h3>
              <p className="text-muted text-xs leading-relaxed">
                An unverified or unoptimized Google Business Profile, inconsistent NAP citations, and zero geo-targeted location pages across Hyderabad hubs.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-bg-secondary border border-border-soft">
              <h3 className="font-bold text-white-soft mb-1 text-base flex items-center gap-2">
                <Globe size={16} className="text-accent" /> Low Domain Authority
              </h3>
              <p className="text-muted text-xs leading-relaxed">
                A lack of legitimate backlink equity and third-party citations, meaning Google views your domain as an untrusted entity compared to established brands.
              </p>
            </div>
          </div>
          <p>
            Our SEO methodology resolves every layer of this hierarchy systematically. We do not apply generic automated scripts; we inspect your specific code, keyword targets, and competitors to engineer a clear path to page one.
          </p>
        </section>

        {/* Section 2 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            What Our SEO Service Includes
          </h2>
          <p className="mb-6">
            Search engine algorithms have evolved into sophisticated AI semantic engines. Ranking reliably requires an orchestrated strategy spanning five distinct technical disciplines:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <h3 className="font-display text-xl font-bold mb-2 text-white-soft">1. Technical SEO Audit & Remediation</h3>
              <p className="text-muted text-sm leading-relaxed">
                Fixing server response codes, Core Web Vitals performance, crawl budgets, robots.txt directives, XML sitemaps, structured schema data, and mobile responsiveness.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <h3 className="font-display text-xl font-bold mb-2 text-white-soft">2. On-Page Optimization</h3>
              <p className="text-muted text-sm leading-relaxed">
                Crafting high-click title tags, semantic header tags (H1–H3), meta descriptions, internal link silos, image alt parameters, and natural keyword density.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <h3 className="font-display text-xl font-bold mb-2 text-white-soft">3. Local SEO & Google Business Profile</h3>
              <p className="text-muted text-sm leading-relaxed">
                Optimizing map pack rankings, managing business categories, geo-tagged photo uploads, local citation synchronization, and customer review response workflows.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <h3 className="font-display text-xl font-bold mb-2 text-white-soft">4. High-Intent Content Strategy</h3>
              <p className="text-muted text-sm leading-relaxed">
                Authoring comprehensive long-form landing pages and informational guides that capture top-of-funnel research queries and bottom-of-funnel buyer searches.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Technical SEO: The Foundation of Search Visibility
          </h2>
          <p className="mb-4">
            If Google cannot crawl and render your pages cleanly, great copywriting is useless. We conduct rigorous code-level reviews using professional enterprise crawlers to identify and fix critical infrastructure errors:
          </p>
          <ul className="space-y-3 pl-2 mb-4">
            <li className="flex items-start gap-3">
              <CheckCircle2 size={18} className="text-accent shrink-0 mt-1" />
              <span><strong>Core Web Vitals Optimization:</strong> Improving Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and Cumulative Layout Shift (CLS) to satisfy Google’s page experience threshold.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 size={18} className="text-accent shrink-0 mt-1" />
              <span><strong>JSON-LD Schema Markup:</strong> Implementing rich snippets including ProfessionalService, Organization, FAQPage, BreadcrumbList, and Product schemas so your search results stand out with enhanced visual real estate.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 size={18} className="text-accent shrink-0 mt-1" />
              <span><strong>JavaScript Rendering & SPA Hygiene:</strong> Ensuring modern frameworks render critical DOM elements, meta tags, and content bodies for search bot consumption without client-side execution drops.</span>
            </li>
          </ul>
        </section>

        {/* Section 4 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            On-Page SEO: Matching Search Intent
          </h2>
          <p className="mb-4">
            Search intent determines whether a visitor bounces within five seconds or converts into a phone call. We do not chase high-volume vanity terms that bring non-buying traffic; we map keywords with explicit commercial intent (e.g., "commercial interior designer in Gachibowli" or "corporate tax consultant in Hyderabad").
          </p>
          <p className="mb-4">
            We structure every on-page element with semantic precision:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-4 text-muted">
            <li><strong className="text-white-soft">Title Tag Engineering:</strong> Writing compelling, character-constrained titles containing the exact target keyword and high-click commercial modifiers.</li>
            <li><strong className="text-white-soft">Heading Architecture:</strong> Maintaining a single H1, followed by logical H2 and H3 subheadings that answer immediate user questions.</li>
            <li><strong className="text-white-soft">Internal Linking Silos:</strong> Interlinking related service pages and contextual blog resources so search engine equity flows efficiently across your entire domain.</li>
          </ul>
        </section>

        {/* Section 5 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Local SEO and Google Business Profile Optimization
          </h2>
          <p className="mb-4">
            For businesses serving customers in Hyderabad, Google’s Local 3-Pack accounts for up to 44% of all clicks for local commercial searches. If your Google Business Profile (formerly Google My Business) is unoptimized or suspended, you are handing customers directly to your competitors down the road.
          </p>
          <p className="mb-4">
            Our Local SEO service ensures complete profile dominance:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-4 text-muted">
            <li>Primary and secondary category selection aligned with highest-volume local queries.</li>
            <li>NAP consistency audits across key business directories (Justdial, Sulekha, IndiaMART, YellowPages).</li>
            <li>Regular publishing of Google Updates, product catalogs, and geo-tagged visual assets.</li>
            <li>Review acquisition templates to help your team collect legitimate 5-star feedback from verified Hyderabad clients.</li>
          </ul>
        </section>

        {/* Mid-Page CTA */}
        <div className="bg-gradient-to-r from-bg-secondary via-bg-tertiary to-bg-secondary border border-border-soft p-8 md:p-10 rounded-3xl text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-accent text-xs font-bold uppercase tracking-wider mb-2">Identify Your Search Blind Spots</p>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-white-soft">Claim Your Comprehensive Free SEO Audit</h3>
            <p className="text-muted text-sm mt-1 max-w-xl">We analyze your site speed, crawl errors, backlink profile, and local rank tracking across Hyderabad at zero cost.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href="https://wa.me/917684865330"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-accent text-white-soft font-semibold text-sm hover:bg-[#e33420] transition-all"
            >
              <MessageCircle size={16} /> WhatsApp Us
            </a>
            <a
              href="tel:+919951112341"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-bg border border-border-soft text-white-soft font-medium text-sm hover:border-accent transition-colors"
            >
              <Phone size={16} /> +91 99511 12341
            </a>
          </div>
        </div>

        {/* Section 6 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Content Strategy: Building Topical Authority
          </h2>
          <p className="mb-4">
            Google’s Helpful Content system penalizes websites that aggregate superficial summaries generated without original insight. To outrank entrenched competitors, your website must demonstrate real topical authority.
          </p>
          <p className="mb-4">
            We develop content clusters structured around your core offerings. For example, if you provide commercial construction services in Hyderabad, we build authoritative guides answering zoning regulations, material cost estimations in Telangana, timelines for industrial projects in Patancheru, and architecture standards in Hitech City. Each article reinforces the authority of your primary service pages.
          </p>
        </section>

        {/* Section 7 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Link Building: Earning Legitimate Trust Signals
          </h2>
          <p className="mb-4">
            Backlinks remain one of Google’s most heavily weighted ranking factors. However, toxic low-quality link schemes (such as purchasing 5,000 forum profile links or private blog network links) can destroy your domain through manual actions or algorithmic de-indexing.
          </p>
          <p className="mb-4">
            Digistellar builds backlink equity through editorial outreach, industry citations, regional business directories, and original data assets. We secure placements on legitimate industry portals, local Hyderabad publications, and authoritative corporate blogs that pass real search authority and referral traffic to your domain.
          </p>
        </section>

        {/* Section 8 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Our SEO Process Month by Month
          </h2>
          <p className="mb-6">
            Sustainable SEO is an engineering discipline requiring systematic progression. Here is what our partners experience across the first four months of engagement:
          </p>
          <div className="space-y-4">
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <span className="text-accent font-mono text-xs font-bold uppercase tracking-wider block mb-1">Month 1: Foundation & Technical Overhaul</span>
              <h3 className="font-display text-lg font-bold text-white-soft mb-2">Technical Audit & Core Web Vitals</h3>
              <p className="text-muted text-sm leading-relaxed">
                Full site crawl, resolving 404 errors, fixing duplicate canonicals, configuring Google Search Console and GA4, establishing baseline rank tracking, and restructuring XML sitemaps and robots.txt.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <span className="text-accent font-mono text-xs font-bold uppercase tracking-wider block mb-1">Month 2: On-Page Architecture & Local Optimization</span>
              <h3 className="font-display text-lg font-bold text-white-soft mb-2">Content Re-optimization & Local 3-Pack Setup</h3>
              <p className="text-muted text-sm leading-relaxed">
                Rewriting page titles, meta descriptions, and header hierarchies for all primary service pages. Optimizing Google Business Profile, submitting verified directory citations, and embedding structured JSON-LD schemas.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <span className="text-accent font-mono text-xs font-bold uppercase tracking-wider block mb-1">Month 3: Content Expansion & Authority Building</span>
              <h3 className="font-display text-lg font-bold text-white-soft mb-2">Topical Clusters & Editorial Outreach</h3>
              <p className="text-muted text-sm leading-relaxed">
                Publishing high-intent supporting articles, creating location-targeted landing pages, interlinking content clusters, and initiating targeted digital PR outreach for editorial backlinks.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <span className="text-accent font-mono text-xs font-bold uppercase tracking-wider block mb-1">Month 4+: Iteration & Conversion Optimization</span>
              <h3 className="font-display text-lg font-bold text-white-soft mb-2">Rank Scaling & Lead Funnel Refinement</h3>
              <p className="text-muted text-sm leading-relaxed">
                Analyzing Search Console impression data, expanding into secondary search variants, optimizing landing page conversion rates to capture higher enquiry volumes, and scaling backlink acquisition.
              </p>
            </div>
          </div>
        </section>

        {/* Section 9 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Local SEO for Hyderabad Businesses Across Commercial Hubs
          </h2>
          <p className="mb-4">
            Hyderabad’s geography is distinct. A customer in Kukatpally is unlikely to travel to Begumpet for a service they can find locally; similarly, an IT firm in Hitech City or Madhapur searching for specialized enterprise contractors wants a partner who understands the local ecosystem.
          </p>
          <p className="mb-4">
            We engineer location-targeted signals across key commercial micro-markets:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 my-6 text-center text-xs font-medium">
            {['Madhapur', 'Gachibowli', 'Hitech City', 'Kondapur', 'Kukatpally', 'Banjara Hills', 'Jubilee Hills', 'Secunderabad', 'Begumpet', 'Ameerpet'].map((locality, i) => (
              <div key={i} className="p-3 rounded-lg bg-bg-secondary border border-border-soft text-white-soft/80">
                {locality}
              </div>
            ))}
          </div>
          <p className="text-muted text-sm">
            By building authentic location pages, establishing local geo-tagged photo signals, and managing neighborhood citations, your business ranks when customers search with city-wide and locality-specific intent.
          </p>
        </section>

        {/* Section 10 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            How We Measure and Report
          </h2>
          <p className="mb-4">
            Many agencies produce 40-page automated PDF reports filled with confusing charts that obscure whether your revenue actually grew. We hold our work to commercial outcomes.
          </p>
          <p className="mb-4">
            Our monthly reports summarize four essential metrics:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-4 text-muted">
            <li><strong className="text-white-soft">Keyword Position Movement:</strong> Exact tracking of tracked target queries in Hyderabad and national indexes.</li>
            <li><strong className="text-white-soft">Organic Non-Brand Clicks:</strong> Tracking visitors discovering you through commercial searches rather than typing your brand name directly.</li>
            <li><strong className="text-white-soft">Enquiry Conversions:</strong> Verified telephone calls, WhatsApp conversations initiated, and contact form submissions attributable to organic search.</li>
            <li><strong className="text-white-soft">Technical Health Status:</strong> Clean indexing health, crawl log performance, and Core Web Vitals stability.</li>
          </ul>
        </section>

        {/* Section 11 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            SEO Pricing in Hyderabad: Realistic Investment Expectations
          </h2>
          <p className="mb-4">
            Cheap SEO services (often advertised at ₹5,000–₹8,000/month) almost always rely on automated spun content, foreign directory spam, and zero manual technical effort. Inevitably, this leads to zero ranking improvements or severe search penalties.
          </p>
          <p className="mb-6">
            Realistic SEO in Hyderabad requires dedicated human hours from developers, writers, and technical strategists. Our pricing structures reflect real deliverable commitments:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <h3 className="font-display text-lg font-bold text-white-soft mb-2">Local SEO Foundation</h3>
              <p className="text-2xl font-bold text-accent mb-3">₹20,000 – ₹30,000 <span className="text-xs text-muted font-normal">/ month</span></p>
              <p className="text-xs text-muted mb-4">Tailored for clinics, independent professionals, local consultants, and retail service outlets across Hyderabad.</p>
              <ul className="text-xs space-y-2 text-white-soft/80">
                <li>• Google Business Profile full management</li>
                <li>• 15 targeted local search keywords</li>
                <li>• Core technical site health maintenance</li>
                <li>• Monthly progress review & reporting</li>
              </ul>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-accent/40 relative">
              <span className="absolute -top-3 right-6 bg-accent text-white-soft text-[0.65rem] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Most Popular</span>
              <h3 className="font-display text-lg font-bold text-white-soft mb-2">Commercial Growth</h3>
              <p className="text-2xl font-bold text-accent mb-3">₹35,000 – ₹55,000 <span className="text-xs text-muted font-normal">/ month</span></p>
              <p className="text-xs text-muted mb-4">Built for competitive businesses, B2B companies, real estate, and healthcare groups seeking city-wide dominance.</p>
              <ul className="text-xs space-y-2 text-white-soft/80">
                <li>• 35–50 commercial keyword targets</li>
                <li>• Ongoing technical schema & speed fixes</li>
                <li>• 4 in-depth monthly content assets</li>
                <li>• High-quality authoritative link outreach</li>
              </ul>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <h3 className="font-display text-lg font-bold text-white-soft mb-2">Enterprise Market Leader</h3>
              <p className="text-2xl font-bold text-accent mb-3">₹60,000 – ₹95,000+ <span className="text-xs text-muted font-normal">/ month</span></p>
              <p className="text-xs text-muted mb-4">For large multi-location enterprises, regional institutes, and e-commerce portals scaling organic revenue nationally.</p>
              <ul className="text-xs space-y-2 text-white-soft/80">
                <li>• 100+ multi-cluster keyword strategies</li>
                <li>• Comprehensive digital PR & editorial links</li>
                <li>• Dedicated technical SEO engineer</li>
                <li>• Real-time custom BI dashboard</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 12 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            How Long SEO Takes to Deliver Real ROI
          </h2>
          <p className="mb-4">
            Honesty about timelines protects your investment. Unlike pay-per-click advertising, where ads turn on and off like a faucet, search engine algorithms require time to crawl changes, assess visitor engagement, recalculate link equity, and adjust organic search rankings.
          </p>
          <p className="mb-4">
            On average, websites partner with us across a 6 to 12-month horizon:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted">
            <li><strong>Months 1–2:</strong> Eradication of technical penalties, baseline index updates, and keyword movement from page five to page two.</li>
            <li><strong>Months 3–4:</strong> Breakthrough of primary target keywords onto page one, initial increases in organic inbound telephone calls and form fills.</li>
            <li><strong>Months 5–6+:</strong> Top 3 position captures for core commercial queries, compounding organic traffic growth, and demonstrable reduction in customer acquisition costs.</li>
          </ul>
        </section>

        {/* Section 13 */}
        <section className="bg-bg-secondary/30 border border-border-soft p-8 rounded-3xl">
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-4 text-white-soft">
            Claim Your Complimentary Hyderabad SEO Audit
          </h2>
          <p className="mb-6 text-muted">
            Before entering into any contract, allow us to prove our technical depth. Our senior search team will conduct a manual 25-point technical and competitive analysis of your website, showing you:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 text-sm">
            <div className="p-4 rounded-xl bg-bg-secondary border border-border-soft">
              <span className="text-accent font-bold block mb-1">01. Crawl Diagnostics</span>
              <p className="text-muted text-xs">Exact technical indexing bugs, duplicate tags, and code-level speed bottlenecks.</p>
            </div>
            <div className="p-4 rounded-xl bg-bg-secondary border border-border-soft">
              <span className="text-accent font-bold block mb-1">02. Competitor Gap Analysis</span>
              <p className="text-muted text-xs">Keywords and content clusters your Hyderabad rivals are currently winning on.</p>
            </div>
            <div className="p-4 rounded-xl bg-bg-secondary border border-border-soft">
              <span className="text-accent font-bold block mb-1">03. Actionable Roadmap</span>
              <p className="text-muted text-xs">A sequenced list of prioritized fixes to immediately improve your search crawlability.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href="https://wa.me/917684865330"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-white-soft font-semibold text-sm hover:bg-[#e33420] transition-all"
            >
              <MessageCircle size={16} /> Request Audit on WhatsApp
            </a>
            <a
              href="tel:+919951112341"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-bg border border-border-soft text-white-soft font-medium text-sm hover:border-accent transition-colors"
            >
              <Phone size={16} /> +91 99511 12341
            </a>
          </div>
        </section>

        {/* Section 14: FAQs */}
        <section id="faqs" className="pt-4">
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-8 text-white-soft">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="border border-border-soft rounded-2xl bg-bg-secondary overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left p-6 flex items-center justify-between gap-4 font-display font-semibold text-lg text-white-soft hover:text-accent transition-colors"
                >
                  <span>{faq.q}</span>
                  {openFaq === index ? (
                    <ChevronUp size={20} className="text-accent shrink-0" />
                  ) : (
                    <ChevronDown size={20} className="text-muted shrink-0" />
                  )}
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6 text-muted text-sm leading-relaxed border-t border-border-soft/50 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Internal Cross-Linking */}
        <section className="pt-8 border-t border-border-soft">
          <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight mb-6 text-white-soft">
            Explore Complementary Digital Solutions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherServices.map((service, idx) => (
              <Link
                key={idx}
                to={service.path}
                className="p-5 rounded-xl bg-bg-secondary border border-border-soft hover:border-accent/40 transition-all group flex flex-col justify-between"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <div>
                  <h3 className="font-display font-bold text-white-soft text-base mb-2 group-hover:text-accent transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted text-xs leading-relaxed mb-4">{service.desc}</p>
                </div>
                <span className="text-accent text-xs font-semibold inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Learn more <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      {/* Final Bottom CTA */}
      <section className="px-[5vw] max-w-5xl mx-auto mt-20">
        <div className="bg-bg-secondary border border-border-soft p-10 md:p-14 rounded-[2.5rem] text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl pointer-events-none"></div>
          <h2 className="font-display text-[length:min(1.875rem,5.6vw)] md:text-4xl font-extrabold text-white-soft mb-4">
            Put Your Website at the Top of Google Search
          </h2>
          <p className="text-muted text-base max-w-2xl mx-auto mb-8 leading-relaxed">
            Stop giving away valuable inbound enquiries to your competitors across Hyderabad. Partner with Digistellar for verified, data-driven organic search growth.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://wa.me/917684865330"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-accent text-white-soft font-semibold text-sm hover:bg-[#e33420] transition-all shadow-[0_0_30px_rgba(249,69,45,0.3)]"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
            <a
              href="tel:+919951112341"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-bg-tertiary border border-border-soft text-white-soft font-medium text-sm hover:border-accent transition-colors"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <Phone size={18} /> Call +91 99511 12341
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-transparent border border-border-soft text-muted hover:text-white-soft hover:border-white-soft/40 transition-colors text-sm"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              Contact Us Directly <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
