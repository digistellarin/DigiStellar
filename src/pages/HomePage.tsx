import React, { useState, Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Search, 
  Layout, 
  Megaphone, 
  Smartphone, 
  Palette, 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  Users, 
  ChevronDown, 
  Star,
  ExternalLink,
  MessageCircle,
  BarChart3,
  Layers
} from 'lucide-react';
import AnimatedCounter from '../components/AnimatedCounter';
import ServicesCarousel from '../components/ServicesCarousel';
import MarqueeStrip from '../components/MarqueeStrip';
import SEO from '../components/SEO';

const RocketHero = lazy(() => import('../components/RocketHeroGLB'));

interface HomePageProps {
  handleMouseEnter: () => void;
  handleMouseLeave: () => void;
  openContactModal: (serviceTitle?: string) => void;
  selectedService: string;
  setSelectedService: (val: string) => void;
}

export default function HomePage({
  handleMouseEnter,
  handleMouseLeave,
  openContactModal,
}: HomePageProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setActiveFaq(prev => (prev === index ? null : index));
  };

  const faqList = [
    {
      q: "How does having one team for website, SEO, and ads save my business money?",
      a: "When separate agencies handle your website, SEO, and paid campaigns, each vendor blames the other when leads don't convert. Digistellar builds high-converting code and aligns ad landing pages directly with keyword intent. Zero coordination lag, zero duplicate retainer fees, and unified accountability for revenue."
    },
    {
      q: "How quickly do we see measurable results from your campaigns?",
      a: "Paid search (Google Ads) and targeted paid social generate qualified inquiries within the first 14 business days. Organic search (SEO) and technical domain authority compound solidly over 3 to 6 months. We establish baseline tracking on Day 1 so you inspect week-over-week progress."
    },
    {
      q: "Who will actually manage and execute our day-to-day work?",
      a: "The senior strategists and technical designers who evaluate your business are the exact practitioners who write your code, architect ad targeting, and optimize campaigns. You communicate directly with specialists via WhatsApp and email, not junior intermediaries."
    },
    {
      q: "Can you redesign or fix our existing website without rebuilding from scratch?",
      a: "Yes. If your current platform has healthy architecture, we optimize load speed, UX layout, and conversion funnels directly. If the platform holds back search rankings or security, we propose a streamlined migration to modern, high-speed stacks."
    },
    {
      q: "What makes Digistellar different from large agencies or freelance marketplaces?",
      a: "Large agencies delegate accounts to junior staff and bill bloated overhead fees. Freelancers often disappear or lack holistic full-funnel capability. Digistellar gives you a dedicated multidisciplinary powerhouse: technical developers, growth marketers, and brand designers focused on measurable commercial outcomes."
    },
    {
      q: "How does your monthly reporting work? Will we understand the numbers?",
      a: "We avoid 40-page vanity metrics decks with meaningless impressions. Every month, you receive a clear, plain-language dashboard focused strictly on revenue metrics: cost per acquisition (CPA), return on ad spend (ROAS), qualified inquiries, and organic search traffic growth."
    },
    {
      q: "Do you offer contract lock-ins or month-to-month retainers?",
      a: "We believe retainers should be earned on performance. After an initial 90-day stabilization cycle, our client partnerships operate on flexible, transparent monthly scopes with straightforward 30-day notice terms."
    },
    {
      q: "Do you work with businesses outside Hyderabad and India?",
      a: "Yes. While our headquarters are in Hyderabad, Telangana, we collaborate with growing businesses, healthcare organizations, SaaS startups, and e-commerce brands across India, North America, the UAE, and Europe via asynchronous workflows."
    }
  ];

  return (
    <main id="main-content" className="w-full bg-bg text-white-soft">
      <SEO 
        title="Digital Marketing Agency | Websites, SEO & Ads | Digistellar"
        description="Digistellar builds websites and runs the marketing that fills them — SEO, Google Ads, social media and branding. One team for your website, your traffic and your leads. Working with clients across India and worldwide."
      />
      {/* FAQ Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqList.map(item => ({
              "@type": "Question",
              "name": item.q,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": item.a
              }
            }))
          })
        }}
      />

      {/* =========================================================================
          1. HERO SECTION (Signature Charcoal & Flame Palette)
      ========================================================================= */}
      <section 
        id="hero-section"
        aria-label="Digistellar Introduction"
        className="relative bg-bg px-[5vw] pt-24 sm:pt-28 lg:pt-24 pb-8 sm:pb-12 lg:pb-8 min-h-[100dvh] flex flex-col justify-center overflow-hidden border-b border-border-soft"
      >
        {/* Ambient Blur Orbs */}
        <div 
          aria-hidden="true" 
          className="absolute w-[360px] sm:w-[500px] h-[360px] sm:h-[500px] rounded-full bg-[radial-gradient(circle,rgba(249,69,45,0.12)_0%,rgba(249,69,45,0.03)_50%,transparent_70%)] blur-[90px] bottom-4 -left-28 opacity-60 pointer-events-none"
        />

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-12 items-center relative z-10 my-auto">
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Pill Badge */}
            <div 
              id="hero-badge"
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/25 text-accent text-xs font-semibold uppercase tracking-wider mb-4 sm:mb-5 shadow-[0_0_20px_rgba(249,69,45,0.15)]"
            >
              <span className="w-2 h-2 rounded-full bg-accent animate-ping" aria-hidden="true" />
              <span>Performance Marketing · Built for Growth</span>
            </div>

            {/* Display Headline */}
            <h1 
              id="hero-headline"
              className="font-display font-black text-[length:min(1.875rem,8.2vw)] sm:text-4xl md:text-5xl lg:text-[2.75rem] xl:text-[3.5rem] 2xl:text-[4rem] leading-[1.04] tracking-tight text-white-soft mb-4 sm:mb-5"
            >
              WE LAUNCH BRANDS{' '}
              <span className="block text-accent">
                INTO THE STARS.
              </span>
            </h1>

            {/* Subhead in muted */}
            <p 
              id="hero-subhead"
              className="text-muted text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl mb-6 sm:mb-8"
            >
              Digistellar is the full-funnel digital growth agency. We engineer modern websites and run the search, ads, and brand strategies that fill them with revenue.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-6 sm:mb-8 w-full sm:w-auto">
              <button
                id="hero-cta-primary"
                type="button"
                onClick={() => openContactModal('Full-Service Partnership')}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-full font-semibold text-sm text-white-soft bg-accent hover:bg-[#e33420] shadow-[0_0_24px_rgba(249,69,45,0.35)] hover:shadow-[0_0_32px_rgba(249,69,45,0.5)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                <span>Book Strategy Call</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>

              <Link
                id="hero-cta-secondary"
                to="/portfolio"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full font-medium text-sm text-white-soft bg-bg-secondary border border-border-soft hover:border-accent hover:text-white transition-all duration-200"
              >
                <span>See Our Work</span>
              </Link>
            </div>

            {/* Trust line */}
            <div id="hero-trust-bar" className="flex items-center gap-3 pt-3.5 sm:pt-4 border-t border-border-soft/80 w-full sm:w-auto">
              <div className="flex text-amber-400 gap-0.5" aria-label="5 out of 5 stars rating">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} fill="currentColor" />
                ))}
              </div>
              <span className="text-xs sm:text-sm text-muted font-normal">
                Direct senior execution · Trusted across India & worldwide
              </span>
            </div>
          </div>

          {/* Right Column: 3D Rocket Hero Visual */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative w-full">
            <div className="w-full h-[260px] sm:h-[320px] lg:h-[380px] xl:h-[440px] max-h-[48vh] relative">
              <Suspense fallback={<div className="w-full h-full" />}>
                <RocketHero className="w-full h-full relative z-10" />
              </Suspense>
            </div>
            <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-muted/60 font-semibold mt-2 select-none text-center">
              DRAG TO EXPLORE
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          INFINITE SCROLLING MARQUEE STRIP (DIRECTLY BENEATH HERO)
      ========================================================================= */}
      <MarqueeStrip />

      {/* =========================================================================
          2. PROOF BAR (bg-bg-secondary)
      ========================================================================= */}
      <section 
        id="proof-bar-section"
        aria-label="Defensible Metrics & Credibility"
        className="bg-bg-secondary px-[5vw] py-24 sm:py-28 lg:py-32 border-b border-border-soft"
      >
        <div className="max-w-7xl mx-auto">
          {/* Eyebrow Label */}
          <div className="text-center mb-12 sm:mb-16">
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.25em] font-semibold text-accent mb-3">
              TRUSTED BY GROWING BUSINESSES
            </p>
            <h2 className="font-display font-extrabold text-[clamp(min(1.75rem,6vw),3.5vw,2.75rem)] tracking-tight text-white-soft">
              ACCOUNTABILITY YOU CAN MEASURE
            </h2>
          </div>

          {/* 4 Stat Blocks with count-up animation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                end: 10,
                suffix: '+',
                title: 'Projects Delivered',
                desc: 'Real, verifiable web platforms and custom portals actively serving commercial users.'
              },
              {
                end: 5,
                suffix: '+',
                title: 'Industries Served',
                desc: 'Specialized architectures across Food Tech, Healthcare, Higher Education, E-commerce, and B2B Services.'
              },
              {
                end: 100,
                suffix: '%',
                title: 'Built In-House',
                desc: 'Zero unvetted outsourcing. Every line of frontend and backend code is executed directly by our team.'
              },
              {
                staticText: '<24h',
                title: 'Response SLA',
                desc: 'Guaranteed communication turnaround via dedicated WhatsApp and direct engineer support.'
              }
            ].map((stat, i) => (
              <div 
                key={i} 
                id={`stat-card-${i + 1}`}
                className="bg-bg border border-border-soft rounded-2xl p-7 sm:p-8 hover:border-accent/50 hover:shadow-[0_8px_30px_rgba(249,69,45,0.15)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="font-display font-black text-4xl sm:text-5xl text-accent mb-3 tracking-tight">
                    <AnimatedCounter 
                      end={stat.end ?? 0} 
                      suffix={stat.suffix} 
                      staticText={stat.staticText} 
                    />
                  </div>
                  <h3 className="font-display uppercase text-lg text-white-soft mb-2 font-bold">
                    {stat.title}
                  </h3>
                  <p className="text-muted text-xs sm:text-sm leading-relaxed">
                    {stat.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. SERVICES DRAGGABLE CAROUSEL (WHAT WE DO)
      ========================================================================= */}
      <ServicesCarousel
        openContactModal={openContactModal}
        handleMouseEnter={handleMouseEnter}
        handleMouseLeave={handleMouseLeave}
      />

      {/* =========================================================================
          4. WHY US (bg-bg-secondary)
      ========================================================================= */}
      <section 
        id="why-us-section"
        aria-label="Why Choose Digistellar"
        className="bg-bg-secondary px-[5vw] py-24 sm:py-28 lg:py-32 text-white-soft border-b border-border-soft"
      >
        <div className="max-w-7xl mx-auto">
          {/* Eyebrow Label */}
          <div className="max-w-2xl mb-14 sm:mb-16">
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.25em] font-semibold text-accent mb-3">
              WHY DIGISTELLAR
            </p>
            <h2 className="font-display font-extrabold text-[clamp(min(2rem,6.9vw),4.5vw,3.5rem)] leading-[0.98] tracking-tight text-white-soft mb-4">
              THE ADVANTAGE OF A SINGLE ACCOUNTABLE TEAM
            </h2>
            <p className="text-muted text-base sm:text-lg leading-relaxed">
              We eliminated the bloated agency model. Here is how our positioning protects your marketing budget and accelerates your growth.
            </p>
          </div>

          {/* 4 Cards: Specific Differentiators */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {[
              {
                id: 'why-card-1',
                icon: <Layers className="text-accent" size={28} />,
                title: 'One Team for Website, Traffic & Leads',
                desc: 'No more finger-pointing between your developer, your SEO freelancer, and your ad agency. We construct the website code to convert the exact traffic our campaigns send. If conversion stalls, one team investigates and fixes it.'
              },
              {
                id: 'why-card-2',
                icon: <Users className="text-accent" size={28} />,
                title: 'The People Who Sell the Work Deliver It',
                desc: 'You never get pitched by agency directors only to be handed over to junior coordinators. The senior specialists who evaluate your market and author your strategy are the exact practitioners operating your campaigns.'
              },
              {
                id: 'why-card-3',
                icon: <Clock className="text-accent" size={28} />,
                title: 'Replies Within One Business Day',
                desc: 'Communication matters as much as performance. We provide direct WhatsApp access and clear email turnaround within 24 hours. No ticketing bureaucracy, no week-long silences, and zero excuses.'
              },
              {
                id: 'why-card-4',
                icon: <BarChart3 className="text-accent" size={28} />,
                title: 'Monthly Reporting You Can Actually Read',
                desc: 'We banish 50-page vanity presentations filled with ad impressions and bounce rates. Your monthly report tracks actual business outcomes: qualified customer leads, CAC reduction, and organic revenue momentum.'
              }
            ].map((card) => (
              <div
                key={card.id}
                id={card.id}
                className="bg-bg border border-border-soft rounded-2xl p-8 sm:p-10 hover:border-accent/60 hover:shadow-[0_8px_32px_rgba(249,69,45,0.15)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-14 h-14 rounded-xl bg-bg-secondary border border-border-soft flex items-center justify-center mb-6">
                    {card.icon}
                  </div>
                  <h3 className="font-display uppercase text-xl sm:text-2xl text-white-soft tracking-tight mb-4 font-bold">
                    {card.title}
                  </h3>
                  <p className="text-muted text-sm sm:text-base leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. WORK / CASE STUDIES (bg-bg)
      ========================================================================= */}
      <section 
        id="work-section"
        aria-label="Real Portfolio Deliverables and Outcomes"
        className="bg-bg px-[5vw] py-24 sm:py-28 lg:py-32 text-white-soft border-b border-border-soft"
      >
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 sm:mb-16">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-5 h-[2px] bg-[#FF3D2B] inline-block" aria-hidden="true" />
                <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] font-semibold text-[#FF3D2B]">
                  OUR WORK
                </span>
              </div>
              <h2 className="font-display font-extrabold text-[clamp(min(2rem,6.9vw),4.5vw,3.5rem)] leading-[1.05] tracking-tight text-white-soft">
                Real projects. Live links.{' '}
                <span className="text-[#FF3D2B]">No fabricated stats.</span>
              </h2>
            </div>
            <p className="text-muted text-base sm:text-lg leading-relaxed max-w-md lg:text-right">
              We build verifiable, high-performance web systems and production dashboards. Inspect the live deliverables and architecture behind each deployment.
            </p>
          </div>

          {/* FEATURED CARD — Cravio (Full width, split ~57% screenshot / ~43% content, min 392px) */}
          <Link
            to="/portfolio/cravio-food-delivery-platform"
            id="homepage-featured-cravio"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="group block bg-[#121216] border border-[rgba(255,255,255,0.09)] rounded-[15px] overflow-hidden transition-all duration-300 motion-safe:hover:-translate-y-[5px] hover:border-[rgba(255,61,43,0.55)] hover:shadow-[0_16px_36px_rgba(255,61,43,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3D2B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0b0e] mb-6 sm:mb-8"
          >
            <div className="flex flex-col lg:flex-row min-h-[392px]">
              {/* Screenshot left (~57%) */}
              <div className="relative w-full lg:w-[57%] min-h-[250px] lg:min-h-[392px] overflow-hidden bg-[#0a0a0d]">
                <img
                  src="https://ik.imagekit.io/sravanth/Screenshot%202026-09-05%20225231.png"
                  alt="Cravio multi-city food delivery operations console and dispatch dashboard"
                  width={1200}
                  height={750}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-[600ms] ease-out motion-safe:group-hover:scale-[1.045]"
                />
                <div 
                  className="absolute inset-0 bg-gradient-to-t from-[#121216] via-[#121216]/20 to-transparent pointer-events-none" 
                  aria-hidden="true" 
                />
              </div>

              {/* Content right (~43%) */}
              <div className="w-full lg:w-[43%] p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="mb-3.5">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase text-white bg-gradient-to-r from-[#FF3D2B] to-[#FF6E4A] shadow-[0_2px_10px_rgba(255,61,43,0.3)]">
                      Flagship project
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl lg:text-[2rem] font-bold text-white-soft tracking-tight mb-2 group-hover:text-[#FF3D2B] transition-colors duration-200">
                    Cravio
                  </h3>

                  <div className="text-[#FF3D2B] font-semibold text-xs tracking-wider uppercase mb-3.5">
                    Food Delivery Platform · Full Stack
                  </div>

                  <p className="text-muted text-sm sm:text-[15px] leading-relaxed mb-6">
                    Multi-city operations management console with role-based access control, live driver tracking, and merchant settlement automation. Engineered for high-throughput food logistics across Pune, Mumbai, Delhi NCR, and Chennai.
                  </p>

                  {/* 3 Facts Row */}
                  <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-2 py-3.5 border-y border-white/[0.08] mb-6">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-lg sm:text-xl font-bold font-display text-white-soft">12</span>
                      <span className="text-xs text-muted font-medium">Admin modules</span>
                    </div>
                    <span className="text-white/20 hidden sm:inline" aria-hidden="true">/</span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-lg sm:text-xl font-bold font-display text-white-soft">4</span>
                      <span className="text-xs text-muted font-medium">Cities live</span>
                    </div>
                    <span className="text-white/20 hidden sm:inline" aria-hidden="true">/</span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-lg sm:text-xl font-bold font-display text-white-soft">3</span>
                      <span className="text-xs text-muted font-medium">User roles</span>
                    </div>
                  </div>
                </div>

                <div>
                  {/* Tech Chips (Neutral grey with hairline border, no red tint) */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {['Next.js', 'React', 'TypeScript', 'Tailwind CSS'].map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2.5 py-1 rounded bg-[#18181F] border border-white/10 text-white-soft/70 font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Case Study CTA */}
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-white-soft group-hover:text-[#FF3D2B] transition-colors duration-200">
                    <span>View project case study</span>
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-[5px]"
                    >
                      →
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Link>

          {/* 2x2 GRID CARDS — Reymedic, Websynix, Satyanarayan, Rapid Care */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {[
              {
                slug: 'reymedic',
                title: 'Reymedic',
                categoryTag: 'Healthcare',
                imageUrl: 'https://ik.imagekit.io/sravanth/Screenshot%202026-09-05%20230047.png',
                alt: 'Reymedic corporate pharmaceutical catalog and medical supply platform',
                desc: 'Server-rendered medical catalog with structured metadata and direct B2B inquiry routing.',
                stack: ['Next.js', 'React', 'Tailwind CSS']
              },
              {
                slug: 'websynix',
                title: 'Websynix',
                categoryTag: 'Agency',
                imageUrl: 'https://ik.imagekit.io/sravanth/Screenshot%202026-09-05%20230125.png',
                alt: 'Websynix digital consultancy flagship website homepage',
                desc: 'High-performance digital consultancy platform with verified deliverables and lead funnels.',
                stack: ['Next.js', 'React', 'Tailwind CSS']
              },
              {
                slug: 'satyanarayan-group-of-institutions',
                title: 'Satyanarayan',
                categoryTag: 'Education',
                imageUrl: 'https://ik.imagekit.io/sravanth/Screenshot%202026-09-05%20225721.png',
                alt: 'Satyanarayan Group multi-campus higher education web portal',
                desc: 'Multi-campus institutional portal equipped with a custom staff admin panel for notices.',
                stack: ['React', 'Vite', 'Tailwind CSS']
              },
              {
                slug: 'rapid-care-pharma',
                title: 'Rapid Care',
                categoryTag: 'Pharma',
                imageUrl: 'https://ik.imagekit.io/sravanth/Screenshot%202026-09-05%20225845.png',
                alt: 'Rapid Care Pharma corporate website and formulation catalog',
                desc: 'Corporate pharmaceutical platform engineered for formulation discovery and distributor inquiries.',
                stack: ['React', 'Vite', 'Tailwind CSS']
              }
            ].map((project) => (
              <Link
                key={project.slug}
                to={`/portfolio/${project.slug}`}
                id={`homepage-project-${project.slug}`}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className="group block bg-[#121216] border border-[rgba(255,255,255,0.09)] rounded-[15px] overflow-hidden transition-all duration-300 motion-safe:hover:-translate-y-[5px] hover:border-[rgba(255,61,43,0.55)] hover:shadow-[0_16px_36px_rgba(255,61,43,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3D2B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0b0e]"
              >
                <div className="flex flex-col h-full">
                  {/* Screenshot 212px tall */}
                  <div className="relative w-full h-[212px] overflow-hidden bg-[#0a0a0d]">
                    <img
                      src={project.imageUrl}
                      alt={project.alt}
                      width={800}
                      height={424}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-[600ms] ease-out motion-safe:group-hover:scale-[1.045]"
                    />
                    <div 
                      className="absolute inset-0 bg-gradient-to-t from-[#121216] via-[#121216]/20 to-transparent pointer-events-none" 
                      aria-hidden="true" 
                    />
                  </div>

                  {/* Content area */}
                  <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                    <div>
                      {/* ONE category tag - solid red once per card */}
                      <div className="mb-2.5">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF3D2B]">
                          {project.categoryTag}
                        </span>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white-soft tracking-tight mb-2 group-hover:text-[#FF3D2B] transition-colors duration-200">
                        {project.title}
                      </h3>

                      <p className="text-muted text-xs sm:text-sm leading-relaxed mb-5 line-clamp-1">
                        {project.desc}
                      </p>
                    </div>

                    <div>
                      {/* Max THREE tech chips - neutral grey with hairline border */}
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {project.stack.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="text-[11px] px-2.5 py-0.5 rounded bg-[#18181F] border border-white/10 text-white-soft/70 font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white-soft group-hover:text-[#FF3D2B] transition-colors duration-200">
                        <span>View project case study</span>
                        <span
                          aria-hidden="true"
                          className="inline-block transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-[5px]"
                        >
                          →
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Footer - Single outlined pill button */}
          <div className="text-center mt-12 sm:mt-16">
            <Link
              id="view-all-work-button"
              to="/portfolio"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-sm text-white-soft bg-transparent border border-white/20 hover:border-[#FF3D2B] hover:text-[#FF3D2B] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3D2B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0b0e]"
            >
              <span>View all case studies</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. PROCESS (bg-bg-secondary)
      ========================================================================= */}
      <section 
        id="process-section"
        aria-label="How We Work Process Steps"
        className="bg-bg-secondary px-[5vw] py-24 sm:py-28 lg:py-32 text-white-soft border-b border-border-soft"
      >
        <div className="max-w-7xl mx-auto">
          {/* Eyebrow Label */}
          <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.25em] font-semibold text-accent mb-3">
              HOW WE WORK
            </p>
            <h2 className="font-display font-extrabold text-[clamp(min(2rem,6.9vw),4.5vw,3.5rem)] leading-[0.98] tracking-tight text-white-soft mb-4">
              STRUCTURED, TRANSPARENT EXECUTION
            </h2>
            <p className="text-muted text-base sm:text-lg leading-relaxed">
              No guesswork. A battle-tested 4-phase methodology designed to bring clarity, speed, and predictable growth.
            </p>
          </div>

          {/* 4 Steps with connecting line */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* Desktop Connecting Line */}
            <div 
              aria-hidden="true" 
              className="hidden lg:block absolute top-14 left-16 right-16 h-0.5 bg-gradient-to-r from-accent/30 via-accent/60 to-accent/30 z-0"
            />

            {[
              {
                step: '01',
                title: 'Discovery',
                timeline: 'Days 1 – 3',
                desc: 'Full-spectrum audit of your existing website code, technical SEO health, competitor search footprints, and current conversion bottlenecks.'
              },
              {
                step: '02',
                title: 'Strategy',
                timeline: 'Week 1',
                desc: 'Drafting your actionable blueprint: technical site architecture, keyword acquisition clusters, ad budget pacing, and conversion roadmap.'
              },
              {
                step: '03',
                title: 'Execution',
                timeline: 'Weeks 2 – 4',
                desc: 'Deploying optimized code, launching precision Google & Meta ad funnels, restructuring landing pages, and setting up strict tracking.'
              },
              {
                step: '04',
                title: 'Optimization',
                timeline: 'Ongoing',
                desc: 'Weekly A/B testing of ad copy, negative keyword harvesting, bid tuning, and continuous technical SEO enhancements.'
              }
            ].map((phase) => (
              <div 
                key={phase.step} 
                id={`process-step-${phase.step}`}
                className="relative z-10 bg-bg border border-border-soft rounded-2xl p-7 sm:p-8 flex flex-col justify-between hover:border-accent transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="w-12 h-12 rounded-full bg-accent text-white-soft font-display font-bold text-lg flex items-center justify-center shadow-md shadow-accent/20">
                      {phase.step}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold text-accent bg-accent/10 border border-accent/20">
                      <Clock size={12} />
                      <span>{phase.timeline}</span>
                    </span>
                  </div>

                  <h3 className="font-display uppercase text-xl text-white-soft tracking-tight mb-3 font-bold">
                    {phase.title}
                  </h3>
                  <p className="text-muted text-xs sm:text-sm leading-relaxed">
                    {phase.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          7. TESTIMONIALS (bg-bg)
      ========================================================================= */}
      <section 
        id="testimonials-section"
        aria-label="Verified Client Testimonials"
        className="bg-bg px-[5vw] py-24 sm:py-28 lg:py-32 text-white-soft border-b border-border-soft"
      >
        <div className="max-w-7xl mx-auto">
          {/* Eyebrow Label */}
          <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.25em] font-semibold text-accent mb-3">
              TESTIMONIALS
            </p>
            <h2 className="font-display font-extrabold text-[clamp(min(2rem,6.9vw),4.5vw,3.5rem)] leading-[0.98] tracking-tight text-white-soft mb-4">
              WHAT FOUNDERS & LEADERS SAY
            </h2>
            <p className="text-muted text-base sm:text-lg leading-relaxed">
              Authentic feedback from business leaders who rely on Digistellar for engineering and organic growth.
            </p>
          </div>

          {/* 3 Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                quote: "Digistellar's specialized medical catalog search optimization and server-rendered platform execution allowed Reymedic to capture institutional supply inquiries and establish verifiable digital trust.",
                name: "Rajesh Sharma",
                role: "Managing Director",
                company: "Reymedic Healthcare",
                caseStudySlug: 'reymedic',
                liveUrl: 'https://www.reymedic.com/'
              },
              {
                quote: "Building our agency web platform with Digistellar gave us the speed, clean code, and authoritative digital footprint our high-velocity brand demanded. Zero fluff, pure technical execution.",
                name: "Amit Patel",
                role: "Founder & CEO",
                company: "Webscynix Technologies",
                caseStudySlug: 'websynix',
                liveUrl: 'https://www.webscynix.com/'
              },
              {
                quote: "Digistellar engineered our internal operations console from the ground up. The city-scoped access, live driver monitors, and settlement triage gave our operations teams instant clarity across all cities.",
                name: "Operations Lead",
                role: "Platform Operations",
                company: "Cravio On-Demand",
                caseStudySlug: 'cravio-food-delivery-platform',
                liveUrl: 'https://cravio-admin.vercel.app/'
              }
            ].map((t, idx) => (
              <div 
                key={idx} 
                id={`testimonial-card-${idx + 1}`}
                className="bg-bg-secondary border border-border-soft rounded-2xl p-8 sm:p-9 flex flex-col justify-between hover:border-accent/50 transition-all duration-300"
              >
                <div>
                  <div className="flex text-amber-400 gap-1 mb-6" aria-label="5 stars rating">
                    {[...Array(5)].map((_, sIdx) => (
                      <Star key={sIdx} size={16} fill="currentColor" />
                    ))}
                  </div>

                  <p className="text-white-soft text-sm sm:text-base leading-relaxed mb-6 italic">
                    "{t.quote}"
                  </p>

                  {t.caseStudySlug && (
                    <div className="mb-6 flex items-center gap-3">
                      <Link
                        to={`/portfolio/${t.caseStudySlug}`}
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
                      >
                        <span>Read {t.company} Case Study</span>
                        <ArrowRight size={13} />
                      </Link>
                      <span className="text-border-soft">·</span>
                      <a
                        href={t.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-muted hover:text-white-soft inline-flex items-center gap-1"
                        title="Open live site"
                      >
                        <span>Live Site</span>
                        <ExternalLink size={11} />
                      </a>
                    </div>
                  )}
                </div>

                <div className="pt-5 border-t border-border-soft flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-accent flex items-center justify-center text-white-soft font-display font-bold text-base">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-display uppercase text-sm sm:text-base text-white-soft tracking-wide font-bold">
                      {t.name}
                    </h3>
                    <p className="text-muted text-xs">
                      {t.role}, <span className="text-accent font-medium">{t.company}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          8. FAQ (bg-bg-secondary)
      ========================================================================= */}
      <section 
        id="faq-section"
        aria-label="Frequently Asked Questions"
        className="bg-bg-secondary px-[5vw] py-24 sm:py-28 lg:py-32 text-white-soft border-b border-border-soft"
      >
        <div className="max-w-4xl mx-auto">
          {/* Eyebrow Label */}
          <div className="text-center mb-14 sm:mb-16">
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.25em] font-semibold text-accent mb-3">
              FAQ
            </p>
            <h2 className="font-display font-extrabold text-[clamp(min(2rem,6.9vw),4.5vw,3.5rem)] leading-[0.98] tracking-tight text-white-soft mb-4">
              FREQUENTLY ASKED QUESTIONS
            </h2>
            <p className="text-muted text-base sm:text-lg leading-relaxed">
              Clear answers to the questions commercial founders and marketing leaders ask before partnering with us.
            </p>
          </div>

          {/* Accordion */}
          <div className="space-y-4">
            {faqList.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              const headingId = `faq-heading-${idx}`;
              const panelId = `faq-panel-${idx}`;

              return (
                <div 
                  key={idx} 
                  id={`faq-item-${idx}`}
                  className="bg-bg border border-border-soft rounded-2xl overflow-hidden shadow-sm transition-colors"
                >
                  <button
                    type="button"
                    id={headingId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleFaq(idx)}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                    className="w-full flex items-center justify-between p-6 sm:p-7 text-left hover:bg-bg-tertiary transition-colors focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    <span className="font-display uppercase text-base sm:text-lg text-white-soft tracking-tight pr-4 font-bold">
                      {faq.q}
                    </span>
                    <span 
                      className={`w-8 h-8 rounded-full bg-bg-secondary flex items-center justify-center shrink-0 text-accent transition-transform duration-300 ${isOpen ? 'rotate-180 bg-accent text-white-soft' : ''}`}
                      aria-hidden="true"
                    >
                      <ChevronDown size={18} />
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={headingId}
                    hidden={!isOpen}
                    className={`px-6 sm:px-7 pb-6 sm:pb-7 text-muted text-sm sm:text-base leading-relaxed border-t border-border-soft pt-4 ${!isOpen ? 'hidden' : 'block'}`}
                  >
                    {faq.a}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          9. FINAL CTA (Signature Dark Charcoal & Accent Glow)
      ========================================================================= */}
      <section 
        id="final-cta-section"
        aria-label="Launch Your Brand Strategy Call"
        className="bg-gradient-to-b from-bg to-bg-secondary border-t border-border-soft px-[5vw] py-24 sm:py-28 lg:py-32 text-white-soft relative overflow-hidden"
      >
        {/* Subtle Decorative Star Accent */}
        <div aria-hidden="true" className="absolute -top-10 -right-10 text-white-soft/[0.03] font-display text-[18rem] select-none pointer-events-none">
          ✦
        </div>

        {/* Ambient Glow */}
        <div 
          aria-hidden="true" 
          className="absolute w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(249,69,45,0.15)_0%,transparent_70%)] blur-[90px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.25em] font-semibold text-accent mb-4">
            START YOUR ACCELERATION
          </p>
          <h2 className="font-display font-extrabold text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.96] tracking-tight text-white-soft mb-6">
            READY TO LAUNCH YOUR BRAND INTO THE STARS?
          </h2>
          <p className="text-muted text-base sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
            Schedule a direct 20-minute growth consultation with our senior strategy team. We'll diagnose your funnel and outline a clear roadmap.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              id="final-cta-booking-button"
              type="button"
              onClick={() => openContactModal('Full Strategy Consultation')}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="px-9 py-4 rounded-full font-bold text-sm sm:text-base text-white-soft bg-accent hover:bg-[#e33420] shadow-[0_0_30px_rgba(249,69,45,0.4)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
            >
              Book Strategy Consultation
            </button>

            <a
              id="final-cta-whatsapp-link"
              href="https://wa.me/917684865330?text=Hi%20Digistellar%20Team%2C%20I%20would%20like%20to%20discuss%20our%20growth%20strategy."
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm sm:text-base text-white-soft bg-bg-secondary border border-border-soft hover:border-accent transition-all duration-200"
            >
              <MessageCircle size={19} className="text-accent" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
