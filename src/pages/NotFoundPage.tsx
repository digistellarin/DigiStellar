import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Home, 
  Search, 
  Layout, 
  Megaphone, 
  Mail, 
  Briefcase,
  ExternalLink 
} from 'lucide-react';
import SEO from '../components/SEO';

interface NotFoundPageProps {
  handleMouseEnter?: () => void;
  handleMouseLeave?: () => void;
}

export default function NotFoundPage({
  handleMouseEnter,
  handleMouseLeave
}: NotFoundPageProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const popularLinks = [
    {
      title: 'SEO & Organic Growth',
      path: '/seo-services',
      desc: 'Technical audits, search authority and keyword strategy.',
      icon: Search
    },
    {
      title: 'Web Design & Development',
      path: '/website-design-and-development',
      desc: 'High-speed modern websites engineered for conversions.',
      icon: Layout
    },
    {
      title: 'Google & Meta Ads',
      path: '/google-ads-management',
      desc: 'Precision paid campaigns that maximize acquisition ROI.',
      icon: Megaphone
    },
    {
      title: 'Our Work & Portfolio',
      path: '/portfolio',
      desc: 'Case studies of platforms and systems built in-house.',
      icon: Briefcase
    }
  ];

  return (
    <main id="not-found-main" className="min-h-screen bg-bg text-white-soft pt-32 sm:pt-40 pb-24 px-[5vw] flex flex-col justify-center relative overflow-hidden">
      <SEO
        title="404 — Page Not Found | Digistellar"
        description="The requested page could not be found. Return to Digistellar homepage or explore our digital marketing, SEO, and web development services."
        noindex={true}
      />

      {/* Background ambient crimson glow */}
      <div 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[140px] pointer-events-none -z-10" 
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto w-full text-center">
        {/* Status Chip */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-accent bg-accent/10 border border-accent/20 tracking-wider uppercase mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span>Error 410 / 404 · Destination Missing</span>
        </motion.div>

        {/* Large 404 Headline */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-display font-extrabold text-[clamp(4.5rem,15vw,9rem)] leading-none tracking-tight text-white-soft/90 mb-4 select-none"
        >
          404
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-xl sm:text-2xl font-semibold text-white-soft mb-3"
        >
          The page you requested could not be located.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-muted text-sm sm:text-base max-w-xl mx-auto mb-10 leading-relaxed"
        >
          The link you followed may be broken, out of date, or permanently removed. 
          Use the navigational pathways below to find what you need.
        </motion.p>

        {/* Primary Actions */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-16"
        >
          <Link
            to="/"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-accent text-white font-semibold text-sm hover:brightness-110 transition-all shadow-[0_0_24px_rgba(255,61,43,0.3)] hover:shadow-[0_0_32px_rgba(255,61,43,0.45)]"
          >
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </Link>

          <Link
            to="/services"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-card border border-white/10 text-white-soft font-medium text-sm hover:border-accent/40 hover:bg-white/[0.04] transition-all"
          >
            <span>Explore All Services</span>
          </Link>

          <Link
            to="/contact"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-transparent border border-white/10 text-muted hover:text-white-soft hover:border-white/20 transition-all text-sm"
          >
            <Mail className="w-4 h-4" />
            <span>Contact Us</span>
          </Link>
        </motion.div>

        {/* Popular destinations grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-left max-w-3xl mx-auto"
        >
          <p className="text-xs uppercase tracking-[0.2em] font-semibold text-muted mb-4 text-center">
            Or Jump Directly to Core Pages
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {popularLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  className="group flex items-start gap-3.5 p-4 rounded-xl bg-card/60 border border-white/[0.08] hover:border-accent/40 hover:bg-card transition-all"
                >
                  <div className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center text-accent shrink-0 group-hover:border-accent/30 group-hover:bg-accent/10 transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white-soft group-hover:text-accent transition-colors">
                      {link.title}
                    </h3>
                    <p className="text-xs text-muted mt-0.5 leading-snug">
                      {link.desc}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </motion.div>
      </div>
    </main>
  );
}
