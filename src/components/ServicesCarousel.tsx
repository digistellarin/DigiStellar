import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { 
  Search, 
  Layout, 
  Megaphone, 
  Share2, 
  Palette, 
  FileText, 
  ArrowRight, 
  Check, 
  Sparkles,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface ServiceItem {
  number: string;
  title: string;
  href: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  desc: string;
  bullets: string[];
  isFeatured?: boolean;
}

const servicesData: ServiceItem[] = [
  {
    number: '01',
    title: 'SEO & Organic Growth',
    href: '/seo-services',
    icon: Search,
    desc: 'Rank higher and get found by people already searching for what you do.',
    bullets: [
      'Technical SEO audit and site health fixes',
      'Keyword and search-intent research',
      'Local SEO and Google Business Profile'
    ]
  },
  {
    number: '02',
    title: 'Website Design & Development',
    href: '/website-design-and-development',
    icon: Layout,
    desc: 'Fast, mobile-first websites built to convert visitors, not just look good.',
    bullets: [
      'Conversion-focused design and UX',
      'Full frontend and backend development',
      'Core Web Vitals and speed optimisation'
    ]
  },
  {
    number: '03',
    title: 'Paid Advertising',
    href: '/google-ads-management',
    icon: Megaphone,
    isFeatured: true,
    desc: 'Google and Meta campaigns where every rupee is tracked back to an enquiry.',
    bullets: [
      'Search, display and remarketing campaigns',
      'Audience research and targeting',
      'Conversion tracking that actually works'
    ]
  },
  {
    number: '04',
    title: 'Social Media Management',
    href: '/social-media-marketing',
    icon: Share2,
    desc: 'Content and community that turn followers into customers.',
    bullets: [
      'Content calendar and creative production',
      'Instagram, Facebook and LinkedIn',
      'Community management and reporting'
    ]
  },
  {
    number: '05',
    title: 'Brand Identity & Design',
    href: '/branding-and-logo-design',
    icon: Palette,
    desc: 'Logos and brand systems that make you look established.',
    bullets: [
      'Logo design and visual identity',
      'Brand guidelines and colour systems',
      'Collateral and template kits'
    ]
  },
  {
    number: '06',
    title: 'Content Marketing',
    href: '/content-marketing',
    icon: FileText,
    desc: 'Content that builds trust at scale and brings the right people in.',
    bullets: [
      'Blog and long-form content',
      'Email sequences and newsletters',
      'Case studies and thought leadership'
    ]
  }
];

interface ServicesCarouselProps {
  openContactModal?: (serviceTitle?: string) => void;
  handleMouseEnter?: () => void;
  handleMouseLeave?: () => void;
}

export default function ServicesCarousel({
  openContactModal,
  handleMouseEnter,
  handleMouseLeave
}: ServicesCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);

  const [isDesktop, setIsDesktop] = useState(false);
  const [maxScrollDistance, setMaxScrollDistance] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Check responsive dimensions: activate sticky parallax on desktop
  useEffect(() => {
    const checkResponsive = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(motionQuery.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    checkResponsive();
    window.addEventListener('resize', checkResponsive);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      window.removeEventListener('resize', checkResponsive);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  // Calculate track travel distance on desktop
  const calculateDistance = useCallback(() => {
    if (!trackRef.current) return;
    const trackWidth = trackRef.current.scrollWidth;
    const windowWidth = window.innerWidth;
    // Total distance needed for the last card (closer card) to be comfortably displayed
    const distance = Math.max(0, trackWidth - windowWidth + 100);
    setMaxScrollDistance(distance);
  }, []);

  useEffect(() => {
    calculateDistance();
    window.addEventListener('resize', calculateDistance);
    const timeout = setTimeout(calculateDistance, 400);

    return () => {
      window.removeEventListener('resize', calculateDistance);
      clearTimeout(timeout);
    };
  }, [calculateDistance]);

  // Framer Motion Scroll Setup for Desktop
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  const rawX = useTransform(
    scrollYProgress,
    [0, 1],
    [0, prefersReducedMotion ? 0 : -maxScrollDistance]
  );

  const smoothX = useSpring(rawX, {
    stiffness: 90,
    damping: 24,
    mass: 0.35,
    restDelta: 0.001
  });

  // Manual arrow navigation
  const handleNavClick = (direction: 'prev' | 'next') => {
    if (isDesktop && containerRef.current) {
      const containerTop = containerRef.current.offsetTop;
      const containerHeight = containerRef.current.offsetHeight - window.innerHeight;
      const step = containerHeight / 6;
      const targetScroll = direction === 'next' 
        ? Math.min(containerTop + containerHeight, window.scrollY + step)
        : Math.max(containerTop, window.scrollY - step);

      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    } else if (mobileTrackRef.current) {
      const delta = direction === 'next' ? 300 : -300;
      mobileTrackRef.current.scrollBy({ left: delta, behavior: 'smooth' });
    }
  };

  return (
    <div
      ref={containerRef}
      id="services-section"
      className={`relative bg-bg border-b border-border-soft ${
        isDesktop ? 'h-[250vh]' : 'h-auto py-16 sm:py-20'
      }`}
    >
      {/* Sticky viewport on desktop: centered vertically with safe top padding to clear the 70px fixed navbar */}
      <div
        className={`${
          isDesktop
            ? 'sticky top-0 h-screen flex flex-col justify-center pt-20 pb-8 overflow-hidden'
            : 'relative w-full overflow-hidden'
        }`}
      >
        {/* Ambient subtle background glow */}
        <div 
          aria-hidden="true" 
          className="absolute top-1/4 -right-32 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" 
        />

        {/* =====================================================================
            SECTION HEADER (Compact layout to guarantee cards fit on all screens)
        ===================================================================== */}
        <div className="w-full max-w-7xl mx-auto px-[5vw] mb-3 sm:mb-4 lg:mb-5 shrink-0">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div>
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] font-semibold text-accent mb-1 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span>WHAT WE DO</span>
              </p>
              <h2 className="font-display uppercase font-extrabold text-2xl sm:text-3xl lg:text-[2.2rem] leading-none tracking-tight text-white-soft">
                FULL-SERVICE DIGITAL GROWTH
              </h2>
            </div>

            <div className="flex items-center gap-3 shrink-0 self-start md:self-end">
              {/* Arrow navigation buttons */}
              <div className="flex items-center gap-2 mr-1">
                <button
                  type="button"
                  onClick={() => handleNavClick('prev')}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  aria-label="Previous service"
                  className="w-8 h-8 rounded-full border border-border-soft bg-bg-secondary flex items-center justify-center text-muted hover:text-white-soft hover:border-accent transition-colors"
                >
                  <ChevronLeft size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick('next')}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  aria-label="Next service"
                  className="w-8 h-8 rounded-full border border-border-soft bg-bg-secondary flex items-center justify-center text-muted hover:text-white-soft hover:border-accent transition-colors"
                >
                  <ChevronRight size={15} />
                </button>
              </div>

              <Link
                to="/services"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-accent hover:text-white-soft transition-colors group"
              >
                <span>All services</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>

        {/* =====================================================================
            THE CAROUSEL TRACK (transform on desktop, native swipe on mobile)
        ===================================================================== */}
        {isDesktop ? (
          /* Desktop: Parallax transform driven by vertical scroll */
          <div className="w-full overflow-hidden pl-[5vw] lg:pl-[max(5vw,calc((100vw-80rem)/2+1.5rem))] py-1 shrink-0">
            <motion.div
              ref={trackRef}
              className="h-track flex gap-5 will-change-transform items-stretch select-none pr-[10vw]"
              style={{ x: smoothX }}
            >
              {servicesData.map((service) => {
                const Icon = service.icon;
                const isFeatured = service.isFeatured;

                return (
                  <Link
                    key={service.number}
                    to={service.href}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                    aria-label={`${service.number} ${service.title} — ${service.desc}`}
                    className={`
                      group relative flex flex-col justify-between shrink-0 self-stretch
                      w-[290px] xl:w-[320px] min-w-[260px] max-w-[330px]
                      h-[clamp(320px,46vh,365px)] p-5 xl:p-5.5 rounded-2xl
                      border transition-all duration-300 ease-out
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg
                      ${
                        isFeatured
                          ? 'bg-gradient-to-br from-[#FF3D2B] to-[#E02F1C] border-transparent text-white shadow-[0_12px_28px_rgba(249,69,45,0.28)] hover:from-[#f0321e] hover:to-[#c82211] hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(249,69,45,0.4)]'
                          : 'bg-[#131316] border-white/[0.08] text-white-soft shadow-sm hover:bg-gradient-to-br hover:from-[#FF3D2B] hover:to-[#E02F1C] hover:border-transparent hover:text-white hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(249,69,45,0.32)]'
                      }
                    `}
                  >
                    <div>
                      {/* Top bar: Icon & Watermark Numeral */}
                      <div className="flex items-start justify-between mb-2.5">
                        <div
                          className={`
                            w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300
                            ${
                              isFeatured
                                ? 'bg-white text-accent shadow-md'
                                : 'bg-accent text-white group-hover:bg-white group-hover:text-accent shadow-md'
                            }
                          `}
                        >
                          <Icon size={18} />
                        </div>

                        <span
                          aria-hidden="true"
                          className={`
                            font-display font-black text-3xl xl:text-4xl leading-none select-none transition-colors duration-300
                            ${
                              isFeatured
                                ? 'text-white/25'
                                : 'text-white/[0.12] group-hover:text-white/25'
                            }
                          `}
                        >
                          {service.number}
                        </span>
                      </div>

                      {/* Title */}
                      <h3
                        className={`
                          font-display uppercase font-bold text-[16px] xl:text-[17px] tracking-tight leading-snug mb-1.5 transition-colors duration-300
                          ${isFeatured ? 'text-white' : 'text-white-soft group-hover:text-white'}
                        `}
                      >
                        {service.title}
                      </h3>

                      {/* Description */}
                      <p
                        className={`
                          text-xs leading-relaxed mb-2.5 line-clamp-2 transition-colors duration-300
                          ${isFeatured ? 'text-white/90' : 'text-muted group-hover:text-white/90'}
                        `}
                      >
                        {service.desc}
                      </p>

                      {/* Bullets */}
                      <ul
                        className={`
                          space-y-1.5 pt-2.5 border-t transition-colors duration-300
                          ${
                            isFeatured
                              ? 'border-white/20'
                              : 'border-white/[0.08] group-hover:border-white/20'
                          }
                        `}
                      >
                        {service.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2 text-xs leading-snug">
                            <span
                              className={`
                                shrink-0 w-3.5 h-3.5 rounded-full flex items-center justify-center mt-0.5 transition-colors duration-300
                                ${
                                  isFeatured
                                    ? 'bg-white/20 text-white'
                                    : 'bg-accent/15 text-accent group-hover:bg-white/20 group-hover:text-white'
                                }
                              `}
                            >
                              <Check size={10} strokeWidth={3} />
                            </span>
                            <span
                              className={`
                                transition-colors duration-300
                                ${isFeatured ? 'text-white/95' : 'text-white-soft/80 group-hover:text-white/95'}
                              `}
                            >
                              {bullet}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Bottom link anchored cleanly */}
                    <div
                      className={`
                        pt-2.5 mt-auto border-t flex items-center justify-between text-xs font-semibold transition-colors duration-300
                        ${
                          isFeatured
                            ? 'border-white/20 text-white'
                            : 'border-white/[0.08] text-accent group-hover:border-white/20 group-hover:text-white'
                        }
                      `}
                    >
                      <span>Learn more</span>
                      <ArrowRight
                        size={13}
                        className="transform group-hover:translate-x-1 transition-transform duration-300"
                      />
                    </div>
                  </Link>
                );
              })}

              {/* CLOSER CARD (Dashed Border Card) */}
              <div
                className="
                  relative flex flex-col justify-between shrink-0 self-stretch
                  w-[290px] xl:w-[320px] min-w-[260px] max-w-[330px]
                  h-[clamp(320px,46vh,365px)] p-5 xl:p-5.5 rounded-2xl
                  border-2 border-dashed border-white/20 hover:border-accent/60
                  bg-bg-secondary/40 backdrop-blur-sm transition-all duration-300 group
                "
              >
                <div>
                  <div className="w-9 h-9 rounded-xl bg-accent/15 border border-accent/30 text-accent flex items-center justify-center mb-2.5">
                    <Sparkles size={18} />
                  </div>

                  <h3 className="font-display uppercase font-black text-lg xl:text-xl text-white-soft tracking-tight leading-tight mb-1.5">
                    NEED ALL OF IT?
                  </h3>

                  <p className="text-muted text-xs leading-relaxed mb-2.5 line-clamp-2">
                    We run the whole funnel as one team — one partner instead of three vendors.
                  </p>

                  <ul className="space-y-1.5 pt-2.5 border-t border-white/[0.08]">
                    <li className="flex items-start gap-2 text-xs text-white-soft/80 leading-snug">
                      <span className="shrink-0 w-3.5 h-3.5 rounded-full bg-accent/15 text-accent flex items-center justify-center mt-0.5">
                        <Check size={10} strokeWidth={3} />
                      </span>
                      <span>Unified commercial roadmap</span>
                    </li>
                    <li className="flex items-start gap-2 text-xs text-white-soft/80 leading-snug">
                      <span className="shrink-0 w-3.5 h-3.5 rounded-full bg-accent/15 text-accent flex items-center justify-center mt-0.5">
                        <Check size={10} strokeWidth={3} />
                      </span>
                      <span>Zero vendor finger-pointing</span>
                    </li>
                    <li className="flex items-start gap-2 text-xs text-white-soft/80 leading-snug">
                      <span className="shrink-0 w-3.5 h-3.5 rounded-full bg-accent/15 text-accent flex items-center justify-center mt-0.5">
                        <Check size={10} strokeWidth={3} />
                      </span>
                      <span>Integrated conversion tracking</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-2.5 mt-auto border-t border-border-soft">
                  {openContactModal ? (
                    <button
                      type="button"
                      onClick={() => openContactModal('Full-Funnel Digital Growth Audit')}
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                      className="w-full py-2 px-3 rounded-xl bg-accent text-white-soft text-xs font-semibold hover:bg-[#e33420] transition-all duration-300 shadow-[0_0_20px_rgba(249,69,45,0.3)] flex items-center justify-center gap-1.5 group-hover:scale-[1.01]"
                    >
                      <span>Get a Free Audit</span>
                      <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  ) : (
                    <Link
                      to="/contact"
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                      className="w-full py-2 px-3 rounded-xl bg-accent text-white-soft text-xs font-semibold hover:bg-[#e33420] transition-all duration-300 shadow-[0_0_20px_rgba(249,69,45,0.3)] flex items-center justify-center gap-1.5 group-hover:scale-[1.01]"
                    >
                      <span>Get a Free Audit</span>
                      <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        ) : (
          /* Mobile / Tablet: Fluid native touch-swipeable track */
          <div
            ref={mobileTrackRef}
            className="w-full flex gap-5 items-stretch overflow-x-auto select-none pl-[5vw] pr-6 py-2 scrollbar-none"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch',
              scrollSnapType: 'x proximity'
            }}
          >
            {servicesData.map((service) => {
              const Icon = service.icon;
              const isFeatured = service.isFeatured;

              return (
                <Link
                  key={service.number}
                  to={service.href}
                  aria-label={`${service.number} ${service.title} — ${service.desc}`}
                  className={`
                    group relative flex flex-col justify-between shrink-0 self-stretch
                    w-[82vw] sm:w-[310px] min-w-[260px] max-w-[330px]
                    min-h-[400px] p-5 sm:p-6 rounded-2xl
                    border transition-all duration-300 ease-out
                    scroll-snap-align-center
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg
                    ${
                      isFeatured
                        ? 'bg-gradient-to-br from-[#FF3D2B] to-[#E02F1C] border-transparent text-white shadow-[0_12px_28px_rgba(249,69,45,0.28)]'
                        : 'bg-[#131316] border-white/[0.08] text-white-soft shadow-sm'
                    }
                  `}
                >
                  <div>
                    <div className="flex items-start justify-between mb-3.5">
                      <div
                        className={`
                          w-9 h-9 rounded-xl flex items-center justify-center
                          ${isFeatured ? 'bg-white text-accent shadow-md' : 'bg-accent text-white shadow-md'}
                        `}
                      >
                        <Icon size={19} />
                      </div>

                      <span
                        aria-hidden="true"
                        className={`
                          font-display font-black text-3xl leading-none select-none
                          ${isFeatured ? 'text-white/25' : 'text-white/[0.12]'}
                        `}
                      >
                        {service.number}
                      </span>
                    </div>

                    <h3
                      className={`
                        font-display uppercase font-bold text-[17px] tracking-tight leading-snug mb-1.5
                        ${isFeatured ? 'text-white' : 'text-white-soft'}
                      `}
                    >
                      {service.title}
                    </h3>

                    <p
                      className={`
                        text-xs sm:text-sm leading-relaxed mb-3 line-clamp-2
                        ${isFeatured ? 'text-white/90' : 'text-muted'}
                      `}
                    >
                      {service.desc}
                    </p>

                    <ul className={`space-y-1.5 pt-2.5 border-t ${isFeatured ? 'border-white/20' : 'border-white/[0.08]'}`}>
                      {service.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2 text-xs sm:text-[13px] leading-snug">
                          <span
                            className={`
                              shrink-0 w-3.5 h-3.5 rounded-full flex items-center justify-center mt-0.5
                              ${isFeatured ? 'bg-white/20 text-white' : 'bg-accent/15 text-accent'}
                            `}
                          >
                            <Check size={10} strokeWidth={3} />
                          </span>
                          <span className={`${isFeatured ? 'text-white/95' : 'text-white-soft/80'}`}>
                            {bullet}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={`pt-2.5 mt-auto border-t flex items-center justify-between text-xs sm:text-sm font-semibold ${isFeatured ? 'border-white/20 text-white' : 'border-white/[0.08] text-accent'}`}>
                    <span>Learn more</span>
                    <ArrowRight size={13} />
                  </div>
                </Link>
              );
            })}

            {/* Mobile CLOSER CARD */}
            <div
              className="
                relative flex flex-col justify-between shrink-0 self-stretch
                w-[82vw] sm:w-[310px] min-w-[260px] max-w-[330px]
                min-h-[400px] p-5 sm:p-6 rounded-2xl
                border-2 border-dashed border-white/20 hover:border-accent/60
                bg-bg-secondary/40 backdrop-blur-sm transition-all duration-300
                scroll-snap-align-center
              "
            >
              <div>
                <div className="w-9 h-9 rounded-xl bg-accent/15 border border-accent/30 text-accent flex items-center justify-center mb-3.5">
                  <Sparkles size={19} />
                </div>

                <h3 className="font-display uppercase font-black text-xl text-white-soft tracking-tight leading-tight mb-1.5">
                  NEED ALL OF IT?
                </h3>

                <p className="text-muted text-xs leading-relaxed mb-3">
                  We run the whole funnel as one team — one partner instead of three vendors.
                </p>

                <ul className="space-y-1.5 pt-2.5 border-t border-white/[0.08]">
                  <li className="flex items-start gap-2 text-xs text-white-soft/80 leading-snug">
                    <span className="shrink-0 w-3.5 h-3.5 rounded-full bg-accent/15 text-accent flex items-center justify-center mt-0.5">
                      <Check size={10} strokeWidth={3} />
                    </span>
                    <span>Unified commercial roadmap</span>
                  </li>
                  <li className="flex items-start gap-2 text-xs text-white-soft/80 leading-snug">
                    <span className="shrink-0 w-3.5 h-3.5 rounded-full bg-accent/15 text-accent flex items-center justify-center mt-0.5">
                      <Check size={10} strokeWidth={3} />
                    </span>
                    <span>Zero vendor finger-pointing</span>
                  </li>
                  <li className="flex items-start gap-2 text-xs text-white-soft/80 leading-snug">
                    <span className="shrink-0 w-3.5 h-3.5 rounded-full bg-accent/15 text-accent flex items-center justify-center mt-0.5">
                      <Check size={10} strokeWidth={3} />
                    </span>
                    <span>Integrated conversion tracking</span>
                  </li>
                </ul>
              </div>

              <div className="pt-2.5 mt-auto border-t border-border-soft">
                {openContactModal ? (
                  <button
                    type="button"
                    onClick={() => openContactModal('Full-Funnel Digital Growth Audit')}
                    className="w-full py-2 px-3 rounded-xl bg-accent text-white-soft text-xs font-semibold hover:bg-[#e33420] transition-all duration-300 shadow-[0_0_20px_rgba(249,69,45,0.3)] flex items-center justify-center gap-1.5"
                  >
                    <span>Get a Free Audit</span>
                    <ArrowRight size={13} />
                  </button>
                ) : (
                  <Link
                    to="/contact"
                    className="w-full py-2 px-3 rounded-xl bg-accent text-white-soft text-xs font-semibold hover:bg-[#e33420] transition-all duration-300 shadow-[0_0_20px_rgba(249,69,45,0.3)] flex items-center justify-center gap-1.5"
                  >
                    <span>Get a Free Audit</span>
                    <ArrowRight size={13} />
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
