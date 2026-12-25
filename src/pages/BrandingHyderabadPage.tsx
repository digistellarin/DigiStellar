import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  CheckCircle2, 
  ArrowRight, 
  Phone, 
  MessageCircle, 
  ChevronDown, 
  ChevronUp, 
  Palette, 
  ShieldCheck, 
  Sparkles, 
  FileCheck, 
  FolderCheck, 
  HelpCircle,
  Clock,
  Layers,
  Building2,
  Brush,
  Type
} from 'lucide-react';
import SEO from '../components/SEO.tsx';

interface PageProps {
  handleMouseEnter?: () => void;
  handleMouseLeave?: () => void;
  openContactModal?: (service?: string) => void;
}

const faqs = [
  {
    q: 'How much does logo design and branding cost in Hyderabad?',
    a: 'In Hyderabad, our dedicated logo design packages start from ₹10,000 for an essential vector mark with color variations and high-resolution exports. Complete corporate brand identity systems—which include multiple creative design concepts, full typography hierarchies, color systems, comprehensive brand guidelines documentation, social media toolkits, and stationery design—range between ₹25,000 and ₹50,000+. We operate with clear, fixed-fee proposals with zero hidden licensing charges.'
  },
  {
    q: 'How long does the branding process take?',
    a: 'A focused logo design project typically takes 1 to 2 weeks from kickoff to final file delivery. A comprehensive brand identity system—encompassing visual positioning research, color science, typography pairings, packaging concepts, brand guidelines, and corporate touchpoint collateral—usually takes 2 to 4 weeks. This allows sufficient time for genuine creative exploration, client review cycles, and careful vector production.'
  },
  {
    q: 'What files do I get when the project is done?',
    a: 'Upon completion and final approval, you receive a complete, organized master brand package. This includes scalable vector source files (Adobe Illustrator .AI, EPS, and SVG for signage, embroidery, and billboard printing), high-resolution raster files (transparent PNGs, web-optimized JPEGs, and print-ready PDFs), and exact digital color specifications (HEX codes for web, RGB for screens, CMYK for offset printing, and Pantone spot color matches).'
  },
  {
    q: 'Do I own the copyright to my logo?',
    a: 'Yes, 100%. Upon final project sign-off and balance settlement, full intellectual property and commercial copyright are legally assigned to your business. You hold complete, unrestricted ownership to trademark, print, license, or use your identity across any media worldwide. We do not retain royalties or restrict usage in any way.'
  },
  {
    q: 'Can you redesign an existing logo without losing our recognition?',
    a: 'Yes. We specialize in both brand evolution (refining and modernizing an established logo while retaining its heritage, color equity, and customer recognition) and brand revolution (a complete strategic pivot and aesthetic overhaul for companies entering new markets). During discovery, we analyze what visual equity your brand currently holds in the Hyderabad market before deciding whether to polish or replace.'
  }
];

const otherServices = [
  { title: 'Digital Marketing Services in Hyderabad', path: '/digital-marketing-services-in-hyderabad', desc: 'Holistic full-funnel digital marketing combining SEO, paid ads, and brand growth.' },
  { title: 'SEO Services in Hyderabad', path: '/seo-services-in-hyderabad', desc: 'Technical SEO, keyword authority, local search, and link building.' },
  { title: 'Website Design Company in Hyderabad', path: '/website-design-company-in-hyderabad', desc: 'Modern, ultra-fast web development pre-engineered for Google ranking and conversions.' },
  { title: 'Social Media Marketing Hyderabad', path: '/social-media-marketing-hyderabad', desc: 'Community management, creative graphics, and targeted social growth.' },
  { title: 'Google Ads Management Hyderabad', path: '/google-ads-management-hyderabad', desc: 'High-intent search, display remarketing, and lead generation campaigns.' }
];

export default function BrandingHyderabadPage({ handleMouseEnter, handleMouseLeave, openContactModal }: PageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const pageSchema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": "https://digistellar.in/logo-design-and-branding-hyderabad#service",
      "name": "Logo Design and Branding Services in Hyderabad",
      "url": "https://digistellar.in/logo-design-and-branding-hyderabad",
      "description": "Logo design and brand identity in Hyderabad. Logos, brand guidelines, and visual systems that make your business look established and trustworthy.",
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
      "serviceType": "Brand Identity Design & Logo Development"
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
          "name": "Logo Design & Branding Services in Hyderabad",
          "item": "https://digistellar.in/logo-design-and-branding-hyderabad"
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
        title="Logo Design & Branding Services in Hyderabad | Digistellar"
        description="Logo design and brand identity in Hyderabad. Logos, brand guidelines, and visual systems that make your business look established and trustworthy."
        canonical="https://digistellar.in/logo-design-and-branding-hyderabad"
        schema={pageSchema}
      />

      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="px-[5vw] max-w-7xl mx-auto py-4 text-xs text-muted flex items-center gap-2">
        <Link to="/" className="hover:text-white-soft transition-colors">Home</Link>
        <span>/</span>
        <Link to="/services" className="hover:text-white-soft transition-colors">Services</Link>
        <span>/</span>
        <span className="text-accent font-medium">Logo Design and Branding Services in Hyderabad</span>
      </nav>

      {/* Hero Header */}
      <header className="px-[5vw] max-w-6xl mx-auto pt-10 pb-16 text-center md:text-left">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-semibold uppercase tracking-widest mb-6">
          <Palette size={14} /> Brand Identity Systems
        </div>
        <h1 className="font-display text-[clamp(min(2.5rem,8.2vw),5.5vw,4.2rem)] font-extrabold tracking-tight leading-[1.08] mb-6">
          Logo Design and Branding Services in Hyderabad
        </h1>
        <p className="text-muted text-lg md:text-xl leading-[1.7] max-w-3xl mb-8">
          Memorable logos, cohesive visual systems, and corporate brand guidelines crafted to make your business look established, trustworthy, and positioned for long-term commercial dominance across Hyderabad.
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
            <MessageCircle size={18} /> Discuss Your Brand on WhatsApp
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
            Why Your Visual Identity Is Costing You Customers
          </h2>
          <p className="mb-4">
            First impressions are made in milliseconds. When a prospective corporate client in Hitech City, a high-net-worth investor in Jubilee Hills, or a consumer in Gachibowli discovers your business, their immediate evaluation of your competence is shaped by your visual presentation.
          </p>
          <p className="mb-4">
            If your logo looks like it was generated from a ₹500 automated template or uses clip-art icons downloaded off Google Images, prospects subconsciously assume that your service delivery is equally amateur. Conversely, a thoughtful, coherent brand identity communicates scale, financial stability, and relentless attention to detail before a single conversation begins.
          </p>
          <p>
            A weak brand identity forces you into price wars because you look indistinguishable from dozens of commoditized competitors. A premium visual identity enables you to command higher margins and attract higher-caliber clients.
          </p>
        </section>

        {/* Section 2 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            What a Complete Brand Identity Includes
          </h2>
          <p className="mb-6">
            A logo is only the anchor of a brand system. True branding encompasses an entire visual language that maintains consistency across every physical and digital touchpoint:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <Brush className="text-accent mb-3" size={24} />
              <h3 className="font-display text-xl font-bold mb-2 text-white-soft">Primary Logo & Mark Variations</h3>
              <p className="text-muted text-sm leading-relaxed">
                Horizontal, stacked vertical, icon-only favicons, and monochrome dark/light adaptations engineered for any scale—from mobile app icons to building signage.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <Palette className="text-accent mb-3" size={24} />
              <h3 className="font-display text-xl font-bold mb-2 text-white-soft">Harmonious Color Architecture</h3>
              <p className="text-muted text-sm leading-relaxed">
                Primary, secondary, and accent color palettes scientifically calibrated with exact HEX, RGB, CMYK, and Pantone formulas to maintain color accuracy across print and digital screens.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <Type className="text-accent mb-3" size={24} />
              <h3 className="font-display text-xl font-bold mb-2 text-white-soft">Typographic System</h3>
              <p className="text-muted text-sm leading-relaxed">
                Carefully selected display and body font pairings with mathematical line-height scales, tracking parameters, and weight definitions that guarantee legibility.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <FileCheck className="text-accent mb-3" size={24} />
              <h3 className="font-display text-xl font-bold mb-2 text-white-soft">Comprehensive Brand Guidelines</h3>
              <p className="text-muted text-sm leading-relaxed">
                A definitive brand manual documenting clear space rules, minimum sizing, improper usage examples, and photo art direction so your staff and external partners never distort your brand.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Our Logo Design Process Step by Step
          </h2>
          <p className="mb-6">
            We reject the chaotic "give me 50 random logos" model that produces generic shapes. We follow an intentional, research-led methodology:
          </p>
          <div className="space-y-4">
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <span className="text-accent font-mono text-xs font-bold uppercase tracking-wider block mb-1">Step 01: Brand Archetype & Competitor Matrix</span>
              <h3 className="font-display text-lg font-bold text-white-soft mb-2">Discovery & Strategic Positioning</h3>
              <p className="text-muted text-sm leading-relaxed">
                We analyze your target market across Hyderabad, map out visual tropes in your industry, and define your brand archetype (e.g., authoritative, avant-garde, technical, or warm).
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <span className="text-accent font-mono text-xs font-bold uppercase tracking-wider block mb-1">Step 02: Conceptual Exploration</span>
              <h3 className="font-display text-lg font-bold text-white-soft mb-2">Sketching & Vector Development</h3>
              <p className="text-muted text-sm leading-relaxed">
                Our designers explore dozens of rough pencil concepts, selecting the strongest conceptual directions to build into geometrically balanced vector marks in Adobe Illustrator.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <span className="text-accent font-mono text-xs font-bold uppercase tracking-wider block mb-1">Step 03: Real-World Presentation</span>
              <h3 className="font-display text-lg font-bold text-white-soft mb-2">Contextual Mockups</h3>
              <p className="text-muted text-sm leading-relaxed">
                We never show logos floating on a plain white canvas. We present concepts applied to real-world contexts: office entrance glass signs, business cards, vehicle livery, mobile app headers, and proposal covers.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <span className="text-accent font-mono text-xs font-bold uppercase tracking-wider block mb-1">Step 04: Refinement & Master Handoff</span>
              <h3 className="font-display text-lg font-bold text-white-soft mb-2">Master Production Package</h3>
              <p className="text-muted text-sm leading-relaxed">
                Upon concept selection, we refine typography tracking and kerning, export all vector and raster assets, compile the brand guidelines book, and execute the full legal copyright transfer.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Brand Guidelines and Why You Need Them
          </h2>
          <p className="mb-4">
            Without brand guidelines, your identity will degrade over time. Within six months, internal employees will stretch your logo, print it in incorrect colors, or pair it with unapproved fonts on customer-facing proposals.
          </p>
          <p className="mb-4">
            Our Brand Style Guide (typically 16–28 pages) serves as your company's definitive design constitution. It covers:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted text-sm">
            <li>Minimum clear space requirements around the logo mark.</li>
            <li>Minimum reproduction sizes for digital screens and offset print.</li>
            <li>Forbidden usages (stretching, drop-shadows, low-contrast background placement).</li>
            <li>Approved secondary graphic patterns, iconography styles, and photography tone.</li>
          </ul>
        </section>

        {/* Mid-Page CTA */}
        <div className="bg-gradient-to-r from-bg-secondary via-bg-tertiary to-bg-secondary border border-border-soft p-8 md:p-10 rounded-3xl text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-accent text-xs font-bold uppercase tracking-wider mb-2">Position Your Business for Category Leadership</p>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-white-soft">Ready for a World-Class Visual Identity?</h3>
            <p className="text-muted text-sm mt-1 max-w-xl">Discuss your brand vision with our creative team in Hyderabad. We review your current presence at zero cost.</p>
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
            Colour Palette and Typography Selection
          </h2>
          <p className="mb-4">
            Color psychology and typographic hierarchy evoke immediate emotional reactions. For instance, high-contrast dark neutrals paired with sharp geometric sans-serifs communicate technical precision for B2B software enterprises in Madhapur; warm earthy tones paired with elegant serif typography convey bespoke craftsmanship for architectural studios in Jubilee Hills.
          </p>
          <p className="mb-4">
            We avoid trendy color fads that look dated in two years. We curate timeless, mathematically harmonious palettes tested across various lighting conditions, ensuring accessible contrast ratios (WCAG AA compliant) on digital screens and clean CMYK color reproduction on physical stationery.
          </p>
        </section>

        {/* Section 6 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Collateral and Touchpoint Design
          </h2>
          <p className="mb-4">
            Your brand identity comes to life across daily commercial touchpoints. We design complete corporate collateral packages ready for commercial print production:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 my-6 text-center text-xs font-medium">
            {['Business Cards', 'Letterheads & Invoices', 'Presentation Pitch Decks', 'Company Profile Brochures', 'Social Media Templates', 'Email Signature Systems', 'Signage & Office Frosting', 'Packaging & Tags'].map((item, i) => (
              <div key={i} className="p-4 rounded-xl bg-bg-secondary border border-border-soft text-white-soft/80">
                {item}
              </div>
            ))}
          </div>
        </section>

        {/* Section 7 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Rebranding for Established Hyderabad Businesses
          </h2>
          <p className="mb-4">
            Many successful companies in Secunderabad, Begumpet, or Ameerpet started 10 or 15 years ago with simple, self-made logos. As their revenues grew into crores, their visual identity remained frozen in the past.
          </p>
          <p className="mb-4">
            We help established enterprises execute seamless rebrands. We conduct audit reviews to identify which core visual elements (such as iconic color cues or signature silhouettes) hold recognized equity with your long-time customers, then modernize typography, refine geometry, and unify digital touchpoints without alienating your existing market base.
          </p>
        </section>

        {/* Section 8 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Branding Packages & Deliverables in Hyderabad
          </h2>
          <p className="mb-6">
            We offer three distinct branding tiers designed for companies at different evolutionary stages:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <h3 className="font-display text-lg font-bold text-white-soft mb-2">Essential Mark</h3>
              <p className="text-2xl font-bold text-accent mb-3">₹10,000 – ₹15,000</p>
              <p className="text-xs text-muted mb-4">Ideal for early-stage founders and small local ventures needing a clean, professional vector logo.</p>
              <ul className="text-xs space-y-2 text-white-soft/80">
                <li>• 2 distinct conceptual directions</li>
                <li>• Full vector source files (.AI, .EPS, .SVG)</li>
                <li>• Color & monochrome variants</li>
                <li>• Commercial copyright transfer</li>
              </ul>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-accent/40 relative">
              <span className="absolute -top-3 right-6 bg-accent text-white-soft text-[0.65rem] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Most Popular</span>
              <h3 className="font-display text-lg font-bold text-white-soft mb-2">Complete Identity</h3>
              <p className="text-2xl font-bold text-accent mb-3">₹25,000 – ₹38,000</p>
              <p className="text-xs text-muted mb-4">Designed for commercial SMEs, professional clinics, and startups requiring a complete visual system.</p>
              <ul className="text-xs space-y-2 text-white-soft/80">
                <li>• 4 distinct logo concept directions</li>
                <li>• Full typography & color architecture</li>
                <li>• Brand Style Guidelines PDF (20+ pages)</li>
                <li>• Business card & letterhead collateral</li>
                <li>• Social media profile kit</li>
              </ul>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <h3 className="font-display text-lg font-bold text-white-soft mb-2">Corporate Rebrand</h3>
              <p className="text-2xl font-bold text-accent mb-3">₹45,000 – ₹70,000+</p>
              <p className="text-xs text-muted mb-4">For established commercial enterprises, manufacturing firms, and regional chains repositioning market share.</p>
              <ul className="text-xs space-y-2 text-white-soft/80">
                <li>• Complete brand equity audit</li>
                <li>• Extensive collateral & pitch deck design</li>
                <li>• Comprehensive 35-page brand manual</li>
                <li>• Signage & office environmental mockups</li>
                <li>• Dedicated creative director</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 9 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Who Needs Professional Branding Across Hyderabad
          </h2>
          <p className="mb-4">
            Professional branding is an investment with measurable commercial returns for organizations where trust is paramount:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
            <div className="p-5 rounded-xl bg-bg-secondary border border-border-soft">
              <h3 className="font-bold text-white-soft mb-1 text-base">B2B Software & Consulting</h3>
              <p className="text-muted text-xs leading-relaxed">
                Firms in Hitech City, Gachibowli, and Madhapur pitching enterprise contracts where procurement committees evaluate company stability.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-bg-secondary border border-border-soft">
              <h3 className="font-bold text-white-soft mb-1 text-base">Luxury & Real Estate</h3>
              <p className="text-muted text-xs leading-relaxed">
                Developers, architecture studios, and luxury boutiques in Jubilee Hills and Banjara Hills where visual prestige dictates pricing power.
              </p>
            </div>
          </div>
        </section>

        {/* Section 10 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            File Formats, Color Profiles & Full Intellectual Property Ownership
          </h2>
          <p className="mb-4">
            We provide a complete, cleanly structured master drive upon project completion. You will receive:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted text-sm">
            <li><strong>Vector Formats (.AI, .EPS, .SVG):</strong> Infinitely scalable with zero pixelation for building signs, vehicle wraps, and screen printing.</li>
            <li><strong>Raster Web Formats (.PNG, .JPG, .WEBP):</strong> Transparent backgrounds and optimized compressions for websites, emails, and mobile apps.</li>
            <li><strong>Print-Ready PDFs:</strong> Configured with proper bleeds, trim marks, and CMYK color profiles for commercial offset printers.</li>
            <li><strong>Full Copyright Assignment:</strong> Signed legal intellectual property transfer giving your company 100% exclusive global ownership.</li>
          </ul>
        </section>

        {/* Section 11 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Why Choose Digistellar Over a Contest Site or Cheap Freelancer
          </h2>
          <p className="mb-4">
            Logo contest websites and ultra-cheap freelancers operate on volume. They use pre-made stock icon packs, change the company name, and resell the same icon to hundreds of unsuspecting businesses. This puts your business at severe legal risk of trademark infringement and leaves you with an unprotectable identity.
          </p>
          <p className="mb-4">
            At Digistellar, every mark is sketched from an authentic blank canvas by professional designers who understand brand strategy, legal protectability, and visual longevity. We build original brand assets you can be proud to display on your building, website, and proposals for decades to come.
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
            Build an Unforgettable Brand Identity
          </h2>
          <p className="text-muted text-base max-w-2xl mx-auto mb-8 leading-relaxed">
            Stand out in the Hyderabad market with a distinctive logo and brand identity system crafted for long-term growth. Get in touch with our design team today.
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
              Get a Branding Proposal <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
