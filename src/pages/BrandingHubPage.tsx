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
  Palette, 
  Clock, 
  MapPin, 
  PenTool, 
  ShieldCheck, 
  FileText, 
  Sliders, 
  Layers, 
  Award, 
  TrendingUp, 
  HelpCircle, 
  PackageCheck, 
  BookOpen 
} from 'lucide-react';

interface PageProps {
  handleMouseEnter?: () => void;
  handleMouseLeave?: () => void;
  openContactModal?: (service?: string) => void;
}

export default function BrandingHubPage({ handleMouseEnter, handleMouseLeave, openContactModal }: PageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': 'https://digistellar.in/branding-and-logo-design#service',
        'name': 'Branding and Logo Design Services',
        'url': 'https://digistellar.in/branding-and-logo-design',
        'description': 'Brand identity and logo design that gives your business an unfair advantage. Complete brand guidelines, visual systems and design assets. Packages from ₹15,000. Clients across India and worldwide.',
        'provider': {
          '@id': 'https://digistellar.in/#organization'
        },
        'serviceType': 'Brand Identity and Logo Design',
        'areaServed': [
          { '@type': 'Country', 'name': 'India' },
          { '@type': 'Place', 'name': 'Worldwide (remote)' }
        ]
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://digistellar.in/branding-and-logo-design#breadcrumb',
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
            'name': 'Branding and Logo Design Services',
            'item': 'https://digistellar.in/branding-and-logo-design'
          }
        ]
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://digistellar.in/branding-and-logo-design#faq',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'How much does a logo or branding cost?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'A logo project starts at ₹15,000 (three initial concepts, revisions, and full file formats for print and web). Full brand identity packages — including colour palette, typography rules, brand guidelines, and social media templates — run ₹35,000–₹60,000.'
            }
          },
          {
            '@type': 'Question',
            'name': 'What files do I get when the logo is finished?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'You receive the source vector files (AI, EPS, SVG) which can be scaled to any size without losing quality, plus print-ready PDFs, and transparent PNGs and JPEGs formatted for web and social use. You own all files unconditionally.'
            }
          },
          {
            '@type': 'Question',
            'name': 'How many concepts do you show?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'We present three genuinely different directions, not three minor variations of the same idea. From there, you pick the direction you like best and we refine it through up to three rounds of revisions.'
            }
          },
          {
            '@type': 'Question',
            'name': 'How long does branding take?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'A logo project typically takes 7–10 days from the initial brief to final files. A full brand identity package takes two to three weeks, as it covers more deliverables and usually requires more back-and-forth on applications.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Can you rebrand an existing business without confusing existing customers?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Yes. An evolution rebrand keeps the recognisability of your existing mark while modernising the typography, colours, and application rules. It\'s often the right move for a business that has outgrown its original logo but doesn\'t want to start from zero with its existing customer base.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Do you design business cards, stationery, and packaging too?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Yes. Brand guidelines can be applied to business cards, letterheads, invoice templates, packaging, vehicle graphics, and signage. We provide print-ready files set up to your printer\'s specifications.'
            }
          }
        ]
      }
    ]
  };

  const otherServices = [
    { name: 'Website Design & Development', path: '/website-design-and-development', desc: 'Apply your new visual identity across a modern, high-converting digital storefront.' },
    { name: 'Digital Marketing Services', path: '/digital-marketing-services', desc: 'Full-service customer acquisition to showcase your brand to active buyers.' },
    { name: 'Social Media Marketing', path: '/social-media-marketing', desc: 'Bring your brand guidelines to life across Instagram, LinkedIn and video reels.' },
    { name: 'Google Ads Management', path: '/google-ads-management', desc: 'Capture high-intent search traffic with credibility-building brand messaging.' },
    { name: 'SEO Services', path: '/seo-services', desc: 'Build long-term organic authority and brand search dominance on Google.' }
  ];

  const cityLinks = [
    { name: 'Hyderabad (Spoke Page)', path: '/branding-and-logo-design-hyderabad' },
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
        title="Branding & Logo Design Services | Digistellar"
        description="Brand identity and logo design that gives your business an unfair advantage. Complete brand guidelines, visual systems and design assets. Packages from ₹15,000. Clients across India and worldwide."
        canonical="https://digistellar.in/branding-and-logo-design"
        schema={schema}
      />

      {/* Header & Meta Info */}
      <header className="mb-12 border-b border-border-soft pb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/25 text-accent text-xs font-semibold tracking-wide uppercase">
            <Palette size={13} /> Visual Identity & Systems
          </div>
          <div className="flex items-center gap-2 text-xs text-muted">
            <Clock size={14} />
            <span>Last updated: September 2026</span>
          </div>
        </div>

        <h1 className="font-display text-[length:min(1.875rem,8.2vw)] sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] mb-6 text-white-soft">
          Branding and Logo Design Services
        </h1>

        {/* 40-60 Word Direct Answer Block */}
        <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft/80 shadow-inner max-w-4xl">
          <p className="text-base sm:text-lg text-white-soft/95 leading-relaxed font-normal">
            Branding and logo design services create the foundational visual identity of a business, including vector logo systems, color palettes, typographic hierarchies, comprehensive brand guidelines, and marketing collateral. At Digistellar, we build memorable visual assets that instill instant credibility and command premium pricing, serving businesses across India and worldwide.
          </p>
        </div>
      </header>

      {/* SECTION 1: Why branding is an investment, not a cost */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Why Branding Is an Investment, Not a Cost
        </h2>
        <div className="space-y-4 text-muted text-base sm:text-[1.05rem] leading-relaxed max-w-4xl">
          <p>
            When a prospective client encounters your business, they make rapid subconscious judgments regarding your competence, pricing level, and reliability before reading a single paragraph of copy. A disjointed, amateurish visual identity signals disorganization and invites prospective customers to negotiate down your rates or question your service quality.
          </p>
          <p>
            Conversely, a cohesive, professionally crafted brand identity communicates institutional permanence, industry authority, and meticulous attention to detail. It eliminates skepticism, accelerates sales velocity, and justifies premium market positioning. A strong brand is not an ornamental luxury; it is an enduring commercial asset that increases the lifetime value of every customer you acquire.
          </p>
        </div>
      </section>

      {/* SECTION 2: What a complete brand identity includes */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          What a Complete Brand Identity Includes
        </h2>
        <p className="text-muted text-base leading-relaxed mb-8 max-w-4xl">
          A logo mark in isolation is not a brand. We construct complete, multi-layered visual ecosystems that ensure absolute consistency across digital and print touchpoints:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
            <Award size={22} className="text-accent mb-4" />
            <h3 className="font-display text-xl font-bold mb-2 text-white-soft">Primary & Secondary Logos</h3>
            <p className="text-sm text-muted leading-relaxed">
              Horizontal wordmarks, compact vertical lockups, standalone icon symbols, and monochrome variations adapted for any background.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
            <Palette size={22} className="text-accent mb-4" />
            <h3 className="font-display text-xl font-bold mb-2 text-white-soft">Color Palette Architecture</h3>
            <p className="text-sm text-muted leading-relaxed">
              Primary, secondary, and neutral color values specified in HEX, RGB, CMYK, and Pantone formulas for flawless print and digital reproduction.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
            <FileText size={22} className="text-accent mb-4" />
            <h3 className="font-display text-xl font-bold mb-2 text-white-soft">Typography System</h3>
            <p className="text-sm text-muted leading-relaxed">
              Curated display headings and body typeface pairings, font licensing guidance, mathematical hierarchy scales, and line-height specifications.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
            <BookOpen size={22} className="text-accent mb-4" />
            <h3 className="font-display text-xl font-bold mb-2 text-white-soft">Brand Guidelines Manual</h3>
            <p className="text-sm text-muted leading-relaxed">
              A comprehensive PDF guide governing logo clear-space rules, minimum sizing, unacceptable distortions, and photography art direction.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
            <PackageCheck size={22} className="text-accent mb-4" />
            <h3 className="font-display text-xl font-bold mb-2 text-white-soft">Stationery & Print Collateral</h3>
            <p className="text-sm text-muted leading-relaxed">
              Print-ready business cards, corporate letterheads, presentation decks, envelopes, invoice templates, and email signatures.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
            <Layers size={22} className="text-accent mb-4" />
            <h3 className="font-display text-xl font-bold mb-2 text-white-soft">Digital Social Kits</h3>
            <p className="text-sm text-muted leading-relaxed">
              High-resolution profile avatars, banner headers, post templates, and favicon packages optimized for all social platforms.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: Logo design and variations */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Logo Design and Responsive Variations
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            In today's omnichannel environment, a logo must perform seamlessly across microscopic 16x16 pixel browser favicons, mobile app headers, corporate building signage, and printed invoices. A single rigid design will fail across these divergent media.
          </p>
          <p>
            We engineer a responsive hierarchy of logo variations:
          </p>
          <ul className="space-y-2 pt-2">
            <li className="flex items-center gap-2 text-sm text-white-soft/90"><CheckCircle2 size={16} className="text-accent" /> <strong>Primary Lockup:</strong> The full combination mark (symbol + wordmark) used on website headers and primary collateral.</li>
            <li className="flex items-center gap-2 text-sm text-white-soft/90"><CheckCircle2 size={16} className="text-accent" /> <strong>Stacked / Vertical Mark:</strong> Ideal for centered layouts, packaging boxes, and square profile pictures.</li>
            <li className="flex items-center gap-2 text-sm text-white-soft/90"><CheckCircle2 size={16} className="text-accent" /> <strong>Icon / Monogram Symbol:</strong> Simplified, iconic mark engineered for app icons, favicons, and social avatars.</li>
            <li className="flex items-center gap-2 text-sm text-white-soft/90"><CheckCircle2 size={16} className="text-accent" /> <strong>Monochrome Black & White:</strong> Pure 1-color versions for single-color screen printing, stamps, and embroidery.</li>
          </ul>
        </div>
      </section>

      {/* SECTION 4: Color palette and typography */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Color Psychology and Typographic Systems
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            Color choices directly influence emotional resonance and user behavior. Rather than selecting arbitrary colors based on personal whim, we apply color psychology mapped to your target market's cultural expectations.
          </p>
          <p>
            We pair your color system with an intentional typographic hierarchy. We select distinctive display typefaces for commanding headlines and combine them with highly legible, modern body fonts. We test contrast ratios against WCAG AA accessibility guidelines to guarantee readability across all digital screens.
          </p>
        </div>
      </section>

      {/* SECTION 5: Brand guidelines document */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          The Brand Guidelines Document: Protecting Your Identity
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            As your company hires new staff, engages freelance designers, or commissions signage printers, your visual identity will inevitably drift without strict documentation.
          </p>
          <p>
            Our brand guidelines manual (the "Brand Bible") provides a clear, comprehensive reference manual. It defines minimum padding boundaries, forbidden background combinations, exact font hierarchy rules, tone-of-voice principles, and photography guidelines, ensuring every future representation of your firm remains pristine.
          </p>
        </div>
      </section>

      {/* SECTION 6: Marketing collateral and assets */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Marketing Collateral and Physical Brand Touchpoints
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            A brand comes to life through physical and digital application. Depending on your business model, we design complete collateral suites ready for print production:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {[
              { title: 'Corporate Stationery', desc: 'Luxury spot-UV business cards, letterheads, invoice templates, and presentation folders.' },
              { title: 'Sales Presentations', desc: 'Custom PowerPoint and Keynote slide decks showcasing your proposals with elegance.' },
              { title: 'Signage & Environmental', desc: 'Office lobby reception signs, trade show booth banners, and window graphics.' },
              { title: 'Packaging & Labels', desc: 'Product packaging boxes, pouch labels, shipping boxes, and branded unboxing tape.' }
            ].map((col, i) => (
              <div key={i} className="p-4 rounded-xl bg-bg-secondary border border-border-soft">
                <p className="font-bold text-white-soft text-sm mb-1">{col.title}</p>
                <p className="text-xs text-muted">{col.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MID-PAGE CTA */}
      <section className="my-16 p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-bg-secondary to-bg-tertiary border border-border-soft relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <h3 className="font-display text-2xl sm:text-3xl font-bold mb-4 text-white-soft">
            Ready to Build an Unforgettable Brand?
          </h3>
          <p className="text-muted text-base sm:text-lg mb-8 leading-relaxed">
            Elevate your business above the competition. Speak directly with our lead brand identity designer to discuss your market vision and package options.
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
              <MessageCircle size={18} /> Chat with Brand Designer on WhatsApp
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

      {/* SECTION 7: Rebranding an existing business */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Rebranding an Existing Business: Preserving Market Equity
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            Rebranding an established company is fundamentally different from designing an identity for a brand-new startup. Existing enterprises have accumulated years of customer recognition, supplier trust, and brand equity that must not be discarded lightly.
          </p>
          <p>
            When executing a corporate rebrand, we evaluate which visual elements are essential to retain (such as an iconic color shade or a core heritage shape) while stripping away outdated gradients, clunky typography, and complex illustrations. The result is a refreshed, modern identity that honors your company's heritage while signaling forward-looking leadership.
          </p>
        </div>
      </section>

      {/* SECTION 8: Our branding process step by step */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Our Branding Process Step by Step
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
            <span className="text-xs uppercase tracking-widest font-bold text-accent mb-2 block">Phase 1</span>
            <h3 className="font-display text-lg font-bold text-white-soft mb-2">Discovery & Strategic Positioning</h3>
            <p className="text-xs text-muted leading-relaxed">
              We analyze your competitors, ideal customer personas, brand values, and market positioning to establish a clear visual direction.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
            <span className="text-xs uppercase tracking-widest font-bold text-accent mb-2 block">Phase 2</span>
            <h3 className="font-display text-lg font-bold text-white-soft mb-2">Concept Exploration & Sketching</h3>
            <p className="text-xs text-muted leading-relaxed">
              Our designers explore dozens of pencil concepts, distilling the strongest ideas into 3–4 distinct vector presentations.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
            <span className="text-xs uppercase tracking-widest font-bold text-accent mb-2 block">Phase 3</span>
            <h3 className="font-display text-lg font-bold text-white-soft mb-2">Presentation & Refinement</h3>
            <p className="text-xs text-muted leading-relaxed">
              We present the concepts in realistic context mockups (signage, stationery, digital screens). We refine your chosen direction based on feedback.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
            <span className="text-xs uppercase tracking-widest font-bold text-accent mb-2 block">Phase 4</span>
            <h3 className="font-display text-lg font-bold text-white-soft mb-2">Master Production & Asset Handover</h3>
            <p className="text-xs text-muted leading-relaxed">
              We compile all vector files, color guidelines, typography specifications, and collateral into a structured, organized brand package.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 9: Deliverables list */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Complete Deliverables List: What You Receive
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            When your branding project is complete, you receive an organized master folder containing all required production formats:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {[
              'Vector AI (Adobe Illustrator master editable source files)',
              'Scalable Vector Graphics (SVG) for crisp web implementation',
              'High-Resolution Print PDF (CMYK 300 DPI for commercial printing)',
              'Encapsulated PostScript (EPS) for large-scale outdoor signage',
              'High-Res Transparent PNGs in full color, all-white, and all-black',
              'WebP and digital RGB assets for web headers and social favicons',
              'Comprehensive Brand Guidelines PDF manual (20+ pages)',
              '100% Intellectual Property ownership transfer certificate'
            ].map((deliv, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-white-soft/90 bg-bg-secondary/70 p-3 rounded-xl border border-border-soft">
                <CheckCircle2 size={15} className="text-accent shrink-0 mt-0.5" />
                <span>{deliv}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SECTION 10: Comparison Table - Logo-only vs Full Identity vs Brand Transformation */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Package Comparison: Logo-Only vs Full Identity vs Brand Transformation
        </h2>
        <p className="text-muted text-base leading-relaxed mb-8 max-w-4xl">
          Choose the level of branding depth appropriate for your company's stage and commercial ambitions:
        </p>

        <div className="overflow-x-auto rounded-2xl border border-border-soft bg-bg-secondary">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-border-soft bg-bg-tertiary/70 text-xs font-bold uppercase tracking-wider text-muted">
                <th className="p-4 sm:p-5">Feature</th>
                <th className="p-4 sm:p-5">Core Logo Package</th>
                <th className="p-4 sm:p-5 text-accent">Full Brand Identity</th>
                <th className="p-4 sm:p-5">Brand Transformation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-soft/60 text-sm text-muted">
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-white-soft">Starting Price</td>
                <td className="p-4 sm:p-5 text-white-soft">₹15,000</td>
                <td className="p-4 sm:p-5 text-accent font-bold">₹35,000 – ₹55,000</td>
                <td className="p-4 sm:p-5 text-white-soft">₹75,000 – ₹1,20,000</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-white-soft">Logo Concepts</td>
                <td className="p-4 sm:p-5">2 distinct vector concepts</td>
                <td className="p-4 sm:p-5">3–4 distinct conceptual directions</td>
                <td className="p-4 sm:p-5">5+ strategic directions with market testing</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-white-soft">Turnaround Time</td>
                <td className="p-4 sm:p-5">5 to 7 business days</td>
                <td className="p-4 sm:p-5">10 to 14 business days</td>
                <td className="p-4 sm:p-5">3 to 4 weeks</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-white-soft">Brand Guidelines</td>
                <td className="p-4 sm:p-5">Basic 2-page color & font sheet</td>
                <td className="p-4 sm:p-5">Comprehensive 20+ page Brand Manual</td>
                <td className="p-4 sm:p-5">Exhaustive Corporate Identity Bible</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-white-soft">Collateral Items</td>
                <td className="p-4 sm:p-5">Business card design only</td>
                <td className="p-4 sm:p-5">Stationery, letterhead, email signature, social kit</td>
                <td className="p-4 sm:p-5">Full suite: packaging, pitch deck, uniform, signage</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* SECTION 11: Why cheap logos cost more in the long run */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Why Cheap Logos Cost More in the Long Run
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            The internet is flooded with ₹1,000 logo services and automated AI generators. While enticing to bootstrapping founders, these cheap solutions almost universally rely on copyrighted stock vector clips or clip art downloaded from public marketplaces.
          </p>
          <p>
            When a business uses a generic stock icon, it cannot legally trademark its brand. Even worse, dozens of other companies will inevitably share the exact same logo symbol. When printing large office signage or vehicle wraps, cheap raster files blur and pixelate. Replacing an amateur identity later requires reprinting stationery, repainting signage, rebuilding your website, and retraining customers—costing ten times the price of doing it properly initially.
          </p>
        </div>
      </section>

      {/* SECTION 12: Where we work */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Where We Work: Serving Clients Across India and Worldwide
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            Digistellar is based in Hyderabad, Telangana, but our brand identity designers create visual systems for companies across all major Indian commercial and manufacturing hubs:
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
            We also design brand identities for international clients in the US, UK, Canada, Australia, and the Middle East, delivering print-ready files calibrated to ISO and US paper standards.
          </p>
        </div>
      </section>

      {/* SECTION 13: Branding packages and pricing */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Transparent Branding Packages and Investment
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
            <h3 className="font-display text-lg font-bold text-white-soft mb-1">Foundational Logo</h3>
            <p className="text-2xl font-extrabold text-accent mb-3">₹15,000 – ₹25,000</p>
            <p className="text-xs text-muted leading-relaxed mb-4">
              Designed for new ventures needing a distinctive vector logo, primary typography, and color palette.
            </p>
            <ul className="text-xs text-muted space-y-2">
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> 2 Custom Vector Concepts</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Full Vector Master Files (AI/SVG/EPS)</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Business Card Print Layout</li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-bg-secondary border border-accent/40 relative">
            <div className="absolute -top-3 right-4 px-2.5 py-0.5 rounded-full bg-accent text-[0.65rem] font-bold uppercase tracking-wider text-white">
              Most Popular
            </div>
            <h3 className="font-display text-lg font-bold text-white-soft mb-1">Full Brand Identity</h3>
            <p className="text-2xl font-extrabold text-accent mb-3">₹35,000 – ₹55,000</p>
            <p className="text-xs text-muted leading-relaxed mb-4">
              Complete visual identity system for growing companies seeking unified, professional market presentation.
            </p>
            <ul className="text-xs text-muted space-y-2">
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> 3–4 Distinct Design Directions</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Full Brand Guidelines Manual (PDF)</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Stationery Suite & Email Signatures</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Social Media Kit & Favicon Pack</li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
            <h3 className="font-display text-lg font-bold text-white-soft mb-1">Brand Transformation</h3>
            <p className="text-2xl font-extrabold text-accent mb-3">₹75,000+</p>
            <p className="text-xs text-muted leading-relaxed mb-4">
              Comprehensive corporate rebranding or packaging identity for established businesses commanding market leadership.
            </p>
            <ul className="text-xs text-muted space-y-2">
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Extensive Market & Competitor Audit</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Pitch Deck & Presentation Templates</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Product Packaging / Environmental Signage</li>
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 14: Frequently Asked Questions */}
      <section className="mb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white-soft">
          Frequently Asked Questions About Branding & Logo Design
        </h2>
        <div className="space-y-4 max-w-4xl">
          {[
            {
              q: 'How much does a logo or branding cost?',
              a: 'A logo project starts at ₹15,000 (three initial concepts, revisions, and full file formats for print and web). Full brand identity packages — including colour palette, typography rules, brand guidelines, and social media templates — run ₹35,000–₹60,000.',
              link: { text: 'See our pricing page for what each tier includes.', to: '/pricing' }
            },
            {
              q: 'What files do I get when the logo is finished?',
              a: 'You receive the source vector files (AI, EPS, SVG) which can be scaled to any size without losing quality, plus print-ready PDFs, and transparent PNGs and JPEGs formatted for web and social use. You own all files unconditionally.'
            },
            {
              q: 'How many concepts do you show?',
              a: 'We present three genuinely different directions, not three minor variations of the same idea. From there, you pick the direction you like best and we refine it through up to three rounds of revisions.'
            },
            {
              q: 'How long does branding take?',
              a: 'A logo project typically takes 7–10 days from the initial brief to final files. A full brand identity package takes two to three weeks, as it covers more deliverables and usually requires more back-and-forth on applications.'
            },
            {
              q: 'Can you rebrand an existing business without confusing existing customers?',
              a: 'Yes. An evolution rebrand keeps the recognisability of your existing mark while modernising the typography, colours, and application rules. It\'s often the right move for a business that has outgrown its original logo but doesn\'t want to start from zero with its existing customer base.'
            },
            {
              q: 'Do you design business cards, stationery, and packaging too?',
              a: 'Yes. Brand guidelines can be applied to business cards, letterheads, invoice templates, packaging, vehicle graphics, and signage. We provide print-ready files set up to your printer\'s specifications.'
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

        {/* Branding Case Studies Linkage */}
        <div className="mt-8 p-6 rounded-2xl bg-bg-secondary border border-border-soft max-w-4xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-wider text-accent font-bold mb-1">Visual Proof & Identity Systems</div>
            <div className="text-sm font-semibold text-white-soft">
              See identity implementations for <Link to="/portfolio/reymedic" className="text-accent hover:underline">Reymedic Healthcare</Link> and consumer application styling for <Link to="/portfolio/cravio-food-delivery-platform" className="text-accent hover:underline">Quick Bite</Link>.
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
          Give Your Business an Unfair Visual Advantage
        </h2>
        <p className="text-muted text-base sm:text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
          Establish an authentic brand identity that builds customer trust and elevates your commercial pricing.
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
            <MessageCircle size={18} /> Chat with a Brand Designer (+91 76848 65330)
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
          Office in Hyderabad, Telangana • Crafting Distinctive Brand Identities Across India & Worldwide
        </p>
      </footer>
    </main>
  );
}
