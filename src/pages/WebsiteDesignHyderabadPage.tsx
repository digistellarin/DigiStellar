import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  CheckCircle2, 
  ArrowRight, 
  Phone, 
  MessageCircle, 
  ChevronDown, 
  ChevronUp, 
  Layout, 
  Smartphone, 
  Zap, 
  Code2, 
  ShieldCheck, 
  Search, 
  RefreshCw, 
  HelpCircle,
  Clock,
  Layers,
  Sparkles,
  Server
} from 'lucide-react';
import SEO from '../components/SEO.tsx';

interface PageProps {
  handleMouseEnter?: () => void;
  handleMouseLeave?: () => void;
  openContactModal?: (service?: string) => void;
}

const faqs = [
  {
    q: 'How much does a website cost in Hyderabad?',
    a: 'At Digistellar, our structured business website packages start from ₹25,000 for high-performance informational corporate websites (typically 5–8 conversion-optimized pages with contact integrations). For custom web applications, advanced service portals, or full-featured e-commerce platforms with payment gateway integrations, pricing generally ranges between ₹45,000 and ₹85,000+. We maintain completely transparent, fixed-scope proposals so there are no surprise billing items or hidden post-launch licensing fees.'
  },
  {
    q: 'How long does it take to build a website?',
    a: 'A standard professional business website typically takes between 2 and 4 weeks from project kickoff to live deployment, assuming brand assets and content approvals proceed on schedule. More comprehensive projects—such as extensive multi-product e-commerce architectures or bespoke interactive web portals—typically require 4 to 8 weeks to allow for thorough UI/UX wireframing, custom engineering, QA cross-browser testing, and security auditing.'
  },
  {
    q: 'Will my website work on mobile phones?',
    a: 'Yes, 100%. Over 75% of web traffic in Hyderabad originates from smartphones. We adopt a strict mobile-first design and development methodology. Every button, image asset, menu drawer, and form element is ergonomically tested on real iOS and Android viewports. Touch targets meet accessibility standards (minimum 44px), typography scales smoothly without horizontal scrolling, and touch interactions feel instantaneous.'
  },
  {
    q: 'Will my website show up on Google?',
    a: 'Every website we build is shipped 100% SEO-ready from day one. This includes clean semantic HTML5 markup, optimized meta titles and descriptions, XML sitemaps, robots.txt directives, structured JSON-LD schema integration, and high Core Web Vitals speed scores. While this gives you the essential technical foundation to be indexed and ranked by Google, competing for top positions on competitive commercial keywords requires ongoing monthly SEO and content development.'
  },
  {
    q: 'Can I update the website myself after launch?',
    a: 'Yes. Depending on your operational requirements, we build on intuitive CMS platforms (such as WordPress, headless CMS setups, or customized administrative panels) that allow your team to easily edit text, publish new blog articles, update portfolio case studies, and manage product listings without writing a line of code. We also provide a recorded video handoff walkthrough and live training session for your staff.'
  }
];

const otherServices = [
  { title: 'Digital Marketing Services in Hyderabad', path: '/digital-marketing-services-in-hyderabad', desc: 'Holistic full-funnel digital marketing combining SEO, paid ads, and brand growth.' },
  { title: 'SEO Services in Hyderabad', path: '/seo-services-in-hyderabad', desc: 'Technical SEO, keyword authority, local search, and link building.' },
  { title: 'Social Media Marketing Hyderabad', path: '/social-media-marketing-hyderabad', desc: 'Community management, creative graphics, and targeted social growth.' },
  { title: 'Google Ads Management Hyderabad', path: '/google-ads-management-hyderabad', desc: 'High-intent search, display remarketing, and lead generation campaigns.' },
  { title: 'Logo Design & Branding Hyderabad', path: '/logo-design-and-branding-hyderabad', desc: 'Distinctive visual identities, logo marks, and corporate brand guidelines.' }
];

export default function WebsiteDesignHyderabadPage({ handleMouseEnter, handleMouseLeave, openContactModal }: PageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const pageSchema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": "https://digistellar.in/website-design-company-in-hyderabad#service",
      "name": "Website Design Company in Hyderabad",
      "url": "https://digistellar.in/website-design-company-in-hyderabad",
      "description": "Website design and development in Hyderabad. Fast, mobile-friendly, SEO-ready websites built to convert visitors into customers. Packages starting from ₹25,000.",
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
      "serviceType": "Web Design and Web Development",
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Website Development Packages",
        "itemListElement": [
          { "@type": "Offer", "name": "Starter Business Website", "price": "25000", "priceCurrency": "INR" },
          { "@type": "Offer", "name": "Growth Corporate Portal", "price": "45000", "priceCurrency": "INR" },
          { "@type": "Offer", "name": "Enterprise E-Commerce Suite", "price": "75000", "priceCurrency": "INR" }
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
          "name": "Website Design Company in Hyderabad",
          "item": "https://digistellar.in/website-design-company-in-hyderabad"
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
        title="Website Design Company in Hyderabad | Digistellar"
        description="Website design and development in Hyderabad. Fast, mobile-friendly, SEO-ready websites built to convert visitors into customers. Packages starting from ₹25,000."
        canonical="https://digistellar.in/website-design-company-in-hyderabad"
        schema={pageSchema}
      />

      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="px-[5vw] max-w-7xl mx-auto py-4 text-xs text-muted flex items-center gap-2">
        <Link to="/" className="hover:text-white-soft transition-colors">Home</Link>
        <span>/</span>
        <Link to="/services" className="hover:text-white-soft transition-colors">Services</Link>
        <span>/</span>
        <span className="text-accent font-medium">Website Design Company in Hyderabad</span>
      </nav>

      {/* Hero Header */}
      <header className="px-[5vw] max-w-6xl mx-auto pt-10 pb-16 text-center md:text-left">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-semibold uppercase tracking-widest mb-6">
          <Layout size={14} /> Modern Web Engineering
        </div>
        <h1 className="font-display text-[clamp(min(2.5rem,8.2vw),5.5vw,4.2rem)] font-extrabold tracking-tight leading-[1.08] mb-6">
          Website Design Company in Hyderabad
        </h1>
        <p className="text-muted text-lg md:text-xl leading-[1.7] max-w-3xl mb-8">
          Fast, mobile-responsive, and conversion-engineered websites built to turn casual visitors into paying customers. From high-growth tech startups in Madhapur to corporate enterprises in Jubilee Hills, we build digital storefronts that command authority.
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
            <MessageCircle size={18} /> Discuss Your Project on WhatsApp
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
            Why Most Business Websites in Hyderabad Fail to Convert
          </h2>
          <p className="mb-4">
            Thousands of businesses across Hyderabad invest in websites every year, yet the vast majority receive almost zero inbound enquiries from them. Why? Because most web design agencies treat websites like digital brochures rather than commercial sales funnels.
          </p>
          <p className="mb-4">
            When a prospective buyer in Hitech City or Banjara Hills lands on your website, you have approximately three seconds to answer three subconscious questions:
          </p>
          <ol className="list-decimal pl-6 space-y-2 mb-4 text-muted">
            <li><strong className="text-white-soft">What exact problem do you solve, and for whom?</strong> (Immediate value proposition above the fold).</li>
            <li><strong className="text-white-soft">Why should I trust you over three competitors I just searched on Google?</strong> (Visual polish, authentic client proof, clear technical credibility).</li>
            <li><strong className="text-white-soft">What is the next frictionless step I should take?</strong> (One-click WhatsApp initiation, simple phone links, or validated contact forms).</li>
          </ol>
          <p>
            When websites are weighed down with generic stock images, bloated WordPress themes that take seven seconds to load on mobile connections, and confusing navigation hierarchies, visitors simply hit the back button and buy from your competitor. At Digistellar, we engineer websites specifically to prevent this bounce and capture the lead.
          </p>
        </section>

        {/* Section 2 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            What Makes Our Websites Different
          </h2>
          <p className="mb-6">
            We do not sell recycled templates or install 45 sluggish third-party plugins that break during security updates. Our approach combines clean UI design with rigorous full-stack web engineering:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <Zap className="text-accent mb-3" size={28} />
              <h3 className="font-display text-xl font-bold mb-2 text-white-soft">Sub-Second Load Times</h3>
              <p className="text-muted text-sm leading-relaxed">
                We optimize image payloads with modern WebP compression, implement aggressive asset caching, and write lightweight CSS to ensure instant loading even on modest 4G mobile networks.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <Smartphone className="text-accent mb-3" size={28} />
              <h3 className="font-display text-xl font-bold mb-2 text-white-soft">Mobile-First Usability</h3>
              <p className="text-muted text-sm leading-relaxed">
                Designed primarily for the handheld experience. Navigation drawers, touch-friendly CTA buttons, and responsive typography deliver an effortless experience on any device.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <Search className="text-accent mb-3" size={28} />
              <h3 className="font-display text-xl font-bold mb-2 text-white-soft">SEO-Ready Architecture</h3>
              <p className="text-muted text-sm leading-relaxed">
                Shipped with semantic HTML5 tags, structured JSON-LD schema markup, dynamic Open Graph social cards, XML sitemaps, and robots.txt directives built right in.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <ShieldCheck className="text-accent mb-3" size={28} />
              <h3 className="font-display text-xl font-bold mb-2 text-white-soft">Enterprise Security & Stability</h3>
              <p className="text-muted text-sm leading-relaxed">
                Free SSL certificate configuration, automated security headers, spam-protected form validation, and reliable hosting deployment pipelines.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Our Website Design Services in Hyderabad
          </h2>
          <p className="mb-6 text-muted">
            Whether you need a sleek corporate web presence or a high-converting digital storefront, we deliver tailored web solutions built to match your operational objectives:
          </p>
          <div className="space-y-4">
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <h3 className="font-display text-xl font-bold text-white-soft mb-2">Corporate & Business Websites</h3>
              <p className="text-muted text-sm leading-relaxed">
                Clean, authoritative web platforms built for B2B enterprises, consulting practices, architecture studios, and corporate service providers in Hyderabad looking to position their leadership and attract high-ticket contracts.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <h3 className="font-display text-xl font-bold text-white-soft mb-2">High-Converting Landing Pages</h3>
              <p className="text-muted text-sm leading-relaxed">
                Single-purpose, distraction-free landing pages engineered for paid Google Ads and Meta campaigns. Built with razor-sharp copywriting, customer objection handlers, and frictionless lead forms.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <h3 className="font-display text-xl font-bold text-white-soft mb-2">E-Commerce Web Development</h3>
              <p className="text-muted text-sm leading-relaxed">
                Secure, intuitive online stores featuring seamless Razorpay/Stripe payment gateway integrations, automated WhatsApp order notifications, inventory tracking, and smooth mobile checkouts.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <h3 className="font-display text-xl font-bold text-white-soft mb-2">Website Redesign & Speed Modernization</h3>
              <p className="text-muted text-sm leading-relaxed">
                If your existing website looks like it was built in 2014 or takes five seconds to open, we execute complete architectural overhauls without losing your established Google search rankings or domain equity.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Design Process Step by Step
          </h2>
          <p className="mb-6">
            We operate through a transparent five-stage delivery roadmap, keeping you informed at every milestone without endless delays:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <span className="text-accent font-mono text-xs font-bold block mb-2">STAGE 01</span>
              <h3 className="font-display text-lg font-bold mb-2 text-white-soft">Discovery & Wireframing</h3>
              <p className="text-muted text-sm leading-relaxed">
                We review your business goals, target demographic across Hyderabad, competitor benchmarks, and map out the exact structural layout of each page before designing visual aesthetics.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <span className="text-accent font-mono text-xs font-bold block mb-2">STAGE 02</span>
              <h3 className="font-display text-lg font-bold mb-2 text-white-soft">Visual UI Design</h3>
              <p className="text-muted text-sm leading-relaxed">
                We establish the typographic scale, color palette, custom iconography, and page mockups in Figma, presenting an interactive prototype for your review and feedback.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <span className="text-accent font-mono text-xs font-bold block mb-2">STAGE 03</span>
              <h3 className="font-display text-lg font-bold mb-2 text-white-soft">Full-Stack Code Development</h3>
              <p className="text-muted text-sm leading-relaxed">
                Our engineering team translates approved designs into clean, responsive, modular code. We implement contact form routing, database connections, and third-party integrations.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <span className="text-accent font-mono text-xs font-bold block mb-2">STAGE 04</span>
              <h3 className="font-display text-lg font-bold mb-2 text-white-soft">QA, Speed & SEO Audit</h3>
              <p className="text-muted text-sm leading-relaxed">
                We test across Safari, Chrome, Firefox, iOS, and Android. We audit 404 links, test form delivery, configure JSON-LD schemas, and verify Core Web Vitals performance.
              </p>
            </div>
          </div>
        </section>

        {/* Mid-Page CTA */}
        <div className="bg-gradient-to-r from-bg-secondary via-bg-tertiary to-bg-secondary border border-border-soft p-8 md:p-10 rounded-3xl text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-accent text-xs font-bold uppercase tracking-wider mb-2">Get a Fast, Custom Quote</p>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-white-soft">Looking to build or redesign your website?</h3>
            <p className="text-muted text-sm mt-1 max-w-xl">Tell us about your requirements. We will provide an exact timeline and transparent pricing proposal within 24 hours.</p>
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

        {/* Section 5 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Technology Stack We Use
          </h2>
          <p className="mb-4">
            We build websites with modern, battle-tested technologies selected specifically for speed, maintainability, and scalability:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
            <div className="p-5 rounded-2xl bg-bg-secondary border border-border-soft">
              <h3 className="font-bold text-white-soft mb-1 text-base">Modern Web Frameworks</h3>
              <p className="text-muted text-xs leading-relaxed">
                React, Next.js, Vite, and TypeScript for lightning-fast single-page web experiences and custom portals.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-bg-secondary border border-border-soft">
              <h3 className="font-bold text-white-soft mb-1 text-base">Content Management Systems</h3>
              <p className="text-muted text-xs leading-relaxed">
                Headless CMS architectures or clean, hardened WordPress setups engineered for effortless staff management.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-bg-secondary border border-border-soft">
              <h3 className="font-bold text-white-soft mb-1 text-base">Cloud Edge Hosting</h3>
              <p className="text-muted text-xs leading-relaxed">
                Vercel, AWS CloudFront, and Cloudflare CDN delivering sub-second TTFB (Time to First Byte) worldwide.
              </p>
            </div>
          </div>
        </section>

        {/* Section 6 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Mobile-First and Speed Optimization
          </h2>
          <p className="mb-4">
            Google uses mobile-first indexing exclusively. This means Google evaluates the mobile version of your site—not your desktop version—to determine your search rankings.
          </p>
          <p className="mb-4">
            If your website contains large uncompressed PNG files, layout shifts that cause buttons to jump when the page loads, or render-blocking scripts, Google actively demotes your visibility. Every website built by Digistellar undergoes rigorous Lighthouse speed audits to hit green performance scores across mobile and desktop.
          </p>
        </section>

        {/* Section 7 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            SEO-Ready from Day One
          </h2>
          <p className="mb-4">
            Many business owners hire a web designer to create a site, only to be told months later by an SEO agency that the site needs to be completely rebuilt because it lacks crawlable structure.
          </p>
          <p className="mb-4">
            With Digistellar, you never face this scenario. Because we are a full-service digital marketing agency, our SEO strategists participate directly in the web design process. We architect URL hierarchies, ensure all canonicals are defined, generate clean XML sitemaps, embed structured Schema.org JSON-LD data, and ensure every heading tag follows strict semantic order before your website goes live.
          </p>
        </section>

        {/* Section 8 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Website Packages and Pricing in Hyderabad
          </h2>
          <p className="mb-6">
            We provide clear, fixed-scope investment packages designed to match your company’s growth stage:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <h3 className="font-display text-lg font-bold text-white-soft mb-2">Starter Business</h3>
              <p className="text-2xl font-bold text-accent mb-3">₹25,000</p>
              <p className="text-xs text-muted mb-4">Ideal for local service firms, professional clinics, and consultants needing a clean, trustworthy digital footprint.</p>
              <ul className="text-xs space-y-2 text-white-soft/80">
                <li>• Up to 6 custom pages</li>
                <li>• 100% Mobile-responsive UI</li>
                <li>• WhatsApp & Contact Form routing</li>
                <li>• Basic on-page SEO setup</li>
                <li>• Turnaround: 2–3 weeks</li>
              </ul>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-accent/40 relative">
              <span className="absolute -top-3 right-6 bg-accent text-white-soft text-[0.65rem] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Most Popular</span>
              <h3 className="font-display text-lg font-bold text-white-soft mb-2">Growth Corporate</h3>
              <p className="text-2xl font-bold text-accent mb-3">₹45,000 – ₹60,000</p>
              <p className="text-xs text-muted mb-4">Designed for competitive commercial enterprises, B2B technology providers, and growing multi-service agencies.</p>
              <ul className="text-xs space-y-2 text-white-soft/80">
                <li>• Up to 12 bespoke pages</li>
                <li>• CMS blog / resources integration</li>
                <li>• Full Schema.org JSON-LD architecture</li>
                <li>• Advanced speed optimization</li>
                <li>• Turnaround: 3–4 weeks</li>
              </ul>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <h3 className="font-display text-lg font-bold text-white-soft mb-2">Custom E-Commerce</h3>
              <p className="text-2xl font-bold text-accent mb-3">₹65,000 – ₹95,000+</p>
              <p className="text-xs text-muted mb-4">For retailers, direct-to-consumer brands, and custom portals requiring transaction processing and customer accounts.</p>
              <ul className="text-xs space-y-2 text-white-soft/80">
                <li>• Complete product catalog architecture</li>
                <li>• Razorpay / Stripe payment gateway</li>
                <li>• Automated invoice & order alerts</li>
                <li>• Security hardened checkout funnel</li>
                <li>• Turnaround: 4–6 weeks</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 9 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Who We Build Websites For Across Hyderabad
          </h2>
          <p className="mb-4">
            Our client roster spans ambitious commercial organizations across key Hyderabad economic zones:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 my-6 text-center text-xs font-medium">
            {['Hitech City Tech Firms', 'Madhapur Startups', 'Gachibowli B2B Services', 'Jubilee Hills Boutiques', 'Banjara Hills Clinics', 'Kukatpally Retailers', 'Secunderabad Distributors', 'Begumpet Consultants'].map((locality, i) => (
              <div key={i} className="p-3 rounded-lg bg-bg-secondary border border-border-soft text-white-soft/80">
                {locality}
              </div>
            ))}
          </div>
          <p className="text-muted text-sm">
            Whether you operate in industrial Patancheru, institutional Ameerpet, or the IT corridor of Kondapur, we engineer websites that reflect the expectations of your target buyers.
          </p>
        </section>

        {/* Section 10 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Website Maintenance, Security & Support
          </h2>
          <p className="mb-4">
            A website is not a static printed billboard; it is an active software application. Without regular security patch updates, plugin management, and database optimizations, websites can become vulnerable to malware, broken contact forms, or hosting downtime.
          </p>
          <p className="mb-4">
            We offer ongoing monthly maintenance and support retainers that include:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted text-sm">
            <li>Weekly automated cloud backups stored on off-site servers.</li>
            <li>Core software, framework, and security patch updates.</li>
            <li>Uptime monitoring with immediate incident response.</li>
            <li>Dedicated content update hours for new staff additions, banners, or service updates.</li>
          </ul>
        </section>

        {/* Section 11 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Why Work with Digistellar Over a Freelancer
          </h2>
          <p className="mb-4">
            Hiring an unverified freelancer frequently leads to abandoned code, missed deadlines, and sudden disappearance when technical issues emerge post-launch. Conversely, large traditional IT software consultancies often charge inflated enterprise fees for slow, bloated delivery.
          </p>
          <p className="mb-4">
            Digistellar gives you the best of both worlds: the agility, direct communication, and reasonable pricing of a modern creative studio, paired with the reliability, contract guarantees, and multi-disciplinary talent of an established digital agency.
          </p>
        </section>

        {/* Section 12: FAQs */}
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
            Build a Website That Actually Sells
          </h2>
          <p className="text-muted text-base max-w-2xl mx-auto mb-8 leading-relaxed">
            Upgrade your company’s online presence with a fast, modern website engineered to turn traffic into qualified client leads. Contact our team in Hyderabad today.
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
              Request a Custom Quote <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
