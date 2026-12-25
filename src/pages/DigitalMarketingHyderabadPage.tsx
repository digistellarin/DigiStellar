import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  CheckCircle2, 
  ArrowRight, 
  Phone, 
  MessageCircle, 
  ChevronDown, 
  ChevronUp, 
  Search, 
  Megaphone, 
  Smartphone, 
  Layout, 
  Palette, 
  PenTool, 
  Layers, 
  TrendingUp, 
  ShieldCheck, 
  MapPin, 
  Building2 
} from 'lucide-react';
import SEO from '../components/SEO.tsx';

interface PageProps {
  handleMouseEnter?: () => void;
  handleMouseLeave?: () => void;
  openContactModal?: (service?: string) => void;
}

const faqs = [
  {
    q: 'How much do digital marketing services cost in Hyderabad?',
    a: 'In Hyderabad, typical monthly retainers for comprehensive digital marketing range between ₹20,000 and ₹1,20,000 per month, depending heavily on the scope of work, competitive density in your sector, and the channels involved. Standalone one-time website design and development projects generally start from ₹25,000 for structured corporate sites and scale upward for custom features or e-commerce. Paid ads management is commonly structured as a percentage of total spend (15–20%) with a baseline minimum monthly retainer. Pricing reflects real operational inputs: technical engineering, copy writing, design production, and active campaign management rather than arbitrary markup.'
  },
  {
    q: 'How long does it take to see results from digital marketing?',
    a: 'The timeline varies fundamentally by channel. Performance-driven paid advertising (such as Google Search campaigns and Meta conversion ads) can generate traffic and qualified inbound enquiries within days of launching tracking-verified campaigns. Organic search engine optimization (SEO), on the other hand, is a compounding investment that typically requires 3 to 6 months to establish index authority, crawl trust, and consistent organic ranking improvements for competitive commercial keywords in Hyderabad. A balanced digital strategy activates immediate paid lead flow while steadily building long-term organic equity.'
  },
  {
    q: 'Do you work with small businesses?',
    a: 'Yes. We routinely partner with early-stage ventures, local service firms, professional practices, and growing independent brands across Hyderabad. Whether you are an architectural firm in Jubilee Hills, a dental clinic in Kukatpally, an educational consultancy in Ameerpet, or a B2B SaaS startup in Madhapur, our engagements are calibrated to deliver viable return on investment. We focus strictly on channels that produce immediate commercial utility rather than burning capital on vanity metrics.'
  },
  {
    q: 'Which digital marketing service should I start with?',
    a: 'Most businesses without a strong digital footprint should begin with an authoritative, high-speed website paired with local search optimization and Google Business Profile setup. If your primary objective is urgent customer acquisition and lead generation, targeted Google Ads or Meta Ads provide immediate qualified enquiries while your website and organic search foundation are being established. During discovery, we evaluate your cash runway, competitive landscape, and sales cycle to recommend the sequence that protects your cash flow.'
  },
  {
    q: 'Do you work with businesses outside Hyderabad?',
    a: 'Yes. While our headquarters, team, and primary operational focus are rooted in Hyderabad, Telangana, we work with ambitious enterprises across Bengaluru, Chennai, Mumbai, Delhi NCR, and international clients seeking reliable digital execution. Our communication workflows, project management boards, and reporting dashboards operate seamlessly across remote environments.'
  }
];

const otherServices = [
  { title: 'SEO Services in Hyderabad', path: '/seo-services-in-hyderabad', desc: 'Technical SEO, keyword authority, local search, and link building.' },
  { title: 'Website Design Company in Hyderabad', path: '/website-design-company-in-hyderabad', desc: 'High-speed, conversion-focused websites engineered for clean usability.' },
  { title: 'Social Media Marketing Hyderabad', path: '/social-media-marketing-hyderabad', desc: 'Community management, creative graphics, and targeted social growth.' },
  { title: 'Google Ads Management Hyderabad', path: '/google-ads-management-hyderabad', desc: 'High-intent search, display remarketing, and lead generation campaigns.' },
  { title: 'Logo Design & Branding Hyderabad', path: '/logo-design-and-branding-hyderabad', desc: 'Visual identity systems, logos, typography, and brand collateral.' }
];

export default function DigitalMarketingHyderabadPage({ handleMouseEnter, handleMouseLeave, openContactModal }: PageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const pageSchema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": "https://digistellar.in/digital-marketing-services-in-hyderabad#service",
      "name": "Digital Marketing Services in Hyderabad",
      "url": "https://digistellar.in/digital-marketing-services-in-hyderabad",
      "description": "Comprehensive digital marketing services in Hyderabad covering SEO, Google Ads, social media marketing, website design, brand strategy, and content marketing.",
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
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Hyderabad Digital Marketing Solutions",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "SEO & Organic Growth" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Paid Advertising" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Social Media Management" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Website Design & Development" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Brand Identity & Design" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Content Marketing" } }
        ]
      }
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
          "name": "Digital Marketing Services in Hyderabad",
          "item": "https://digistellar.in/digital-marketing-services-in-hyderabad"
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
        title="Digital Marketing Services in Hyderabad | Digistellar"
        description="Digital marketing services in Hyderabad — SEO, Google Ads, social media, and website development. One team handling your website, traffic and leads. Talk to Digistellar today."
        canonical="https://digistellar.in/digital-marketing-services-in-hyderabad"
        schema={pageSchema}
      />

      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="px-[5vw] max-w-7xl mx-auto py-4 text-xs text-muted flex items-center gap-2">
        <Link to="/" className="hover:text-white-soft transition-colors">Home</Link>
        <span>/</span>
        <Link to="/services" className="hover:text-white-soft transition-colors">Services</Link>
        <span>/</span>
        <span className="text-accent font-medium">Digital Marketing Services in Hyderabad</span>
      </nav>

      {/* Hero Section */}
      <header className="px-[5vw] max-w-6xl mx-auto pt-10 pb-16 text-center md:text-left">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-semibold uppercase tracking-widest mb-6">
          <MapPin size={14} /> Hyderabad, Telangana
        </div>
        <h1 className="font-display text-[clamp(min(2.5rem,8.2vw),5.5vw,4.2rem)] font-extrabold tracking-tight leading-[1.08] mb-6">
          Digital Marketing Services in Hyderabad
        </h1>
        <p className="text-muted text-lg md:text-xl leading-[1.7] max-w-3xl mb-8">
          One coordinated team engineered to build your website, run your search and paid acquisition, and turn digital attention into qualified sales enquiries across Hyderabad’s fast-moving business ecosystem.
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
            <MessageCircle size={18} /> Chat on WhatsApp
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
            What Digital Marketing Actually Does for a Hyderabad Business
          </h2>
          <p className="mb-4">
            Hyderabad has developed into one of Asia’s most competitive commercial centers. From the enterprise tech corridors of Hitech City, Madhapur, and Gachibowli to the retail density of Jubilee Hills and Banjara Hills, customers no longer discover providers through serendipity. They turn directly to Google, review community conversations on Instagram and LinkedIn, and evaluate websites within three seconds of landing.
          </p>
          <p className="mb-4">
            Too many commercial ventures mistake digital marketing for occasional graphic design posts or sporadic, unmonitored boosts. Genuine digital marketing is not decorative vanity; it is an organized customer acquisition pipeline. It addresses three structural requirements for your business:
          </p>
          <ul className="space-y-3 pl-2 mb-6">
            <li className="flex items-start gap-3">
              <CheckCircle2 size={20} className="text-accent shrink-0 mt-1" />
              <span><strong>Discoverability:</strong> Positioning your brand exactly where prospective clients are actively searching with purchase intent.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 size={20} className="text-accent shrink-0 mt-1" />
              <span><strong>Credibility:</strong> Demonstrating proof of competence, modern technical reliability, and clear answers before a prospect ever speaks to your sales team.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 size={20} className="text-accent shrink-0 mt-1" />
              <span><strong>Conversion:</strong> Channeling interest into measurable enquiries, phone calls, form completions, and showroom or office appointments.</span>
            </li>
          </ul>
          <p>
            When these components work in synchrony, digital marketing shifts from an arbitrary expense into an accountable revenue engine.
          </p>
        </section>

        {/* Section 2 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Our Six Services Explained
          </h2>
          <p className="mb-6 text-muted">
            Rather than trying to be all things to all industries, Digistellar focuses on six core disciplines that directly influence revenue and commercial visibility. Each service operates independently or integrates into a full-funnel engagement:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { icon: <Search className="text-accent" />, title: 'SEO & Organic Growth', desc: 'Building index authority, resolving technical crawl issues, and ranking for commercial keywords across Hyderabad and national queries.' },
              { icon: <Megaphone className="text-accent" />, title: 'Paid Advertising', desc: 'Precision Google Search, Display, Meta (Instagram & Facebook), and LinkedIn campaigns targeting buyers with measurable cost-per-lead accountability.' },
              { icon: <Smartphone className="text-accent" />, title: 'Social Media Management', desc: 'Platform-native visual content, copywriting, audience engagement, and community building that positions your executives and brand favorably.' },
              { icon: <Layout className="text-accent" />, title: 'Website Design & Development', desc: 'Fast, secure, responsive web platforms built on modern frameworks, pre-optimized for mobile performance and search engine crawlers.' },
              { icon: <Palette className="text-accent" />, title: 'Brand Identity & Design', desc: 'Distinctive visual identities, logo marks, corporate design guidelines, packaging, and digital collateral built to command professional trust.' },
              { icon: <PenTool className="text-accent" />, title: 'Content Marketing', desc: 'In-depth articles, case studies, educational guides, and email sequences that establish your firm as the definitive authority in your sector.' }
            ].map((item, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-bg-secondary border border-border-soft hover:border-accent/30 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="font-display text-xl font-bold mb-2 text-white-soft">{item.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            SEO & Organic Growth for Sustainable Authority
          </h2>
          <p className="mb-4">
            Search Engine Optimization in Hyderabad has moved far beyond stuffing keywords into paragraph footers. Today, ranking requires technical precision, clean website architecture, rapid Core Web Vitals performance, and comprehensive topical authority that satisfies Google’s rigorous helpful content systems.
          </p>
          <p className="mb-4">
            When potential clients in Kondapur, Gachibowli, or Secunderabad search for solutions in your domain, your website must appear within the top organic results and local map pack. We conduct deep site audits to fix indexing traps, structure programmatic schema markups, create thorough content clusters, and build legitimate editorial citations from recognized industry platforms.
          </p>
          <p>
            Unlike paid media, which stops the moment your ad budget is paused, high-ranking SEO assets continue generating organic inbound enquiries month after month with minimal incremental marginal cost.
          </p>
        </section>

        {/* Section 4 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Paid Advertising Across Google, Meta, and LinkedIn
          </h2>
          <p className="mb-4">
            While SEO builds long-term equity, paid media delivers immediate, targeted reach. However, without meticulous campaign structuring, ad spend can evaporate rapidly. Many businesses in Hyderabad spend tens of thousands of rupees on automated campaign types without proper negative keyword lists, conversion tracking, or dedicated landing pages.
          </p>
          <p className="mb-4">
            We structure paid advertising around commercial intent:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-4 text-muted">
            <li><strong className="text-white-soft">Google Search:</strong> Intercepting active searchers at the exact moment they look for specific services or commercial solutions in Hyderabad.</li>
            <li><strong className="text-white-soft">Meta (Instagram & Facebook):</strong> Engaging decision-makers and prospective customers through visual storytelling, product demonstrations, and targeted lead forms.</li>
            <li><strong className="text-white-soft">LinkedIn Ads:</strong> For B2B firms targeting founders, technology heads, procurement leads, and HR directors across IT corridors in Hitech City and Financial District.</li>
          </ul>
          <p>
            Every rupee of ad spend is tracked back to form fills, incoming WhatsApp dialogues, or direct phone consultations, allowing us to continuously lower your cost per acquisition.
          </p>
        </section>

        {/* Mid-Page CTA */}
        <div className="bg-gradient-to-r from-bg-secondary via-bg-tertiary to-bg-secondary border border-border-soft p-8 md:p-10 rounded-3xl text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-accent text-xs font-bold uppercase tracking-wider mb-2">Speak Directly With Our Strategy Team</p>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-white-soft">Need a clearer marketing plan for your business?</h3>
            <p className="text-muted text-sm mt-1 max-w-xl">We analyze your current digital presence, organic visibility, and competition across Hyderabad at zero cost.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href="https://wa.me/917684865330"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-accent text-white-soft font-semibold text-sm hover:bg-[#e33420] transition-all"
            >
              <MessageCircle size={16} /> WhatsApp Now
            </a>
            <a
              href="tel:+919951112341"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-bg border border-border-soft text-white-soft font-medium text-sm hover:border-accent transition-colors"
            >
              <Phone size={16} /> +91 99511 12341
            </a>
          </div>
        </div>

        {/* Section 5 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Social Media Management Built for Commercial Engagement
          </h2>
          <p className="mb-4">
            Most social media feeds for Hyderabad businesses fail because they post generic holiday graphics and stock imagery that generate neither attention nor trust. Social media algorithms reward authenticity, perspective, and visual excellence.
          </p>
          <p className="mb-4">
            Our approach treats social channels as direct brand touchpoints. We produce custom graphic assets, short-form reels, case study carousels, and executive thought-leadership content specifically designed for Instagram and LinkedIn. We manage community commentary, inbound message routing, and audience interactions, transforming passive viewers into warm inbound prospects.
          </p>
        </section>

        {/* Section 6 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Website Design & Development Engineered for Conversions
          </h2>
          <p className="mb-4">
            Your website is the single most critical asset in your entire digital ecosystem. Regardless of whether a customer arrives via Google organic search, an Instagram ad, or a word-of-mouth recommendation, your website will make or break their decision to contact you.
          </p>
          <p className="mb-4">
            We reject bloated templates that take six seconds to load on mobile connections. Our engineering team builds clean, modern, ultra-fast web experiences engineered around user psychology. We implement explicit conversion funnels, clear calls-to-action, mobile-responsive typography, and seamless contact mechanisms such as one-tap WhatsApp routing and validated contact forms.
          </p>
        </section>

        {/* Section 7 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Brand Identity & Visual Design That Commands Respect
          </h2>
          <p className="mb-4">
            Before someone reads your proposal, they judge your aesthetic presentation. An outdated or amateurish logo communicates careless service delivery, whereas an intentional, polished brand identity positions your company as an established leader.
          </p>
          <p className="mb-4">
            We craft complete corporate design systems: vector logo marks, harmonious color palettes, modern typography pairings, stationery, presentation decks, and social media kits. This visual consistency ensures that whether a prospective customer views your proposal in a Madhapur conference room or inspects your website from an office in Begumpet, your brand leaves an impression of premium quality.
          </p>
        </section>

        {/* Section 8 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Content Marketing and Editorial Strategy
          </h2>
          <p className="mb-4">
            In modern B2B and high-consideration consumer markets, buyers do immense research before initiating contact. If your website does not answer their technical queries, cost questions, and implementation concerns, they will buy from the competitor whose content provided those answers.
          </p>
          <p className="mb-4">
            We architect comprehensive content frameworks: deep service breakdown pages, industry guides, implementation comparison articles, and case narratives. Each piece is researched and written by genuine copy specialists, designed to build topical authority in the eyes of search algorithms while providing real commercial education to potential buyers.
          </p>
        </section>

        {/* Section 9 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            How We Work: Discovery, Strategy, Execution, and Optimization
          </h2>
          <p className="mb-6">
            We follow a structured four-stage methodology that guarantees predictable delivery and complete operational transparency:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <span className="text-accent font-mono text-sm font-bold block mb-2">01 / DISCOVERY</span>
              <h3 className="font-display text-lg font-bold mb-2 text-white-soft">Audit & Market Mapping</h3>
              <p className="text-muted text-sm leading-relaxed">
                We review your current analytics, past ad performance, technical website health, and key competitors operating across Hyderabad to establish an objective baseline.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <span className="text-accent font-mono text-sm font-bold block mb-2">02 / STRATEGY</span>
              <h3 className="font-display text-lg font-bold mb-2 text-white-soft">Funnel Architecture</h3>
              <p className="text-muted text-sm leading-relaxed">
                We define exact target audience segments, high-intent keyword targets, primary acquisition channels, and custom conversion tracking requirements before spending capital.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <span className="text-accent font-mono text-sm font-bold block mb-2">03 / EXECUTION</span>
              <h3 className="font-display text-lg font-bold mb-2 text-white-soft">Design & Campaign Deployment</h3>
              <p className="text-muted text-sm leading-relaxed">
                Our team builds required landing pages, writes ad copy, develops creative assets, and configures analytics pipelines to launch campaigns without friction.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <span className="text-accent font-mono text-sm font-bold block mb-2">04 / OPTIMIZATION</span>
              <h3 className="font-display text-lg font-bold mb-2 text-white-soft">Measurement & Iteration</h3>
              <p className="text-muted text-sm leading-relaxed">
                We conduct weekly data reviews, eliminate underperforming keywords, refine landing page copy, and scale the specific campaign elements generating legitimate enquiries.
              </p>
            </div>
          </div>
        </section>

        {/* Section 10 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Who We Work With Across Hyderabad and Telangana
          </h2>
          <p className="mb-4">
            Our operational framework is suited for businesses where customer lifetime value justifies structured customer acquisition. We frequently partner with:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-6">
            {[
              'B2B Technology & IT Services',
              'Real Estate & Commercial Developers',
              'Healthcare, Clinics & Hospitals',
              'Educational Institutions & Academies',
              'Architects & Interior Designers',
              'Professional Legal & Financial Firms',
              'Manufacturing & Industrial Suppliers',
              'Retail Showrooms & Luxury Boutiques',
              'High-Growth Tech Startups'
            ].map((sector, i) => (
              <div key={i} className="p-4 rounded-xl bg-bg-secondary border border-border-soft text-sm font-medium flex items-center gap-2">
                <Building2 size={16} className="text-accent shrink-0" />
                <span>{sector}</span>
              </div>
            ))}
          </div>
          <p className="text-muted">
            Whether your operational base is located in Madhapur, Gachibowli, Kukatpally, Banjara Hills, Jubilee Hills, Secunderabad, or Ameerpet, our strategies reflect local purchasing habits and commercial realities.
          </p>
        </section>

        {/* Section 11 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            What Digital Marketing Costs in Hyderabad
          </h2>
          <p className="mb-4">
            Transparency in pricing prevents mismatched expectations. In the Hyderabad market, digital marketing pricing typically falls into three clear tiers based on organizational needs:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <h3 className="font-display text-lg font-bold text-white-soft mb-2">Foundation Tier</h3>
              <p className="text-2xl font-bold text-accent mb-4">₹20,000 – ₹35,000 <span className="text-xs text-muted font-normal">/ month</span></p>
              <p className="text-sm text-muted mb-4">Ideal for local service providers, single-location practices, and emerging businesses seeking steady local visibility.</p>
              <ul className="text-xs space-y-2 text-white-soft/80">
                <li>• Local SEO & Google Business Profile</li>
                <li>• Essential social media presence</li>
                <li>• Basic search campaign management</li>
                <li>• Monthly reporting</li>
              </ul>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-accent/40 relative">
              <span className="absolute -top-3 right-6 bg-accent text-white-soft text-[0.65rem] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Most Common</span>
              <h3 className="font-display text-lg font-bold text-white-soft mb-2">Growth Tier</h3>
              <p className="text-2xl font-bold text-accent mb-4">₹40,000 – ₹75,000 <span className="text-xs text-muted font-normal">/ month</span></p>
              <p className="text-sm text-muted mb-4">Built for competitive businesses requiring aggressive lead generation, full SEO development, and multi-channel paid ads.</p>
              <ul className="text-xs space-y-2 text-white-soft/80">
                <li>• Full technical & on-page SEO</li>
                <li>• Multi-channel Google & Meta campaigns</li>
                <li>• High-quality custom social creatives</li>
                <li>• Conversion rate optimization</li>
              </ul>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <h3 className="font-display text-lg font-bold text-white-soft mb-2">Enterprise Scale</h3>
              <p className="text-2xl font-bold text-accent mb-4">₹80,000 – ₹1,20,000+ <span className="text-xs text-muted font-normal">/ month</span></p>
              <p className="text-sm text-muted mb-4">Designed for multi-location firms, regional institutions, and high-volume e-commerce ventures scaling market share.</p>
              <ul className="text-xs space-y-2 text-white-soft/80">
                <li>• National & regional SEO domination</li>
                <li>• Advanced funnel tracking & analytics</li>
                <li>• Extensive creative video & design suite</li>
                <li>• Dedicated strategist & rapid iterations</li>
              </ul>
            </div>
          </div>
          <p className="text-sm text-muted">
            *Please note: Client ad spend budgets (paid directly to Google or Meta) are separate from our agency management retainers.
          </p>
        </section>

        {/* Section 12 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Why One Integrated Team Beats Managing Three Disconnected Vendors
          </h2>
          <p className="mb-4">
            A frequent frustration for business owners across Hyderabad is managing a fragmented web of freelancers and agencies: one developer who built the website two years ago and rarely answers emails; a freelance graphic designer who posts generic social quotes; and an ad specialist who blames poor results on the website.
          </p>
          <p className="mb-4">
            When your website developer, SEO specialist, and paid campaign manager do not communicate, finger-pointing is inevitable. The ad manager claims the landing page does not convert; the developer claims the analytics code is breaking the layout; and the business owner continues paying invoices without accountability.
          </p>
          <p>
            With Digistellar, you work with a single, unified team. When our paid campaign specialist identifies a drop in conversion rates, our developer optimizes the landing page code the same afternoon. When our SEO strategist identifies high-intent keyword opportunities, our design team produces the necessary visual collateral immediately. You have one point of contact, one coordinated strategy, and one accountable standard for success.
          </p>
        </section>

        {/* Section 13: FAQs */}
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

        {/* Section 14: Internal Linking Hub */}
        <section className="pt-8 border-t border-border-soft">
          <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight mb-6 text-white-soft">
            Explore Our Specialized Digital Solutions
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
            Ready to Accelerate Your Brand’s Orbit?
          </h2>
          <p className="text-muted text-base max-w-2xl mx-auto mb-8 leading-relaxed">
            Stop losing qualified enquiries to competitors across Hyderabad. Contact our team today for a transparent assessment of your digital marketing roadmap.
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
              <MessageCircle size={18} /> Message Us on WhatsApp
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
              Send an Enquiry <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
