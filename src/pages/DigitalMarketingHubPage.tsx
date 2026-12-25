import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO.tsx';
import { CheckCircle2, ChevronDown, ChevronUp, ArrowRight, Phone, MessageCircle, Search, Clock, MapPin } from 'lucide-react';

interface PageProps {
  handleMouseEnter?: () => void;
  handleMouseLeave?: () => void;
  openContactModal?: (service?: string) => void;
}

export default function DigitalMarketingHubPage({ handleMouseEnter, handleMouseLeave, openContactModal }: PageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': 'https://digistellar.in/digital-marketing-services#service',
        'name': 'Digital Marketing Services',
        'url': 'https://digistellar.in/digital-marketing-services',
        'description': 'Full-service digital marketing — SEO, Google Ads, social media, websites and branding. One team handling your website, traffic and leads. Serving clients across India and worldwide.',
        'provider': {
          '@id': 'https://digistellar.in/#organization'
        },
        'serviceType': 'Digital Marketing Services',
        'areaServed': [
          { '@type': 'Country', 'name': 'India' },
          { '@type': 'Place', 'name': 'Worldwide (remote)' }
        ]
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://digistellar.in/digital-marketing-services#breadcrumb',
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
            'name': 'Digital Marketing Services',
            'item': 'https://digistellar.in/digital-marketing-services'
          }
        ]
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://digistellar.in/digital-marketing-services#faq',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'How much does digital marketing cost per month?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Most small businesses spend ₹20,000–₹50,000 per month across one or two channels (typically SEO plus Google Ads, or SEO plus social). We don\'t push three channels on a budget that only supports one done well.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Which service should I start with?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'If you need enquiries this week: Google Ads. If you want sustainable enquiries that don\'t stop when you pause spending: SEO. If your customers buy on visual appeal or impulse: Meta ads. We tell you which makes sense on the first call, and we regularly tell people not to do SEO yet if their site isn\'t ready for it.'
            }
          },
          {
            '@type': 'Question',
            'name': 'How long until I see results from digital marketing?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Paid ads produce traffic from day one; profitable conversion usually takes two to four weeks of testing. SEO takes three to six months. Anyone offering quick SEO results is almost certainly doing things that will hurt the site later.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Do you handle everything, or do I need to provide content?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'We handle copy, design, technical work, and campaign setup. We need you for two things: answering technical questions about your business that only you know, and approving work before it goes live. The less you have to write, the better.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Are there long-term contracts?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'No. All retainers are month-to-month after an initial three-month period (which is the minimum time needed to show whether a strategy is working). You can pause or cancel with 30 days\' notice.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Do you work with businesses outside India?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Yes. All work is delivered remotely and we manage campaigns for clients across India and internationally.'
            }
          }
        ]
      }
    ]
  };

  const otherServices = [
    { name: 'SEO Services', path: '/seo-services', desc: 'Technical, on-page & organic search rankings that generate sustainable enquiries.' },
    { name: 'Website Design & Development', path: '/website-design-and-development', desc: 'Fast, conversion-focused websites engineered to turn traffic into paying clients.' },
    { name: 'Social Media Marketing', path: '/social-media-marketing', desc: 'Organic community building and short-form video that builds authentic customer loyalty.' },
    { name: 'Google Ads Management', path: '/google-ads-management', desc: 'Precision pay-per-click campaigns targeting high-intent commercial searches.' },
    { name: 'Branding & Logo Design', path: '/branding-and-logo-design', desc: 'Distinctive visual identities and brand guidelines that make your business memorable.' }
  ];

  const cityLinks = [
    { name: 'Hyderabad (Office)', path: '/digital-marketing-services-in-hyderabad' },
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
    <main className="pg pg-blue">
      <SEO
        title="Digital Marketing Services | SEO, Ads & Social | Digistellar"
        description="Full-service digital marketing — SEO, Google Ads, social media, websites and branding. One team handling your website, traffic and leads. Serving clients across India and worldwide."
        canonical="https://digistellar.in/digital-marketing-services"
        schema={schema}
      />

      {/* Header & Meta Info */}
      <header className="pg-hero">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2 text-base text-muted">
            <Clock size={14} />
            <span>Last updated: September 2026</span>
          </div>
        </div>

        <h1 className="pg-title">
          Digital Marketing Services
        </h1>

        {/* 40-60 Word Direct Answer Block */}
        <div className="pg-lead">
          <p className="text-base sm:text-lg text-white-soft leading-relaxed font-normal">
            Digital marketing services encompass search engine optimization, paid search advertising, social media management, conversion-focused web design, and branding. At Digistellar, we integrate these channels under one accountable team so your website, inbound traffic, and sales pipeline work in unison, serving ambitious businesses across India and internationally.
          </p>
        </div>
      </header>

      {/* SECTION 1: What digital marketing actually does for a business */}
      <section className="pg-section pg-split">
        <h2 className="pg-h2">
          What Digital Marketing Actually Does for a Business
        </h2>
        <div className="space-y-4 text-muted text-base sm:text-[1.05rem] leading-relaxed max-w-4xl">
          <p>
            At its core, digital marketing is not about generating cosmetic likes, collecting vanity followers, or maintaining empty publishing schedules. For a commercial enterprise, digital marketing exists to solve one fundamental commercial challenge: connecting a business with qualified buyers at the exact moment they are actively seeking a solution. When executed strategically, it constructs an automated, predictable acquisition pipeline that reduces dependence on word-of-mouth referrals and unpredictable outbound prospecting.
          </p>
          <p>
            Many businesses struggle because their digital presence is fractured. They hire one web designer to build a site, another freelancer to run Google Ads, an independent consultant for SEO, and a social media coordinator for daily posts. When leads dry up or ad spend produces no revenue, each vendor blames the other. The web developer blames the ad copy, the ad manager blames the landing page conversion rate, and the SEO specialist demands another six months of patience.
          </p>
          <p>
            Our integrated approach eliminates this operational fragmentation. By uniting technical web engineering, high-intent search positioning, paid media acquisition, and corporate brand positioning under a single accountable roadmap, every rupee invested reinforces your customer acquisition engine.
          </p>
        </div>
      </section>

      {/* SECTION 2: Our six services explained */}
      <section className="pg-section">
        <h2 className="pg-h2">
          Our Six Core Digital Marketing Disciplines
        </h2>
        <p className="text-muted text-base leading-relaxed mb-8 max-w-4xl">
          Rather than selling cookie-cutter retainers, we assemble these six specialized capabilities into a coordinated growth engine tailored to your market maturity, unit economics, and growth velocity:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="pg-card">
            <h3 className="pg-h3">SEO & Organic Growth</h3>
            <p className="text-base text-muted leading-relaxed">
              Technical site audits, commercial keyword targeting, Core Web Vitals optimization, and high-authority link acquisition to secure compounding rankings on Google.
            </p>
          </div>

          <div className="pg-card">
            <h3 className="pg-h3">Paid Advertising (PPC)</h3>
            <p className="text-base text-muted leading-relaxed">
              High-intent Google Search campaigns, Meta performance ads, and remarketing funnels engineered with negative keywords to capture active buyers immediately.
            </p>
          </div>

          <div className="pg-card">
            <h3 className="pg-h3">Social Media Management</h3>
            <p className="text-base text-muted leading-relaxed">
              Strategic content calendars, short-form video reels, B2B LinkedIn thought leadership, and active community engagement that builds genuine commercial trust.
            </p>
          </div>

          <div className="pg-card">
            <h3 className="pg-h3">Website Design & Development</h3>
            <p className="text-base text-muted leading-relaxed">
              Sub-second loading, mobile-responsive websites engineered with clean semantic architecture, pre-configured for search indexing and high lead conversion rates.
            </p>
          </div>

          <div className="pg-card">
            <h3 className="pg-h3">Brand Identity & Design</h3>
            <p className="text-base text-muted leading-relaxed">
              Memorable corporate logos, typography systems, comprehensive brand style guidelines, and marketing collateral that command premium pricing in your niche.
            </p>
          </div>

          <div className="pg-card">
            <h3 className="pg-h3">Content Marketing</h3>
            <p className="text-base text-muted leading-relaxed">
              Deep, authoritative service pages, case studies, conversion copywriting, and comparison guides that answer complex buyer questions and accelerate sales cycles.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: Deep Dive into SEO & Organic Growth */}
      <section className="pg-section pg-split">
        <h2 className="pg-h2">
          SEO and Organic Search Authority
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            Search Engine Optimization is the only marketing channel where your return on investment accelerates over time while your incremental cost remains flat. When a prospective client searches for a solution on Google, organic search results receive the majority of consumer clicks because modern buyers instinctively recognize the authenticity of organic rankings over paid sponsored slots.
          </p>
          <p>
            Our SEO methodology avoids short-lived gimmicks and algorithm vulnerability. We focus on rigorous technical optimization (ensuring Googlebot can crawl, render, and index your architecture effortlessly), deep search intent mapping (aligning your content with commercial queries), and genuine link acquisition from established industry resources.
          </p>
        </div>
      </section>

      {/* SECTION 4: Paid Advertising (PPC) */}
      <section className="pg-section pg-split">
        <h2 className="pg-h2">
          Paid Advertising: Google Ads and Meta Media Buying
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            While organic search builds long-term market equity, paid advertising provides an immediate demand-capture valve. The distinction between profitable paid advertising and wasteful budget dissipation lies entirely in keyword granularity and conversion tracking precision.
          </p>
          <p>
            We structure Google Ads campaigns utilizing exact and phrase match segmentation, rigorous negative keyword libraries, and dedicated high-converting landing pages. By removing wasteful clicks and optimizing Quality Scores, your cost-per-acquisition decreases while enquiry intent increases.
          </p>
        </div>
      </section>

      {/* SECTION 5: Social Media Management */}
      <section className="pg-section pg-split">
        <h2 className="pg-h2">
          Social Media Management That Drives Revenue
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            Many brands post endlessly on social platforms without ever attributing a single closed sale to their social channels. We treat social media as an active trust incubator. For consumer and service brands, this means producing high-retention short-form video (Instagram Reels and YouTube Shorts) that showcases real customer outcomes, team expertise, and product excellence.
          </p>
          <p>
            For B2B enterprises, we orchestrate LinkedIn executive positioning, publishing data-driven perspectives and actionable frameworks that position founders and company leadership in front of decision-makers.
          </p>
        </div>
      </section>

      {/* SECTION 6: Website Design and Development */}
      <section className="pg-section pg-split">
        <h2 className="pg-h2">
          Website Design and Development as Your Sales Engine
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            Your website is the destination where every marketing initiative either converts into revenue or fails completely. A slow, cluttered, or confusing website leaks qualified prospects regardless of how much you spend on advertising or how high your SEO rankings climb.
          </p>
          <p>
            We build modern, ultra-fast websites engineered on clean frontend architectures. Every page features frictionless mobile navigation, sub-second load times, instant click-to-WhatsApp and call triggers, and structured JSON-LD schemas that search engines reward.
          </p>
        </div>
      </section>

      {/* MID-PAGE CTA */}
      <section className="pg-cta pg-cta-ink">
        <div className="relative z-10 max-w-3xl">
          <h3 className="pg-h3">
            Ready to Build a Predictable Marketing Engine?
          </h3>
          <p className="text-muted text-base sm:text-lg mb-8 leading-relaxed">
            Speak directly with our senior marketing strategists. We will analyze your website, review your competitive landscape, and provide an actionable growth blueprint with zero sales pressure.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://wa.me/917684865330"
              target="_blank"
              rel="noopener noreferrer"
              className="pg-btn pg-btn-solid"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
            <a
              href="tel:+919951112341"
              className="pg-btn pg-btn-line"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <Phone size={18} /> Call +91 99511 12341
            </a>
            <button
              onClick={() => openContactModal?.('Digital Marketing Services')}
              className="text-base text-muted hover:text-white-soft underline ml-2"
            >
              Or request a callback
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 7: Brand Identity and Design */}
      <section className="pg-section pg-split">
        <h2 className="pg-h2">
          Brand Identity and Strategic Visual Systems
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            Branding is the subconscious shortcut your market takes when evaluating your credibility. An amateur visual identity forces your sales team to overcome unnecessary resistance and encourages prospective clients to negotiate down your pricing.
          </p>
          <p>
            We design complete visual identity systems: vector logo marks, color harmony palettes, typographic scales, packaging formats, and corporate brand guidelines manuals that communicate institutional permanence and trustworthiness across every physical and digital touchpoint.
          </p>
        </div>
      </section>

      {/* SECTION 8: Content Marketing */}
      <section className="pg-section pg-split">
        <h2 className="pg-h2">
          Content Marketing That Answers Critical Buyer Objections
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            Generic blog posts written solely for word count contribute nothing to enterprise revenue. High-converting content marketing targets the exact questions, comparisons, and anxieties that occur during the final stages of the commercial decision-making cycle.
          </p>
          <p>
            We author detailed pricing breakdowns, vendor comparison frameworks, technical implementation guides, and customer case studies that empower your buyers to validate your capabilities before scheduling their initial consultation.
          </p>
        </div>
      </section>

      {/* SECTION 9: How We Work Process */}
      <section className="pg-section pg-split">
        <h2 className="pg-h2">
          How We Work: Discovery, Strategy, Execution, and Optimization
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="pg-card">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-8 shrink-0 rounded-full bg-accent text-white font-bold text-base flex items-center justify-center">1</span>
              <h3 className="pg-h3">Discovery & Audit</h3>
            </div>
            <p className="text-base text-muted leading-relaxed">
              We dissect your existing digital footprint, historical conversion rates, keyword rankings, customer personas, and competitors to locate commercial growth leaks.
            </p>
          </div>

          <div className="pg-card">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-8 shrink-0 rounded-full bg-accent text-white font-bold text-base flex items-center justify-center">2</span>
              <h3 className="pg-h3">Strategic Architecture</h3>
            </div>
            <p className="text-base text-muted leading-relaxed">
              We define precise channel priorities, sprint milestones, content roadmaps, and tracking mechanisms mapped strictly to customer acquisition goals.
            </p>
          </div>

          <div className="pg-card">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-8 shrink-0 rounded-full bg-accent text-white font-bold text-base flex items-center justify-center">3</span>
              <h3 className="pg-h3">Execution Sprints</h3>
            </div>
            <p className="text-base text-muted leading-relaxed">
              Our specialists develop conversion landing pages, launch paid ad funnels, publish authoritative technical content, and manage ongoing community engagement.
            </p>
          </div>

          <div className="pg-card">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-8 shrink-0 rounded-full bg-accent text-white font-bold text-base flex items-center justify-center">4</span>
              <h3 className="pg-h3">Continuous Optimization</h3>
            </div>
            <p className="text-base text-muted leading-relaxed">
              Through rigorous A/B ad creative testing, keyword bid refining, landing page CRO, and monthly strategy reviews, your cost per lead declines continuously.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 10: Who We Work With */}
      <section className="pg-section pg-split">
        <h2 className="pg-h2">
          Who We Work With: High-Intent Industries and Growth Brands
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            Digistellar partners with ambitious businesses across diverse commercial sectors where customer lifetime value justifies strategic marketing investment:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {[
              'Healthcare clinics, diagnostic centers & multi-specialty hospitals',
              'Real estate developers, luxury villa projects & commercial brokers',
              'B2B manufacturing, engineering firms & industrial suppliers',
              'Technology startups, SaaS products & professional service firms',
              'Education institutes, coaching academies & test-prep centers',
              'E-commerce brands & premium retail businesses'
            ].map((sector, i) => (
              <li key={i} className="pg-card flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-accent shrink-0 mt-0.5" />
                <span>{sector}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SECTION 11: Comparison Table - In-House vs Freelancer vs Agency */}
      <section className="pg-section">
        <h2 className="pg-h2">
          In-House Team vs Freelancer vs Agency: A Practical Comparison
        </h2>
        <p className="text-muted text-base leading-relaxed mb-8 max-w-4xl">
          When scaling your digital presence, choosing the appropriate resource model directly dictates your overhead, execution velocity, and long-term risk:
        </p>

        <div className="pg-table">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-white-soft text-base font-bold text-muted">
                <th className="p-4 sm:p-5">Dimension</th>
                <th className="p-4 sm:p-5">In-House Team</th>
                <th className="p-4 sm:p-5">Freelancers</th>
                <th className="p-4 sm:p-5 text-accent">Digistellar (Agency)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-soft/60 text-base text-muted">
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-white-soft">Monthly Overhead</td>
                <td className="p-4 sm:p-5">₹1,50,000 – ₹3,50,000+ (Salaries, ESI, PF, SaaS tools)</td>
                <td className="p-4 sm:p-5">₹15,000 – ₹40,000 per person (Fractured across 3–4 roles)</td>
                <td className="p-4 sm:p-5 text-white-soft font-medium">₹20,000 – ₹80,000 flat retainer (All-inclusive expertise)</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-white-soft">Skill Breadth</td>
                <td className="p-4 sm:p-5">Limited to the 1–2 individuals hired (often generalists)</td>
                <td className="p-4 sm:p-5">Narrow single-skill focus; lacks cohesive integration</td>
                <td className="p-4 sm:p-5 text-white-soft font-medium">Full multidisciplinary team (SEO, PPC, Design, Tech, Copy)</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-white-soft">Management Burden</td>
                <td className="p-4 sm:p-5">High (Recruiting, daily supervision, performance reviews)</td>
                <td className="p-4 sm:p-5">Very High (Chasing deadlines, coordinating across individuals)</td>
                <td className="p-4 sm:p-5 text-white-soft font-medium">Zero internal overhead (Single accountable point of contact)</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-white-soft">Tooling & Software</td>
                <td className="p-4 sm:p-5">Must buy expensive licenses (Ahrefs, Semrush, Hotjar)</td>
                <td className="p-4 sm:p-5">Often uses free tiers or lacks enterprise analytics</td>
                <td className="p-4 sm:p-5 text-white-soft font-medium">Enterprise intelligence tools included in retainer</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-white-soft">Accountability</td>
                <td className="p-4 sm:p-5">High employee retention risk; knowledge loss if they quit</td>
                <td className="p-4 sm:p-5">Unreliable; can abandon projects mid-stream</td>
                <td className="p-4 sm:p-5 text-white-soft font-medium">Direct founder oversight & contractual SLA delivery</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* SECTION 12: Where We Work (Remote & National Reach) */}
      <section className="pg-section pg-split">
        <h2 className="pg-h2">
          Where We Work: Serving Clients Across India and Worldwide
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            Digistellar is headquartered in Hyderabad, Telangana, where our strategic leadership and technical operations are based. However, modern digital marketing is fundamentally location-free. Our collaborative workflows, cloud project boards, video consultations, and real-time reporting enable us to deliver seamless results for clients regardless of their geographical coordinates.
          </p>
          <p>
            We actively manage campaigns and develop digital platforms for businesses throughout India's major commercial and industrial hubs:
          </p>
          <div className="flex flex-wrap gap-2.5 pt-2">
            {cityLinks.map((city, idx) => (
              <Link
                key={idx}
                to={city.path}
                className="pg-chip"
              >
                <MapPin size={12} className="text-accent" />
                {city.name}
              </Link>
            ))}
          </div>
          <p className="pt-2 text-base">
            Additionally, we serve international clients across North America, Europe, the Middle East, and the Asia-Pacific region who seek high-caliber strategic execution and responsive turnaround.
          </p>
        </div>
      </section>

      {/* SECTION 13: What it costs */}
      <section className="pg-section">
        <h2 className="pg-h2">
          What Digital Marketing Services Cost
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            Transparent pricing is a core tenet of our client partnerships. We avoid hidden management markups and artificial tiers:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            <div className="pg-card">
              <h3 className="pg-h3">Local Growth Engine</h3>
              <p className="text-2xl font-extrabold text-accent mb-3">₹20,000 – ₹35,000<span className="text-base text-muted font-normal"> /mo</span></p>
              <p className="text-base text-muted leading-relaxed mb-4">
                Designed for single-location businesses needing strong local Google Map rankings, Google Business Profile management, and starter social content.
              </p>
              <ul className="text-base text-muted space-y-2">
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Local SEO & Map 3-Pack</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Google Business Profile</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Bi-weekly Social Posts</li>
              </ul>
            </div>

            <div className="pg-card pg-card-pick relative">
              <div className="pg-flag">
                Most Popular
              </div>
              <h3 className="pg-h3">Multi-Channel Scale</h3>
              <p className="text-2xl font-extrabold text-accent mb-3">₹45,000 – ₹80,000<span className="text-base text-muted font-normal"> /mo</span></p>
              <p className="text-base text-muted leading-relaxed mb-4">
                Full-funnel customer acquisition combining technical SEO, Google Ads management, paid social ads, and weekly short-form video production.
              </p>
              <ul className="text-base text-muted space-y-2">
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Comprehensive SEO Sprints</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Google & Meta Ads Management</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Weekly Video Reels & SMM</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Landing Page Optimization</li>
              </ul>
            </div>

            <div className="pg-card">
              <h3 className="pg-h3">Market Leader</h3>
              <p className="text-2xl font-extrabold text-accent mb-3">₹1,00,000+<span className="text-base text-muted font-normal"> /mo</span></p>
              <p className="text-base text-muted leading-relaxed mb-4">
                Enterprise omnichannel domination for rapid-growth companies requiring daily multi-platform campaigns, custom web engineering, and dedicated strategists.
              </p>
              <ul className="text-base text-muted space-y-2">
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Omnichannel Ad Management</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> High-Volume Video Production</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Dedicated Account Lead</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 14: Frequently Asked Questions */}
      <section className="pg-section">
        <h2 className="pg-h2">
          Frequently Asked Questions About Digital Marketing Services
        </h2>
        <div className="space-y-4 max-w-4xl">
          {[
            {
              q: 'How much does digital marketing cost per month?',
              a: 'Most small businesses spend ₹20,000–₹50,000 per month across one or two channels (typically SEO plus Google Ads, or SEO plus social). We don\'t push three channels on a budget that only supports one done well.',
              link: { text: 'See our retainers on our pricing page.', to: '/pricing' }
            },
            {
              q: 'Which service should I start with?',
              a: 'If you need enquiries this week: Google Ads. If you want sustainable enquiries that don\'t stop when you pause spending: SEO. If your customers buy on visual appeal or impulse: Meta ads. We tell you which makes sense on the first call, and we regularly tell people not to do SEO yet if their site isn\'t ready for it.'
            },
            {
              q: 'How long until I see results from digital marketing?',
              a: 'Paid ads produce traffic from day one; profitable conversion usually takes two to four weeks of testing. SEO takes three to six months. Anyone offering quick SEO results is almost certainly doing things that will hurt the site later.'
            },
            {
              q: 'Do you handle everything, or do I need to provide content?',
              a: 'We handle copy, design, technical work, and campaign setup. We need you for two things: answering technical questions about your business that only you know, and approving work before it goes live. The less you have to write, the better.'
            },
            {
              q: 'Are there long-term contracts?',
              a: 'No. All retainers are month-to-month after an initial three-month period (which is the minimum time needed to show whether a strategy is working). You can pause or cancel with 30 days\' notice.'
            },
            {
              q: 'Do you work with businesses outside India?',
              a: 'Yes. All work is delivered remotely and we manage campaigns for clients across India and internationally.'
            }
          ].map((faq, i) => (
            <div
              key={i}
              className="pg-faq"
            >
              <button
                type="button"
                onClick={() => toggleFaq(i)}
                className="pg-faq-q"
              >
                <span className="text-base sm:text-lg">{faq.q}</span>
                {openFaq === i ? <ChevronUp size={18} className="text-accent shrink-0" /> : <ChevronDown size={18} className="text-muted shrink-0" />}
              </button>
              {openFaq === i && (
                <div className="pg-faq-a">
                  <p>{faq.a}</p>
                  {faq.link && (
                    <div className="mt-3">
                      <Link to={faq.link.to} className="text-accent hover:underline font-semibold inline-flex items-center gap-1 text-base">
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

        {/* Digital Marketing Case Studies Linkage */}
        <div className="pg-card mt-8 max-w-4xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-base font-semibold text-white-soft">
              See how our digital solutions drove growth for <Link to="/portfolio/cravio-food-delivery-platform" className="text-accent hover:underline">Quick Bite Multi-City Platform</Link> and <Link to="/portfolio/reymedic" className="text-accent hover:underline">Reymedic Healthcare</Link>.
            </div>
          </div>
          <Link
            to="/portfolio"
            className="pg-btn pg-btn-line shrink-0"
          >
            Explore Case Studies →
          </Link>
        </div>
      </section>

      {/* Cross-Service Hub Navigation */}
      <section className="pg-section">
        <h3 className="pg-h3">
          Explore Other Core Disciplines
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {otherServices.map((srv, idx) => (
            <Link
              key={idx}
              to={srv.path}
              className="pg-card pg-card-link"
            >
              <h4 className="pg-h3 flex items-center justify-between">
                <span>{srv.name}</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </h4>
              <p className="text-base text-muted leading-relaxed">{srv.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* FINAL END-OF-PAGE CTA */}
      <footer className="pg-cta pg-cta-end text-center">
        <h2 className="pg-h2">
          Build Your Full-Funnel Digital Marketing Engine
        </h2>
        <p className="text-muted text-base sm:text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
          No pushy account managers, no generic packages. Work directly with founder-led digital marketing practitioners focused on real revenue.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="https://wa.me/917684865330"
            target="_blank"
            rel="noopener noreferrer"
            className="pg-btn pg-btn-solid"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <MessageCircle size={18} /> Message Us on WhatsApp (+91 76848 65330)
          </a>
          <a
            href="tel:+919951112341"
            className="pg-btn pg-btn-line"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <Phone size={18} /> Call +91 99511 12341
          </a>
        </div>
        <p className="text-base text-muted mt-6">
          Office in Hyderabad, Telangana • Delivering Remotely Across India & Worldwide
        </p>
      </footer>
    </main>
  );
}
