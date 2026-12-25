import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  CheckCircle2, 
  ArrowRight, 
  Phone, 
  MessageCircle, 
  ChevronDown, 
  ChevronUp, 
  Smartphone, 
  Instagram, 
  Linkedin, 
  Facebook, 
  TrendingUp, 
  Users, 
  Video, 
  BarChart, 
  HelpCircle,
  Clock,
  Layers,
  Sparkles,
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
    q: 'How much does social media marketing cost in Hyderabad?',
    a: 'Social media marketing retainers in Hyderabad typically range from ₹15,000 to ₹50,000 per month. A foundational package (₹15,000–₹25,000/mo) includes curated graphic design posts, strategic copy, and community monitoring on 1–2 primary platforms. Growth packages (₹30,000–₹50,000/mo) include short-form Reels video editing, active DM lead qualification, multi-platform distribution across Instagram and LinkedIn, and integrated paid social ad management. We outline exact deliverables and post frequencies up front with zero hidden fees.'
  },
  {
    q: 'Which platform should my business focus on?',
    a: 'Platform selection is strictly dictated by your commercial customer persona. If you are a B2B technology firm, corporate consultant, or commercial real estate developer in Hitech City or Madhapur, LinkedIn is your primary revenue channel for executive positioning and decision-maker outreach. If you are a consumer clinic, luxury boutique, restaurant, interior designer, or residential developer in Jubilee Hills, Banjara Hills, or Gachibowli, Instagram and Facebook are the dominant visual touchpoints. We help you concentrate your budget where your actual buyers spend their attention.'
  },
  {
    q: 'Do you handle video and Reels production?',
    a: 'Yes. Video content currently accounts for over 80% of algorithmic engagement on modern social platforms. We script, design, and edit high-impact short-form Reels, customer testimonials, product walkthroughs, and animated explainer graphics. We provide guidance on raw smartphone footage capture for your internal team or handle full post-production editing with professional captions, motion graphics, and sound design optimized for retention.'
  },
  {
    q: 'Can social media generate actual leads, not just likes?',
    a: 'Yes, when structured correctly. The mistake most businesses make is treating social media as a vanity billboard rather than an interactive acquisition channel. We build direct lead funnels: click-to-WhatsApp ads, native Meta instant lead forms, targeted LinkedIn InMail campaigns, and direct message (DM) automation that routes interested prospects straight into a scheduled consultation or phone call.'
  },
  {
    q: 'How often will you post on my social media accounts?',
    a: 'We typically publish 12 to 20 high-quality, strategically differentiated posts per month (a cadence of 3 to 5 posts per week including static carousels, single-image graphics, and edited Reels). In contemporary social algorithms, flooding your feed with low-effort daily greeting cards or generic holiday graphics actually harms your account reach. We prioritize high-retention content that provides genuine educational or entertainment value to your target audience.'
  }
];

const otherServices = [
  { title: 'Digital Marketing Services in Hyderabad', path: '/digital-marketing-services-in-hyderabad', desc: 'Holistic full-funnel digital marketing combining SEO, paid ads, and brand growth.' },
  { title: 'SEO Services in Hyderabad', path: '/seo-services-in-hyderabad', desc: 'Technical SEO, keyword authority, local search, and link building.' },
  { title: 'Website Design Company in Hyderabad', path: '/website-design-company-in-hyderabad', desc: 'Modern, ultra-fast web development pre-engineered for Google ranking and conversions.' },
  { title: 'Google Ads Management Hyderabad', path: '/google-ads-management-hyderabad', desc: 'High-intent search, display remarketing, and lead generation campaigns.' },
  { title: 'Logo Design & Branding Hyderabad', path: '/logo-design-and-branding-hyderabad', desc: 'Distinctive visual identities, logo marks, and corporate brand guidelines.' }
];

export default function SocialMediaHyderabadPage({ handleMouseEnter, handleMouseLeave, openContactModal }: PageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const pageSchema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": "https://digistellar.in/social-media-marketing-hyderabad#service",
      "name": "Social Media Marketing Services in Hyderabad",
      "url": "https://digistellar.in/social-media-marketing-hyderabad",
      "description": "Social media marketing in Hyderabad — content, community management and paid social on Instagram, Facebook and LinkedIn. Turn followers into customers.",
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
      "serviceType": "Social Media Marketing"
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
          "name": "Social Media Marketing Services in Hyderabad",
          "item": "https://digistellar.in/social-media-marketing-hyderabad"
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
        title="Social Media Marketing Services in Hyderabad | Digistellar"
        description="Social media marketing in Hyderabad — content, community management and paid social on Instagram, Facebook and LinkedIn. Turn followers into customers."
        canonical="https://digistellar.in/social-media-marketing-hyderabad"
        schema={pageSchema}
      />

      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="px-[5vw] max-w-7xl mx-auto py-4 text-xs text-muted flex items-center gap-2">
        <Link to="/" className="hover:text-white-soft transition-colors">Home</Link>
        <span>/</span>
        <Link to="/services" className="hover:text-white-soft transition-colors">Services</Link>
        <span>/</span>
        <span className="text-accent font-medium">Social Media Marketing Services in Hyderabad</span>
      </nav>

      {/* Hero Header */}
      <header className="px-[5vw] max-w-6xl mx-auto pt-10 pb-16 text-center md:text-left">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-semibold uppercase tracking-widest mb-6">
          <Smartphone size={14} /> Social Media Marketing
        </div>
        <h1 className="font-display text-[clamp(min(2.5rem,8.2vw),5.5vw,4.2rem)] font-extrabold tracking-tight leading-[1.08] mb-6">
          Social Media Marketing Services in Hyderabad
        </h1>
        <p className="text-muted text-lg md:text-xl leading-[1.7] max-w-3xl mb-8">
          Transform your social channels into commercial acquisition engines. We combine bespoke graphic design, short-form Reels production, executive LinkedIn positioning, and paid social funnels to turn social followers into paying clients.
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

      {/* Main Narrative Content */}
      <main className="px-[5vw] max-w-5xl mx-auto space-y-20 text-[1.02rem] leading-[1.8] text-white-soft/90">

        {/* Section 1 */}
        <section className="bg-bg-secondary/40 border border-border-soft p-8 md:p-12 rounded-3xl">
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Beyond Posting: What Commercial Social Media Actually Requires
          </h2>
          <p className="mb-4">
            Most social media marketing in Hyderabad is broken. Agencies charge businesses a monthly fee to post generic festival greetings, recycled motivational quotes, and stock photographs with disconnected captions. The result is predictable: single-digit likes from company employees and zero customer enquiries.
          </p>
          <p className="mb-4">
            Commercial social media requires a distinct mindset. Your prospects in Madhapur, Jubilee Hills, or Kukatpally do not open Instagram or LinkedIn looking to read advertisements. They seek entertainment, industry insights, visual inspiration, and solutions to specific pain points.
          </p>
          <p>
            Our agency treats social media as a multi-layered trust-building funnel. Every piece of content is engineered to stop the scroll, showcase authentic domain expertise, and guide the prospective buyer smoothly toward a meaningful conversation.
          </p>
        </section>

        {/* Section 2 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Platforms We Specialize In
          </h2>
          <p className="mb-6">
            Instead of spreading your brand thin across every newly launched network, we dominate the specific platforms that generate commercial returns for Hyderabad enterprises:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <Instagram className="text-accent mb-4" size={28} />
              <h3 className="font-display text-xl font-bold mb-2 text-white-soft">Instagram Marketing</h3>
              <p className="text-muted text-sm leading-relaxed">
                Visual brand elevation, lifestyle positioning, carousels, and algorithmic short-form Reels capturing consumer attention and local cultural trends across Hyderabad.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <Linkedin className="text-accent mb-4" size={28} />
              <h3 className="font-display text-xl font-bold mb-2 text-white-soft">LinkedIn for B2B</h3>
              <p className="text-muted text-sm leading-relaxed">
                Executive personal branding, corporate thought leadership, B2B whitepapers, and targeted client prospecting across IT, manufacturing, and real estate sectors.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <Facebook className="text-accent mb-4" size={28} />
              <h3 className="font-display text-xl font-bold mb-2 text-white-soft">Facebook & Meta Ads</h3>
              <p className="text-muted text-sm leading-relaxed">
                Hyper-targeted demographic reach, community groups, event promotions, and sophisticated Meta conversion campaigns across family and mature consumer segments.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Instagram Marketing & Reels Production
          </h2>
          <p className="mb-4">
            Instagram is the digital storefront for consumer-facing businesses in Hyderabad. Whether you operate an interior design studio in Jubilee Hills, a specialized dental clinic in Gachibowli, or a boutique café in Banjara Hills, prospective customers check your Instagram profile to evaluate your taste, hygiene, and current client activity before booking.
          </p>
          <p className="mb-4">
            We architect comprehensive Instagram ecosystems:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-4 text-muted">
            <li><strong className="text-white-soft">Reels Editing:</strong> Fast-paced, professionally graded short videos with animated text hooks, dynamic pacing, and trending audio selections.</li>
            <li><strong className="text-white-soft">Educational Carousels:</strong> Step-by-step visual guides that encourage saves and shares, establishing your firm as the trusted authority.</li>
            <li><strong className="text-white-soft">Story Workflows:</strong> Daily interactive stories featuring behind-the-scenes glimpses, polls, client feedback, and direct link stickers to WhatsApp.</li>
          </ul>
        </section>

        {/* Section 4 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            LinkedIn for B2B Hyderabad Companies
          </h2>
          <p className="mb-4">
            Hyderabad is a recognized global technology powerhouse. If your company provides enterprise SaaS, cloud infrastructure, legal consulting, architectural services, or corporate training, LinkedIn is by far your most valuable acquisition channel.
          </p>
          <p className="mb-4">
            We build both corporate company page authority and executive founder profiles. Decision-makers in Hitech City and Financial District do not want to interact with sterile logos; they want to engage with founders, engineers, and strategists. We ghostwrite insightful case teardowns, industry trend critiques, and hiring culture narratives that attract corporate decision-makers directly to your inbox.
          </p>
        </section>

        {/* Mid-Page CTA */}
        <div className="bg-gradient-to-r from-bg-secondary via-bg-tertiary to-bg-secondary border border-border-soft p-8 md:p-10 rounded-3xl text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-accent text-xs font-bold uppercase tracking-wider mb-2">Build a Social Media Strategy That Works</p>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-white-soft">Want authentic engagement instead of empty likes?</h3>
            <p className="text-muted text-sm mt-1 max-w-xl">Let us conduct a free audit of your social channels and show you where you are leaking audience attention.</p>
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
            Facebook & Meta Advertising Campaigns
          </h2>
          <p className="mb-4">
            Organic reach is essential for brand credibility, but paid Meta advertising is how you scale predictable commercial enquiries. The Meta advertising ecosystem allows surgical geographic targeting: we can display ads specifically to married homeowners aged 30–50 living within a 5-kilometer radius of Kondapur or Kukatpally.
          </p>
          <p className="mb-4">
            We handle the full paid lifecycle: writing punchy direct-response ad copy, designing thumb-stopping visual creatives, setting up custom conversion pixels, and conducting A/B testing on audiences, creatives, and lead forms to minimize your cost per qualified enquiry.
          </p>
        </section>

        {/* Section 6 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Content Creation & Creative Production
          </h2>
          <p className="mb-4">
            High-converting social media cannot be created from generic Canva templates used by thousands of other businesses. Our internal design and editorial studio produces custom, on-brand creative collateral:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
            <div className="p-5 rounded-xl bg-bg-secondary border border-border-soft">
              <h3 className="font-bold text-white-soft text-base mb-1">Custom Graphic Typography</h3>
              <p className="text-muted text-xs leading-relaxed">
                Brand-aligned typographic posters, data charts, client testimonials, and product feature highlights with bespoke color palettes.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-bg-secondary border border-border-soft">
              <h3 className="font-bold text-white-soft text-base mb-1">Short-Form Motion & Video</h3>
              <p className="text-muted text-xs leading-relaxed">
                Video clip formatting, kinetic subtitles, background scoring, and pacing calibrated to hook viewers in the first 1.5 seconds.
              </p>
            </div>
          </div>
        </section>

        {/* Section 7 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Community Management & Inbound Enquiry Routing
          </h2>
          <p className="mb-4">
            When an interested buyer comments "Price please?" or sends a direct message asking about consultation fees, response speed is decisive. Research shows that responding within 15 minutes increases lead qualification rates significantly.
          </p>
          <p className="mb-4">
            Our team monitors your community interactions, responds to comments with professional composure, filters out spam bots, and swiftly routes warm enquiries straight into your sales pipeline or WhatsApp account.
          </p>
        </section>

        {/* Section 8 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Monthly Deliverables & Operational Workflow
          </h2>
          <p className="mb-4">
            We work through a structured, predictable monthly cadence so you are never left guessing what is being published:
          </p>
          <div className="space-y-3 pl-2 mb-4 text-sm">
            <div className="flex items-start gap-3">
              <CheckCircle2 size={18} className="text-accent shrink-0 mt-1" />
              <div><strong className="text-white-soft">Last Week of Month N-1:</strong> Monthly content calendar submitted for your review, including visual mockups, copy, and hashtag strategy.</div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 size={18} className="text-accent shrink-0 mt-1" />
              <div><strong className="text-white-soft">Collaborative Review:</strong> One structured feedback loop to refine messaging or incorporate seasonal business updates.</div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 size={18} className="text-accent shrink-0 mt-1" />
              <div><strong className="text-white-soft">Scheduled Automation:</strong> Approved content queued across native platform schedulers during peak engagement windows in India.</div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 size={18} className="text-accent shrink-0 mt-1" />
              <div><strong className="text-white-soft">End-of-Month Analytics:</strong> Objective performance breakdown analyzing top-performing posts, follower growth quality, and lead enquiries.</div>
            </div>
          </div>
        </section>

        {/* Section 9 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Hyderabad Industry Fit: Real Estate, Healthcare, Education, and Tech
          </h2>
          <p className="mb-4">
            We have tailored playbooks for Hyderabad’s most prominent commercial verticals:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
            <div className="p-5 rounded-2xl bg-bg-secondary border border-border-soft">
              <h3 className="font-bold text-white-soft mb-1 text-base">Real Estate & Architecture</h3>
              <p className="text-muted text-xs leading-relaxed">
                Virtual property tours, walkthrough Reels, site progress updates, and gated floor-plan downloads for premium developments across Tellapur, Mokila, and Gachibowli.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-bg-secondary border border-border-soft">
              <h3 className="font-bold text-white-soft mb-1 text-base">Healthcare & Specialist Clinics</h3>
              <p className="text-muted text-xs leading-relaxed">
                Doctor credentialing, patient education videos, myth-busting carousels, and discreet treatment explanations for clinics in Banjara Hills and Secunderabad.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-bg-secondary border border-border-soft">
              <h3 className="font-bold text-white-soft mb-1 text-base">Education & Overseas Consultancies</h3>
              <p className="text-muted text-xs leading-relaxed">
                Visa success stories, university intake deadlines, student testimonial videos, and direct webinar sign-up funnels for institutions in Ameerpet and Dilsukhnagar.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-bg-secondary border border-border-soft">
              <h3 className="font-bold text-white-soft mb-1 text-base">B2B SaaS & Technology Services</h3>
              <p className="text-muted text-xs leading-relaxed">
                Feature teardowns, founder podcasts, technical architecture diagrams, and LinkedIn thought leadership targeting enterprise procurement officers in Hitech City.
              </p>
            </div>
          </div>
        </section>

        {/* Section 10 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            Social Media Marketing Packages & Pricing in Hyderabad
          </h2>
          <p className="mb-6">
            Our social media retainers reflect actual production volume and strategic depth:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <h3 className="font-display text-lg font-bold text-white-soft mb-2">Essential Presence</h3>
              <p className="text-2xl font-bold text-accent mb-3">₹18,000 – ₹25,000 <span className="text-xs text-muted font-normal">/ month</span></p>
              <p className="text-xs text-muted mb-4">For local service businesses, clinics, and professionals seeking a consistent, polished social presence.</p>
              <ul className="text-xs space-y-2 text-white-soft/80">
                <li>• 12 custom designed posts / month</li>
                <li>• 2 edited short-form Reels</li>
                <li>• Platforms: Instagram & Facebook</li>
                <li>• Monthly performance review</li>
              </ul>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-accent/40 relative">
              <span className="absolute -top-3 right-6 bg-accent text-white-soft text-[0.65rem] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Most Popular</span>
              <h3 className="font-display text-lg font-bold text-white-soft mb-2">Growth & Conversion</h3>
              <p className="text-2xl font-bold text-accent mb-3">₹30,000 – ₹45,000 <span className="text-xs text-muted font-normal">/ month</span></p>
              <p className="text-xs text-muted mb-4">For ambitious brands, real estate firms, and growing consultancies actively acquiring clients on social.</p>
              <ul className="text-xs space-y-2 text-white-soft/80">
                <li>• 16–20 posts (including 6 edited Reels)</li>
                <li>• Instagram, Facebook & LinkedIn</li>
                <li>• Active community & DM management</li>
                <li>• Meta ad campaign structuring</li>
              </ul>
            </div>
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-soft">
              <h3 className="font-display text-lg font-bold text-white-soft mb-2">Authority Domination</h3>
              <p className="text-2xl font-bold text-accent mb-3">₹50,000 – ₹80,000+ <span className="text-xs text-muted font-normal">/ month</span></p>
              <p className="text-xs text-muted mb-4">For regional enterprises, multi-chain practices, and high-growth startups dominating category share.</p>
              <ul className="text-xs space-y-2 text-white-soft/80">
                <li>• Daily multi-format publishing & Reels</li>
                <li>• Full executive LinkedIn personal branding</li>
                <li>• Multi-variant paid social funnel design</li>
                <li>• Bi-weekly strategy sprint calls</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 11 */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-6 text-white-soft">
            How We Measure Performance Beyond Vanity Metrics
          </h2>
          <p className="mb-4">
            Follower counts and arbitrary likes do not pay your payroll. While audience growth is healthy, we prioritize commercial indicators:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted text-sm">
            <li><strong className="text-white-soft">Engagement Quality:</strong> Saves and shares—metrics indicating high value and intent to revisit.</li>
            <li><strong className="text-white-soft">Click-Through Velocity:</strong> Profile visits, website taps, and links clicked to view product portfolios.</li>
            <li><strong className="text-white-soft">Inbound Conversations:</strong> Qualified direct messages, WhatsApp clicks, and phone calls initiated from social content.</li>
          </ul>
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
            Elevate Your Social Presence in Hyderabad
          </h2>
          <p className="text-muted text-base max-w-2xl mx-auto mb-8 leading-relaxed">
            Stop wasting time on generic graphics that nobody sees. Partner with Digistellar for high-retention creative, strategic audience targeting, and real commercial leads.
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
              Request a Social Proposal <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
