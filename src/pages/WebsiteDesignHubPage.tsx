import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO.tsx';
import { CheckCircle2, ChevronDown, ChevronUp, ArrowRight, Phone, MessageCircle, Clock, MapPin, Server, ExternalLink } from 'lucide-react';

interface PageProps {
  handleMouseEnter?: () => void;
  handleMouseLeave?: () => void;
  openContactModal?: (service?: string) => void;
}

export default function WebsiteDesignHubPage({ handleMouseEnter, handleMouseLeave, openContactModal }: PageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': 'https://digistellar.in/website-design-and-development#service',
        'name': 'Website Design and Development Services',
        'url': 'https://digistellar.in/website-design-and-development',
        'description': 'Fast, mobile-friendly, SEO-ready websites built to convert visitors into customers. Business sites, e-commerce and redesigns. Packages from ₹7,000. Clients across India and worldwide.',
        'provider': {
          '@id': 'https://digistellar.in/#organization'
        },
        'serviceType': 'Web Design and Development',
        'areaServed': [
          { '@type': 'Country', 'name': 'India' },
          { '@type': 'Place', 'name': 'Worldwide (remote)' }
        ]
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://digistellar.in/website-design-and-development#breadcrumb',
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
            'name': 'Website Design and Development Services',
            'item': 'https://digistellar.in/website-design-and-development'
          }
        ]
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://digistellar.in/website-design-and-development#faq',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'How much does a website cost?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'A starter site of one page, or up to 4 static pages, costs ₹7,000–₹10,000. A 5–8 page small business site costs ₹15,000–₹25,000. A 10–15 page site you can edit yourself costs ₹35,000–₹55,000. Online stores start at ₹50,000, web apps at ₹1,00,000 and mobile apps at ₹1,50,000. The variables are page count, whether you need to edit it yourself, and whether content is ready.'
            }
          },
          {
            '@type': 'Question',
            'name': 'How long does it take to build a website?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Two to four weeks for a standard business site, assuming content is available. E-commerce and custom applications take longer. The single biggest cause of delay is waiting on content and photos, so we ask for those early.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Will my website work properly on mobile?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Yes — every site is built mobile-first. Most Indian web traffic is mobile, so we design for the phone screen first and scale up, rather than shrinking a desktop layout and hoping.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Do you provide hosting and maintenance?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Yes. Monthly maintenance covers updates, backups, security and small changes. Hosting is quoted separately and you own the account.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Can you redesign my existing website?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Yes, including migration from WordPress, Wix, Shopify or a custom build. We can usually keep your existing content and search rankings through the move, which is the part most rebuilds get wrong.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Will my website be found on Google?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'It will be built so it can be. Every site ships with proper meta tags, structured data, a sitemap, and server-readable content. Ranking then depends on ongoing SEO work — but you will not start from a site search engines cannot read, which is more common than it should be.'
            }
          }
        ]
      }
    ]
  };

  const otherServices = [
    { name: 'SEO Services', path: '/seo-services', desc: 'Ensure your newly designed website ranks on page 1 of Google for commercial searches.' },
    { name: 'Google Ads Management', path: '/google-ads-management', desc: 'Direct immediate high-intent traffic to your new conversion landing pages.' },
    { name: 'Digital Marketing Services', path: '/digital-marketing-services', desc: 'Full-spectrum inbound acquisition to keep your website generating enquiries.' },
    { name: 'Branding & Logo Design', path: '/branding-and-logo-design', desc: 'Develop a cohesive corporate identity to elevate your web aesthetic.' },
    { name: 'Social Media Marketing', path: '/social-media-marketing', desc: 'Drive qualified social traffic and build genuine brand authority.' }
  ];

  const cityLinks = [
    { name: 'Hyderabad', path: '/website-design-company-in-hyderabad' },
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
    <main className="pg pg-sun">
      <SEO
        title="Website Design & Development Services | Digistellar"
        description="Fast, mobile-friendly, SEO-ready websites built to convert visitors into customers. Business sites, e-commerce and redesigns. Packages from ₹7,000. Clients across India and worldwide."
        canonical="https://digistellar.in/website-design-and-development"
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
          Website Design and Development Services
        </h1>

        {/* 40-60 Word Direct Answer Block */}
        <div className="pg-lead">
          <p className="text-base sm:text-lg text-white-soft leading-relaxed font-normal">
            Website design and development services involve creating responsive, fast-loading, and conversion-optimized websites engineered to turn casual visitors into paying customers. At Digistellar, we build SEO-ready corporate websites, e-commerce stores, and custom web applications that combine modern aesthetic design with robust technical architecture, serving clients across India and worldwide.
          </p>
        </div>
      </header>

      {/* SECTION 1: Websites that do more than look good */}
      <section className="pg-section pg-split">
        <h2 className="pg-h2">
          Websites That Do More Than Look Good: Building Conversion Engines
        </h2>
        <div className="space-y-4 text-muted text-base sm:text-[1.05rem] leading-relaxed max-w-4xl">
          <p>
            An attractive website that generates zero commercial enquiries is an expensive vanity project, not a business asset. In the modern digital landscape, user attention is fleeting. Research indicates that visitors form an opinion regarding a website's credibility within 50 milliseconds of landing on a page. If your site is sluggish, cluttered with confusing menus, or buried under generic corporate jargon, prospects immediately hit the back button and visit your competitor.
          </p>
          <p>
            At Digistellar, we design websites with a single strategic imperative: clear conversion pathways. We consider user navigation friction, typographic hierarchy, responsive viewport behavior, and psychological proof points. Every layout decision, call-to-action button, and content block is engineered to guide qualified visitors toward making an enquiry, booking a consultation, or completing an order.
          </p>
        </div>
      </section>

      {/* SECTION 2: What is included in every website */}
      <section className="pg-section">
        <h2 className="pg-h2">
          What Is Included in Every Website We Build
        </h2>
        <p className="text-muted text-base leading-relaxed mb-8 max-w-4xl">
          We believe in complete, production-ready deliverables. Every website project delivered by Digistellar includes the following technical standards by default:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="pg-card">
            <h3 className="pg-h3">100% Mobile Responsive</h3>
            <p className="text-base text-muted leading-relaxed">
              Tailored viewport layouts specifically optimized for mobile phones, tablets, laptops, and ultra-wide desktop monitors.
            </p>
          </div>

          <div className="pg-card">
            <h3 className="pg-h3">Sub-Second Load Times</h3>
            <p className="text-base text-muted leading-relaxed">
              Clean code architectures, modern image compression (WebP/AVIF), and optimized bundle sizes passing Google Core Web Vitals.
            </p>
          </div>

          <div className="pg-card">
            <h3 className="pg-h3">SEO-Ready Infrastructure</h3>
            <p className="text-base text-muted leading-relaxed">
              Structured JSON-LD schemas, automated XML sitemaps, semantic H1-H3 tagging, Open Graph tags, and robots.txt pre-configured.
            </p>
          </div>

          <div className="pg-card">
            <h3 className="pg-h3">SSL & Security Hardening</h3>
            <p className="text-base text-muted leading-relaxed">
              HTTPS encryption, security headers, form anti-spam protection (honeypot/reCAPTCHA), and clean sanitize routines.
            </p>
          </div>

          <div className="pg-card">
            <h3 className="pg-h3">Direct Lead Capture</h3>
            <p className="text-base text-muted leading-relaxed">
              One-click WhatsApp chat triggers, click-to-call buttons, validated enquiry forms, and automated email notifications.
            </p>
          </div>

          <div className="pg-card">
            <h3 className="pg-h3">100% Code Ownership</h3>
            <p className="text-base text-muted leading-relaxed">
              You receive full intellectual property ownership, source files, and repository access upon project completion with zero vendor lock-in.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: Responsive, mobile-first design */}
      <section className="pg-section pg-split">
        <h2 className="pg-h2">
          Responsive, Mobile-First Design
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            More than 70% of web traffic in India and international consumer markets originates from mobile smartphones. Designing a desktop website and subsequently shrinking it onto mobile viewports is an outdated workflow that results in microscopic fonts, broken navigation drawers, and unclickable buttons.
          </p>
          <p>
            We practice strict mobile-first UI/UX engineering. We design touch targets with minimum 44px hit areas, ensure thumb-friendly bottom-bar interactions, eliminate horizontal scrolling defects, and test rigorously across both iOS WebKit and Android Chromium engines.
          </p>
        </div>
      </section>

      {/* SECTION 4: Built for speed */}
      <section className="pg-section pg-split">
        <h2 className="pg-h2">
          Built for Speed and Core Web Vitals
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            Google uses page speed as an explicit ranking factor. Furthermore, every additional second of latency reduces conversion rates by up to 7%. Bloated drag-and-drop website builders laden with 40 third-party plugins regularly take 6 to 10 seconds to load, burning ad spend and frustrating organic visitors.
          </p>
          <p>
            We engineer websites utilizing clean, modern frameworks (Vite, React, Tailwind CSS, or optimized headless architectures). By avoiding render-blocking scripts, implementing native image lazy loading, and deploying over global edge CDN networks, our websites consistently achieve 90+ performance scores on Google PageSpeed Insights.
          </p>
        </div>
      </section>

      {/* SECTION 5: SEO-ready from day one */}
      <section className="pg-section pg-split">
        <h2 className="pg-h2">
          SEO-Ready from Day One
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            Many agencies build websites and then tell clients they must pay an additional fee to make the site "SEO friendly". We consider technical SEO non-negotiable hygiene.
          </p>
          <p>
            Every page is built with proper semantic HTML tags (`&lt;main&gt;`, `&lt;article&gt;`, `&lt;header&gt;`, `&lt;footer&gt;`), logical H1 to H3 heading hierarchies, contextual image alt attributes, canonical link tags, Open Graph meta previews for social sharing, and structured JSON-LD schemas that immediately communicate your business offerings to Google's indexing systems.
          </p>
        </div>
      </section>

      {/* SECTION 6: Content management */}
      <section className="pg-section pg-split">
        <h2 className="pg-h2">
          Effortless Content Management (CMS)
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            You should not have to email a developer and wait three days just to update a phone number, publish a case study, or edit service pricing. Depending on your operational preferences, we provide intuitive, secure content management setups:
          </p>
          <p>
            Whether using modern headless CMS platforms (Sanity, Strapi), lightweight Markdown-backed architectures, or customized WordPress backends, we structure custom edit fields so your non-technical staff can update content safely without risking layout breakage.
          </p>
        </div>
      </section>

      {/* SECTION 7: E-commerce development */}
      <section className="pg-section pg-split">
        <h2 className="pg-h2">
          E-Commerce Development Built for Transactions
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            Selling products online requires an intuitive, friction-free checkout flow. We build high-converting e-commerce platforms featuring instant search autocomplete, faceted product filtering, inventory management, dynamic tax calculation, and seamless payment gateway integrations (Razorpay, Cashfree, Stripe, PayPal, and UPI).
          </p>
          <p>
            Our e-commerce architectures focus heavily on abandoned cart reduction, one-click checkout options, automated order confirmation WhatsApp triggers, and fast, secure transaction processing.
          </p>
        </div>
      </section>

      {/* MID-PAGE CTA */}
      <section className="pg-cta pg-cta-ink">
        <div className="relative z-10 max-w-3xl">
          <h3 className="pg-h3">
            Need a Modern, High-Converting Website?
          </h3>
          <p className="text-muted text-base sm:text-lg mb-8 leading-relaxed">
            Let’s discuss your project requirements. We will review your current website or concept, outline recommended technical specifications, and provide a transparent, fixed-price quote.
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
              <MessageCircle size={18} /> Discuss Project on WhatsApp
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
        </div>
      </section>

      {/* SECTION 8: Website redesign and migration */}
      <section className="pg-section pg-split">
        <h2 className="pg-h2">
          Website Redesign and Seamless Migration
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            If your existing website was built five years ago, it likely suffers from severe mobile usability issues, outdated design standards, and bloated code. However, redesigning a website carelessly can wipe out years of hard-won Google search rankings.
          </p>
          <p>
            Digistellar specializes in risk-free redesign migrations. We crawl your entire legacy domain, map every indexed URL, establish exact 301 redirect rules, preserve your existing ranking keywords, and elevate your visual aesthetic without sacrificing your organic traffic.
          </p>
        </div>
      </section>

      {/* SECTION 9: Our design and build process */}
      <section className="pg-section pg-split">
        <h2 className="pg-h2">
          Our Design and Build Process: From Wireframe to Launch
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="pg-card">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-8 shrink-0 rounded-full bg-accent text-white font-bold text-base flex items-center justify-center">1</span>
              <h3 className="pg-h3">Discovery & Information Architecture</h3>
            </div>
            <p className="text-base text-muted leading-relaxed">
              We define page sitemaps, user buyer journeys, commercial conversion goals, and content requirements before writing a single line of code.
            </p>
          </div>

          <div className="pg-card">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-8 shrink-0 rounded-full bg-accent text-white font-bold text-base flex items-center justify-center">2</span>
              <h3 className="pg-h3">UI/UX Wireframing & Design</h3>
            </div>
            <p className="text-base text-muted leading-relaxed">
              We craft high-fidelity desktop and mobile layouts showcasing color palettes, typography, button treatments, and interactive states for your approval.
            </p>
          </div>

          <div className="pg-card">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-8 shrink-0 rounded-full bg-accent text-white font-bold text-base flex items-center justify-center">3</span>
              <h3 className="pg-h3">Frontend Engineering & Integration</h3>
            </div>
            <p className="text-base text-muted leading-relaxed">
              We code the validated designs into ultra-fast, responsive web interfaces, hooking up contact forms, tracking pixels, and schema data.
            </p>
          </div>

          <div className="pg-card">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-8 shrink-0 rounded-full bg-accent text-white font-bold text-base flex items-center justify-center">4</span>
              <h3 className="pg-h3">Cross-Browser QA & Deployment</h3>
            </div>
            <p className="text-base text-muted leading-relaxed">
              Rigorous testing across Safari, Chrome, Edge, iOS, and Android viewports, speed benchmarking, SSL setup, and seamless production launch.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 10: Technologies we use */}
      <section className="pg-section">
        <h2 className="pg-h2">
          Modern Technologies We Use
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            We select production-proven frameworks based on your specific operational needs rather than rigid dogma:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
            {[
              { name: 'React & Vite', desc: 'Ultra-fast SPAs & dynamic interfaces' },
              { name: 'Tailwind CSS', desc: 'Pixel-perfect, utility-driven styling' },
              { name: 'Next.js & Node', desc: 'Server-side rendering & robust APIs' },
              { name: 'Cloud Edge Hosting', desc: 'Vercel, AWS & Cloudflare CDNs' }
            ].map((tech, i) => (
              <div key={i} className="pg-card text-center">
                <p className="font-bold text-white-soft text-base mb-1">{tech.name}</p>
                <p className="text-base text-muted">{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10B: Featured Client Projects & Architectural Case Studies */}
      <section className="pg-section">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <p className="text-base font-semibold text-accent mb-2">Verified Real-World Execution</p>
            <h2 className="pg-h2">
              Featured Web Engineering Case Studies
            </h2>
          </div>
          <Link
            to="/portfolio"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="inline-flex items-center gap-2 text-base font-semibold text-accent hover:underline shrink-0"
          >
            <span>View All Projects</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              slug: 'cravio-food-delivery-platform',
              client: 'Quick Bite',
              tag: 'Full-Stack Platform & Admin Console',
              desc: 'Food delivery operations console with multi-city dispatch, RBAC, live driver monitoring, and merchant settlement automation.',
              stack: 'Next.js · React · TypeScript · RBAC',
              liveUrl: '',
              imageUrl: '/images/home/quick-bite-cover.webp'
            },
            {
              slug: 'reymedic',
              client: 'Reymedic Healthcare',
              tag: 'Server-Rendered Corporate Platform',
              desc: 'Corporate pharmaceutical platform featuring organized therapeutic catalog schemas and institutional procurement inquiry funnels.',
              stack: 'Next.js · React · Tailwind CSS · SSR',
              liveUrl: 'https://www.reymedic.com/',
              imageUrl: '/images/home/reymedic.webp'
            },
            {
              slug: 'websynix',
              client: 'Webscynix Technologies',
              tag: 'Agency Web Platform & Showcase',
              desc: 'Modern digital consultancy website engineered for rapid initial paint, high conversion fidelity, and interactive case studies.',
              stack: 'Next.js · Tailwind CSS · Motion',
              liveUrl: 'https://www.webscynix.com/',
              imageUrl: '/images/home/websynix.webp'
            },
            {
              slug: 'satyanarayan-group-of-institutions',
              client: 'Satyanarayan Group',
              tag: 'Multi-Campus Portal & Staff CMS',
              desc: 'Higher education portal with custom admin controls allowing non-technical campus staff to publish examination circulars autonomously.',
              stack: 'React · Vite · TypeScript · Custom CMS',
              liveUrl: 'https://www.satyanarayancollege.in/',
              imageUrl: '/images/home/satyanarayan.webp'
            },
            {
              slug: 'rapid-care-pharma',
              client: 'Rapid Care Pharma',
              tag: 'Corporate Pharma & Formulation Discovery',
              desc: 'Therapeutic pharmaceutical website built for clean formulation discovery and direct commercial stockist inquiry routing.',
              stack: 'React · Vite · Tailwind CSS',
              liveUrl: 'https://rapidcarepharma.com/',
              imageUrl: '/images/home/rapid-care.webp'
            }
          ].map((item) => (
            <div
              key={item.slug}
              className="pg-card pg-card-media flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] bg-bg-tertiary overflow-hidden border-b border-border-soft">
                  <img
                    src={item.imageUrl}
                    alt={`${item.client} Preview`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2.5 left-2.5">
                    <span className="text-base font-semibold text-accent bg-bg/90 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-accent/30">
                      {item.tag}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="pg-h3">
                      {item.client}
                    </h3>
                    {item.liveUrl && (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted hover:text-accent transition-colors p-1"
                        title="Open live site"
                      >
                        <ExternalLink size={13} />
                      </a>
                    )}
                  </div>
                  <p className="text-base text-muted leading-relaxed mb-4">
                    {item.desc}
                  </p>
                  <div className="text-base text-white-soft">
                    {item.stack}
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-0">
                <div className="pt-4 border-t border-border-soft">
                  <Link
                    to={`/portfolio/${item.slug}`}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                    className="inline-flex items-center gap-1.5 text-base font-semibold text-accent hover:underline"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 11: Starter vs Business vs E-commerce Comparison Table */}
      <section className="pg-section">
        <h2 className="pg-h2">
          Website Packages Compared
        </h2>
        <p className="text-muted text-base leading-relaxed mb-8 max-w-4xl">
          Compare our clear package tiers to determine the appropriate scope for your enterprise:
        </p>

        <div className="pg-table">
          <table className="w-full text-left border-collapse min-w-[820px]">
            <thead>
              <tr className="border-b border-white-soft text-base font-bold text-muted">
                <th className="p-4 sm:p-5">Feature</th>
                <th className="p-4 sm:p-5">Starter Site</th>
                <th className="p-4 sm:p-5">Small Business</th>
                <th className="p-4 sm:p-5 text-accent">Business Platform</th>
                <th className="p-4 sm:p-5">E-Commerce Store</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-soft/60 text-base text-muted">
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-white-soft">Price</td>
                <td className="p-4 sm:p-5 text-white-soft">₹7,000 – ₹10,000</td>
                <td className="p-4 sm:p-5 text-white-soft">₹15,000 – ₹25,000</td>
                <td className="p-4 sm:p-5 text-accent font-bold">₹35,000 – ₹55,000</td>
                <td className="p-4 sm:p-5 text-white-soft">₹50,000 – ₹90,000</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-white-soft">Typical Page Scope</td>
                <td className="p-4 sm:p-5">1 to 4 static pages</td>
                <td className="p-4 sm:p-5">5 to 8 pages</td>
                <td className="p-4 sm:p-5">10 to 15 pages</td>
                <td className="p-4 sm:p-5">Product catalogue and store pages</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-white-soft">Ideal For</td>
                <td className="p-4 sm:p-5">New and local businesses</td>
                <td className="p-4 sm:p-5">Clinics, shops and service firms</td>
                <td className="p-4 sm:p-5">B2B firms, hospitals, multi-service companies</td>
                <td className="p-4 sm:p-5">D2C retail brands, product manufacturers</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-white-soft">Turnaround Time</td>
                <td className="p-4 sm:p-5">10 to 14 business days</td>
                <td className="p-4 sm:p-5">2 to 3 weeks</td>
                <td className="p-4 sm:p-5">3 to 4 weeks</td>
                <td className="p-4 sm:p-5">4 to 8 weeks</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-white-soft">E-Commerce & Payments</td>
                <td className="p-4 sm:p-5">Contact form and WhatsApp only</td>
                <td className="p-4 sm:p-5">Contact form and WhatsApp only</td>
                <td className="p-4 sm:p-5">Lead forms + booking integration</td>
                <td className="p-4 sm:p-5">Razorpay, Stripe, UPI, inventory tracking</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-white-soft">SEO Setup</td>
                <td className="p-4 sm:p-5">Basic metadata & sitemap</td>
                <td className="p-4 sm:p-5">On-page setup & Google Business Profile</td>
                <td className="p-4 sm:p-5">Full JSON-LD schema + keyword structuring</td>
                <td className="p-4 sm:p-5">Product schema, breadcrumbs, faceted indexing</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-muted text-base leading-relaxed mt-6 max-w-4xl">
          Need more than a website? We also build web apps from ₹1,00,000 and mobile apps from ₹1,50,000, like{' '}
          <Link to="/portfolio/cravio-food-delivery-platform" className="text-accent hover:underline">Quick Bite</Link>.
        </p>
      </section>

      {/* SECTION 12: How long a website takes */}
      <section className="pg-section pg-split">
        <h2 className="pg-h2">
          How Long Does a Website Take to Build?
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            Project timelines depend strictly on technical complexity and client feedback speed. A standard 5-to-10 page professional business website requires <strong>2 to 4 weeks</strong> on average. We break this down into predictable phases:
          </p>
          <ul className="space-y-2 pt-2">
            <li className="flex items-center gap-2 text-base text-white-soft"><CheckCircle2 size={16} className="text-accent" /> Days 1–5: Discovery, sitemap planning, and wireframe sign-off.</li>
            <li className="flex items-center gap-2 text-base text-white-soft"><CheckCircle2 size={16} className="text-accent" /> Days 6–15: Full UI design and responsive frontend coding.</li>
            <li className="flex items-center gap-2 text-base text-white-soft"><CheckCircle2 size={16} className="text-accent" /> Days 16–22: Content placement, schema markup, and speed optimization.</li>
            <li className="flex items-center gap-2 text-base text-white-soft"><CheckCircle2 size={16} className="text-accent" /> Days 23–28: Cross-device testing, client revision round, and domain launch.</li>
          </ul>
        </div>
      </section>

      {/* SECTION 13: Support after launch */}
      <section className="pg-section pg-split">
        <h2 className="pg-h2">
          Ongoing Support and Maintenance After Launch
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            We do not disappear after your website goes live. Every new website project includes 30 days of complimentary post-launch technical warranty to address any unexpected browser rendering anomalies or adjustments.
          </p>
          <p>
            For companies desiring continuous hands-free management, our monthly maintenance agreements handle uptime monitoring, automated weekly cloud backups, software dependency updates, security audits, and routine content modifications.
          </p>
        </div>
      </section>

      {/* SECTION 14: Where we work */}
      <section className="pg-section pg-split">
        <h2 className="pg-h2">
          Where We Work: National & Global Web Development
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            Digistellar is based in Hyderabad, Telangana, but our web development services are completely location-agnostic. We collaborate with businesses across every major Indian commercial market:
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
            We also serve overseas enterprises in North America, Europe, Australia, and the UAE, using modern staging links, Figma collaborative canvases, and rapid video check-ins.
          </p>
        </div>
      </section>

      {/* SECTION 15: Frequently Asked Questions */}
      <section className="pg-section">
        <h2 className="pg-h2">
          Frequently Asked Questions About Website Design & Development
        </h2>
        <div className="space-y-4 max-w-4xl">
          {[
            {
              q: 'How much does a website cost?',
              a: 'A starter site of one page, or up to 4 static pages, costs ₹7,000–₹10,000. A 5–8 page small business site costs ₹15,000–₹25,000. A 10–15 page site you can edit yourself costs ₹35,000–₹55,000. Online stores start at ₹50,000, web apps at ₹1,00,000 and mobile apps at ₹1,50,000. The variables are page count, whether you need to edit it yourself, and whether content is ready.',
              links: [
                { text: 'See our full breakdown on our pricing page.', to: '/pricing' },
                { text: 'Read our comprehensive website design cost guide.', to: '/website-design-cost' }
              ]
            },
            {
              q: 'How long does it take to build a website?',
              a: 'Two to four weeks for a standard business site, assuming content is available. E-commerce and custom applications take longer. The single biggest cause of delay is waiting on content and photos, so we ask for those early.'
            },
            {
              q: 'Will my website work properly on mobile?',
              a: 'Yes — every site is built mobile-first. Most Indian web traffic is mobile, so we design for the phone screen first and scale up, rather than shrinking a desktop layout and hoping.'
            },
            {
              q: 'Do you provide hosting and maintenance?',
              a: 'Yes. Monthly maintenance covers updates, backups, security and small changes. Hosting is quoted separately and you own the account.'
            },
            {
              q: 'Can you redesign my existing website?',
              a: 'Yes, including migration from WordPress, Wix, Shopify or a custom build. We can usually keep your existing content and search rankings through the move, which is the part most rebuilds get wrong.'
            },
            {
              q: 'Will my website be found on Google?',
              a: 'It will be built so it can be. Every site ships with proper meta tags, structured data, a sitemap, and server-readable content. Ranking then depends on ongoing SEO work — but you will not start from a site search engines cannot read, which is more common than it should be.'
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
                  {faq.links && (
                    <div className="mt-3 flex flex-wrap gap-4">
                      {faq.links.map((lnk, lIdx) => (
                        <Link key={lIdx} to={lnk.to} className="text-accent hover:underline font-semibold inline-flex items-center gap-1 text-base">
                          <span>{lnk.text}</span>
                          <ArrowRight size={13} />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Web Design Case Studies Linkage */}
        <div className="pg-card mt-8 max-w-4xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-base font-semibold text-white-soft">
              Explore our custom builds: <Link to="/portfolio/cravio-food-delivery-platform" className="text-accent hover:underline">Quick Bite Multi-City Console</Link>, <Link to="/portfolio/reymedic" className="text-accent hover:underline">Reymedic Healthcare</Link>, and <Link to="/portfolio/rapid-care-pharma" className="text-accent hover:underline">Rapid Care Pharma</Link>.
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
          Turn Your Website Into an Inbound Lead Generator
        </h2>
        <p className="text-muted text-base sm:text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
          Upgrade to a fast, modern website built specifically for conversion and search engines.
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
            <MessageCircle size={18} /> Message on WhatsApp (+91 76848 65330)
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
          Office in Hyderabad, Telangana • Crafting Ultra-Fast Websites Across India & Worldwide
        </p>
      </footer>
    </main>
  );
}
