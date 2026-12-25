import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Search, 
  Megaphone, 
  Smartphone, 
  Layout, 
  Palette, 
  PenTool, 
  ArrowLeft, 
  CheckCircle2, 
  ArrowRight 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from './components/SEO.tsx';

const services = [
  { 
    icon: <Search className="text-accent" />, 
    title: 'SEO & Organic Growth', 
    path: '/seo-services',
    desc: 'Rank higher, get found faster. We build sustainable search authority through technical SEO, content strategy, and authority signals.',
    features: ['Technical SEO Audits', 'Keyword Research & Strategy', 'Content Optimization', 'Backlink Building', 'Local SEO Optimization']
  },
  { 
    icon: <Megaphone className="text-accent" />, 
    title: 'Paid Advertising', 
    path: '/google-ads-management',
    desc: 'Google, Meta, LinkedIn — precision campaigns that maximize every rupee of ad spend with relentless optimization and data-driven targeting.',
    features: ['Google Ads (SEM)', 'Meta Ads (FB & IG)', 'LinkedIn Ads', 'Retargeting Campaigns', 'A/B Testing & Optimization']
  },
  { 
    icon: <Smartphone className="text-accent" />, 
    title: 'Social Media Management', 
    path: '/social-media-marketing',
    desc: 'Content calendars, community building, and platform-native creative that converts followers into fans and fans into loyal customers.',
    features: ['Content Strategy', 'Community Management', 'Influencer Marketing', 'Social Listening', 'Platform-Specific Creative']
  },
  { 
    icon: <Layout className="text-accent" />, 
    title: 'Website Building', 
    path: '/website-design-and-development',
    desc: 'High-performance, conversion-focused websites built with modern technologies to turn visitors into loyal customers.',
    features: ['Custom Web Design', 'Responsive Development', 'E-commerce Solutions', 'Performance Optimization', 'CMS Integration']
  },
  { 
    icon: <Palette className="text-accent" />, 
    title: 'Brand Identity & Design', 
    path: '/branding-and-logo-design',
    desc: 'Logos, visual systems, and brand guidelines that make your company impossible to forget — across every digital and physical touchpoint.',
    features: ['Logo Design', 'Visual Identity Systems', 'Brand Guidelines', 'Marketing Collateral', 'UI/UX Design']
  },
  { 
    icon: <PenTool className="text-accent" />, 
    title: 'Full-Funnel Digital Marketing', 
    path: '/digital-marketing-services',
    desc: 'Holistic growth systems aligning SEO, PPC, social storytelling, and high-converting landing pages for compounding ROI.',
    features: ['Search Engine Optimization', 'PPC & Meta Ads', 'High-Converting Web Design', 'Content & Copywriting', 'Conversion Rate Optimization']
  }
];

export default function ServicesPage({ 
  handleMouseEnter, 
  handleMouseLeave, 
  openContactModal 
}: { 
  handleMouseEnter: () => void, 
  handleMouseLeave: () => void,
  openContactModal: (serviceTitle?: string) => void
}) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-bg text-white-soft pt-20">
      <SEO 
        title="Digital Marketing Services | Digistellar Agency"
        description="Comprehensive digital marketing services — SEO, Google Ads, social media marketing, website design, brand identity, and customer acquisition. Serving clients across India and worldwide."
        canonical="https://digistellar.in/services"
        schema={{
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "Digital Marketing Services",
          "provider": {
            "@type": "ProfessionalService",
            "name": "Digistellar Digital Marketing",
            "@id": "https://digistellar.in/#organization"
          },
          "serviceType": "Digital Marketing",
          "areaServed": ["India", "Worldwide (remote)"]
        }}
      />
      {/* Hero */}
      <section className="px-[5vw] py-24 text-center max-w-[900px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-4">Our Expertise</p>
          <h1 className="font-display text-[clamp(min(2.5rem,8.2vw),6vw,4.5rem)] font-extrabold tracking-tight leading-[1.05] mb-8">
            Services Built For <span className="text-accent">Exponential Growth.</span>
          </h1>
          <p className="text-muted text-lg leading-[1.7] max-w-[600px] mx-auto">
            From visibility to conversion, every service we offer is engineered to compound your brand's momentum in the digital universe.
          </p>
        </motion.div>
      </section>

      {/* Services Grid */}
      <section className="px-[5vw] pb-32">
        <h2 className="sr-only">Our Core Marketing & Development Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-bg-secondary p-10 rounded-[2rem] border border-border-soft hover:border-accent transition-all group cursor-pointer"
              onClick={() => openContactModal(service.title)}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <div className="w-14 h-14 bg-[rgba(249,69,45,0.12)] rounded-2xl flex items-center justify-center mb-8 text-2xl">
                {service.icon}
              </div>
              <h3 className="font-display text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-muted text-[0.95rem] leading-[1.7] mb-8">{service.desc}</p>
              
              <ul className="space-y-3 mb-8">
                {service.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-3 text-[0.88rem] text-muted">
                    <CheckCircle2 size={16} className="text-accent" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-border-soft flex items-center justify-between">
                <Link
                  to={service.path}
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 text-accent text-xs font-bold uppercase tracking-wider hover:underline"
                >
                  View Details <ArrowRight size={14} />
                </Link>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    openContactModal(service.title);
                  }}
                  className="text-xs text-muted hover:text-white-soft underline"
                >
                  Quick Quote
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Regional Specialized Hubs */}
      <section className="px-[5vw] pb-24">
        <div className="max-w-5xl mx-auto p-8 rounded-3xl bg-bg-secondary border border-border-soft">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-xs uppercase font-bold text-accent tracking-widest mb-1">Local & Regional Presence</p>
              <h2 className="font-display text-2xl font-bold text-white-soft">Hyderabad Headquarters & Spoke Pages</h2>
            </div>
            <p className="text-xs text-muted max-w-md">
              While we serve high-growth businesses nationwide and internationally via remote delivery, we also operate dedicated local client services across Hyderabad, Telangana.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {[
              { name: 'Digital Marketing Hyderabad', path: '/digital-marketing-services-in-hyderabad' },
              { name: 'SEO Services Hyderabad', path: '/seo-services-in-hyderabad' },
              { name: 'Website Design Hyderabad', path: '/website-design-company-in-hyderabad' },
              { name: 'Social Media Hyderabad', path: '/social-media-marketing-hyderabad' },
              { name: 'Google Ads Hyderabad', path: '/google-ads-management-hyderabad' },
              { name: 'Logo Design & Branding Hyderabad', path: '/logo-design-and-branding-hyderabad' }
            ].map((spoke, idx) => (
              <Link
                key={idx}
                to={spoke.path}
                className="p-3.5 rounded-xl bg-bg border border-border-soft hover:border-accent hover:text-accent transition-all text-xs font-semibold text-white-soft/80 flex items-center justify-between group"
              >
                <span>{spoke.name}</span>
                <ArrowRight size={13} className="text-muted group-hover:text-accent group-hover:translate-x-1 transition-transform" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-[5vw] py-24 bg-bg-tertiary">
        <div className="max-w-[1000px] mx-auto bg-accent rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-white/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative z-10">
            <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white-soft mb-8">Ready to Scale Your Brand?</h2>
            <p className="text-white-soft/80 text-lg mb-10 max-w-[600px] mx-auto">
              Let's build a strategy that takes your business from earth to orbit.
            </p>
            <button 
              onClick={() => openContactModal()}
              className="inline-flex items-center gap-3 bg-white-soft text-accent px-10 py-4 rounded-full font-bold hover:bg-white-soft/90 transition-all group cursor-pointer"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              Get Started Now
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-[5vw] py-12 border-t border-border-soft text-center text-muted text-sm">
        <p>© 2026 DigiStellar Agency. All rights reserved.</p>
      </footer>
    </div>
  );
}
