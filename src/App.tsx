import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'motion/react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import WorksPage from './WorksPage.tsx';
import ServicesPage from './ServicesPage.tsx';
import ContactPage from './ContactPage.tsx';
import DigitalMarketingHyderabadPage from './pages/DigitalMarketingHyderabadPage.tsx';
import SeoServicesHyderabadPage from './pages/SeoServicesHyderabadPage.tsx';
import WebsiteDesignHyderabadPage from './pages/WebsiteDesignHyderabadPage.tsx';
import SocialMediaHyderabadPage from './pages/SocialMediaHyderabadPage.tsx';
import GoogleAdsHyderabadPage from './pages/GoogleAdsHyderabadPage.tsx';
import BrandingHyderabadPage from './pages/BrandingHyderabadPage.tsx';
import DigitalMarketingHubPage from './pages/DigitalMarketingHubPage.tsx';
import SeoHubPage from './pages/SeoHubPage.tsx';
import WebsiteDesignHubPage from './pages/WebsiteDesignHubPage.tsx';
import SocialMediaHubPage from './pages/SocialMediaHubPage.tsx';
import GoogleAdsHubPage from './pages/GoogleAdsHubPage.tsx';
import BrandingHubPage from './pages/BrandingHubPage.tsx';
import SEO from './components/SEO.tsx';
import { 
  Search, 
  Megaphone, 
  Smartphone, 
  Palette, 
  PenTool, 
  BarChart3, 
  Layout,
  ArrowRight, 
  Instagram, 
  Linkedin, 
  Facebook, 
  MapPin, 
  Mail, 
  Phone, 
  Menu, 
  X, 
  Lightbulb, 
  Target, 
  Rocket, 
  RefreshCcw, 
  Quote, 
  Plus, 
  Minus, 
  ChevronDown, 
  MessageCircle 
} from 'lucide-react';

export default function App() {
  const location = useLocation();
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Contact Modal State
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  const ringX = useSpring(0, { stiffness: 150, damping: 20 });
  const ringY = useSpring(0, { stiffness: 150, damping: 20 });

  const openContactModal = (serviceTitle?: string) => {
    if (serviceTitle) {
      setSelectedService(serviceTitle);
    } else {
      setSelectedService('');
    }
    setIsContactModalOpen(true);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Scroll to top on route change
    window.scrollTo(0, 0);
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
      ringX.set(e.clientX);
      ringY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [ringX, ringY]);

  const handleMouseEnter = () => setIsHovering(true);
  const handleMouseLeave = () => setIsHovering(false);

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);

  // Global hover listener for all links and buttons
  useEffect(() => {
    const handleGlobalMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a, button, input, select, textarea')) {
        setIsHovering(true);
      }
    };
    const handleGlobalMouseLeave = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a, button, input, select, textarea')) {
        setIsHovering(false);
      }
    };

    document.addEventListener('mouseover', handleGlobalMouseEnter);
    document.addEventListener('mouseout', handleGlobalMouseLeave);

    return () => {
      document.removeEventListener('mouseover', handleGlobalMouseEnter);
      document.removeEventListener('mouseout', handleGlobalMouseLeave);
    };
  }, []);

  return (
    <div className="min-h-screen selection:bg-accent selection:text-white md:cursor-none">
      {/* Custom Cursor */}
      <div className="fixed inset-0 pointer-events-none z-[9999] hidden md:block">
        <motion.div 
          className="absolute w-2 h-2 bg-accent rounded-full -translate-x-1/2 -translate-y-1/2"
          style={{ left: cursorPos.x, top: cursorPos.y }}
        />
        <motion.div 
          className="absolute border-1.5 border-accent rounded-full -translate-x-1/2 -translate-y-1/2 opacity-55"
          style={{ 
            left: ringX, 
            top: ringY,
            width: isHovering ? 52 : 36,
            height: isHovering ? 52 : 36,
            opacity: isHovering ? 0.85 : 0.55
          }}
        />
      </div>

      {/* Global Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-[5vw] py-5 transition-all duration-400 ${isScrolled ? 'bg-bg/90 backdrop-blur-lg border-b border-border-soft' : ''}`}>
        <Link to="/" className="font-display font-extrabold text-2xl tracking-tighter text-white-soft" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
          Digi<span className="text-accent">Stellar</span>
        </Link>
        
        <ul className="hidden md:flex items-center gap-10 list-none">
          <li>
            <Link 
              to="/" 
              className={`text-[0.92rem] font-medium tracking-wide transition-all duration-300 relative group ${location.pathname === '/' ? 'text-accent' : 'text-muted hover:text-white-soft'}`}
              onMouseEnter={handleMouseEnter} 
              onMouseLeave={handleMouseLeave}
            >
              Home
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-accent transition-all duration-300 ${location.pathname === '/' ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </Link>
          </li>

          {/* Services Dropdown */}
          <li 
            className="relative group"
            onMouseEnter={handleMouseEnter} 
            onMouseLeave={handleMouseLeave}
          >
            <Link 
              to="/services" 
              className={`text-[0.92rem] font-medium tracking-wide transition-all duration-300 flex items-center gap-1.5 relative ${location.pathname.includes('services') || location.pathname.includes('hyderabad') ? 'text-accent' : 'text-muted hover:text-white-soft'}`}
            >
              Services
              <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-200" />
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-accent transition-all duration-300 ${location.pathname.includes('services') || location.pathname.includes('hyderabad') ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </Link>

            {/* Services Dropdown */}
            <div className="absolute top-full -left-20 pt-4 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-200 z-[120] w-[380px]">
              <div className="bg-bg-secondary border border-border-soft rounded-2xl p-3 shadow-2xl backdrop-blur-xl">
                <div className="px-3 py-1.5 border-b border-border-soft/60 mb-2 flex items-center justify-between">
                  <p className="text-[0.68rem] uppercase font-bold text-accent tracking-wider">Core Service Hubs (National & Global)</p>
                </div>
                <div className="space-y-1">
                  {[
                    { name: 'Digital Marketing Services', path: '/digital-marketing-services', desc: 'Full-funnel SEO, ads & growth' },
                    { name: 'SEO Services', path: '/seo-services', desc: 'Technical & organic Google rankings' },
                    { name: 'Website Design & Development', path: '/website-design-and-development', desc: 'Ultra-fast, high-converting websites' },
                    { name: 'Social Media Marketing', path: '/social-media-marketing', desc: 'Reels, community & paid social' },
                    { name: 'Google Ads Management', path: '/google-ads-management', desc: 'Search, Display & PMax PPC' },
                    { name: 'Branding & Logo Design', path: '/branding-and-logo-design', desc: 'Visual identity & guidelines' }
                  ].map((srv, idx) => (
                    <Link
                      key={idx}
                      to={srv.path}
                      className="block px-3 py-2 rounded-xl hover:bg-bg-tertiary transition-colors group/item"
                    >
                      <p className="text-xs font-semibold text-white-soft group-hover/item:text-accent transition-colors">
                        {srv.name}
                      </p>
                      <p className="text-[0.72rem] text-muted">{srv.desc}</p>
                    </Link>
                  ))}
                </div>
                <div className="mt-2 pt-2 border-t border-border-soft/60 px-3 py-1 flex items-center justify-between">
                  <Link
                    to="/services"
                    className="text-xs font-semibold text-accent hover:underline flex items-center gap-1"
                  >
                    <span>All Services Overview</span>
                    <ArrowRight size={12} />
                  </Link>
                  <Link
                    to="/digital-marketing-services-in-hyderabad"
                    className="text-[0.72rem] text-muted hover:text-white-soft underline"
                  >
                    Hyderabad Local Hub
                  </Link>
                </div>
              </div>
            </div>
          </li>

          <li>
            <Link 
              to="/portfolio" 
              className={`text-[0.92rem] font-medium tracking-wide transition-all duration-300 relative group ${location.pathname === '/portfolio' ? 'text-accent' : 'text-muted hover:text-white-soft'}`}
              onMouseEnter={handleMouseEnter} 
              onMouseLeave={handleMouseLeave}
            >
              Portfolio
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-accent transition-all duration-300 ${location.pathname === '/portfolio' ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </Link>
          </li>

          <li>
            <Link 
              to="/contact" 
              className={`px-[1.4rem] py-[0.55rem] rounded-full font-medium transition-all ${
                location.pathname === '/contact' 
                ? 'bg-white-soft text-accent' 
                : 'bg-accent text-white-soft hover:bg-[#e33420] hover:shadow-[0_0_22px_rgba(249,69,45,0.35)]'
              }`}
              onMouseEnter={handleMouseEnter} 
              onMouseLeave={handleMouseLeave}
            >
              Contact Us
            </Link>
          </li>
        </ul>

        <button 
          className="md:hidden flex flex-col gap-[5px] p-1 z-[101]" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          onMouseEnter={handleMouseEnter} 
          onMouseLeave={handleMouseLeave}
        >
          <span className={`block w-[26px] h-[2px] bg-white-soft rounded-sm transition-transform duration-300 ${isMobileMenuOpen ? 'translate-y-[7px] rotate-45' : ''}`}></span>
          <span className={`block w-[26px] h-[2px] bg-white-soft rounded-sm transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-[26px] h-[2px] bg-white-soft rounded-sm transition-transform duration-300 ${isMobileMenuOpen ? '-translate-y-[7px] -rotate-45' : ''}`}></span>
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[99] bg-bg flex flex-col items-center justify-center p-6 overflow-y-auto"
          >
            <div className="flex flex-col items-center gap-6 my-auto text-center">
              {[
                { name: 'Home', path: '/' },
                { name: 'Services Overview', path: '/services' },
                { name: 'Portfolio', path: '/portfolio' },
                { name: 'Contact Us', path: '/contact' }
              ].map((item) => (
                <Link 
                  key={item.name} 
                  to={item.path} 
                  className={`font-display text-[1.8rem] font-bold transition-colors ${location.pathname === item.path ? 'text-accent' : 'text-white-soft hover:text-accent'}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}

              <div className="pt-4 border-t border-border-soft w-full max-w-xs text-center">
                <p className="text-[0.7rem] uppercase font-bold text-accent tracking-widest mb-3">Core Services</p>
                <div className="flex flex-col gap-2 text-sm text-muted mb-4">
                  <Link to="/digital-marketing-services" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white-soft">Digital Marketing Services</Link>
                  <Link to="/seo-services" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white-soft">SEO Services</Link>
                  <Link to="/website-design-and-development" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white-soft">Website Design & Development</Link>
                  <Link to="/social-media-marketing" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white-soft">Social Media Marketing</Link>
                  <Link to="/google-ads-management" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white-soft">Google Ads Management</Link>
                  <Link to="/branding-and-logo-design" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white-soft">Branding & Logo Design</Link>
                </div>

                <p className="text-[0.7rem] uppercase font-bold text-accent tracking-widest mb-3">Hyderabad Branch</p>
                <div className="flex flex-col gap-2 text-sm text-muted">
                  <Link to="/digital-marketing-services-in-hyderabad" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white-soft">Digital Marketing Hyderabad</Link>
                  <Link to="/seo-services-in-hyderabad" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white-soft">SEO Services Hyderabad</Link>
                  <Link to="/website-design-company-in-hyderabad" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white-soft">Website Design Hyderabad</Link>
                  <Link to="/social-media-marketing-hyderabad" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white-soft">Social Media Hyderabad</Link>
                  <Link to="/google-ads-management-hyderabad" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white-soft">Google Ads Hyderabad</Link>
                  <Link to="/logo-design-and-branding-hyderabad" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white-soft">Logo & Branding Hyderabad</Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Routes>
        <Route path="/" element={
          <HomePage 
            handleMouseEnter={handleMouseEnter} 
            handleMouseLeave={handleMouseLeave} 
            openContactModal={openContactModal}
            selectedService={selectedService}
            setSelectedService={setSelectedService}
          />
        } />
        <Route path="/works" element={
          <WorksPage 
            handleMouseEnter={handleMouseEnter} 
            handleMouseLeave={handleMouseLeave} 
            openContactModal={openContactModal} 
          />
        } />
        <Route path="/portfolio" element={
          <WorksPage 
            handleMouseEnter={handleMouseEnter} 
            handleMouseLeave={handleMouseLeave} 
            openContactModal={openContactModal} 
          />
        } />
        <Route path="/services" element={
          <ServicesPage 
            handleMouseEnter={handleMouseEnter} 
            handleMouseLeave={handleMouseLeave} 
            openContactModal={openContactModal} 
          />
        } />
        <Route path="/contact" element={
          <ContactPage 
            handleMouseEnter={handleMouseEnter} 
            handleMouseLeave={handleMouseLeave} 
            selectedService={selectedService}
            setSelectedService={setSelectedService}
          />
        } />
        
        {/* Location-Free Core Service Hub Pages */}
        <Route path="/digital-marketing-services" element={
          <DigitalMarketingHubPage 
            handleMouseEnter={handleMouseEnter} 
            handleMouseLeave={handleMouseLeave} 
            openContactModal={openContactModal} 
          />
        } />
        <Route path="/seo-services" element={
          <SeoHubPage 
            handleMouseEnter={handleMouseEnter} 
            handleMouseLeave={handleMouseLeave} 
            openContactModal={openContactModal} 
          />
        } />
        <Route path="/website-design-and-development" element={
          <WebsiteDesignHubPage 
            handleMouseEnter={handleMouseEnter} 
            handleMouseLeave={handleMouseLeave} 
            openContactModal={openContactModal} 
          />
        } />
        <Route path="/social-media-marketing" element={
          <SocialMediaHubPage 
            handleMouseEnter={handleMouseEnter} 
            handleMouseLeave={handleMouseLeave} 
            openContactModal={openContactModal} 
          />
        } />
        <Route path="/google-ads-management" element={
          <GoogleAdsHubPage 
            handleMouseEnter={handleMouseEnter} 
            handleMouseLeave={handleMouseLeave} 
            openContactModal={openContactModal} 
          />
        } />
        <Route path="/branding-and-logo-design" element={
          <BrandingHubPage 
            handleMouseEnter={handleMouseEnter} 
            handleMouseLeave={handleMouseLeave} 
            openContactModal={openContactModal} 
          />
        } />

        {/* Hyderabad Specialized SEO Landing Pages */}
        <Route path="/digital-marketing-services-in-hyderabad" element={
          <DigitalMarketingHyderabadPage 
            handleMouseEnter={handleMouseEnter} 
            handleMouseLeave={handleMouseLeave} 
            openContactModal={openContactModal} 
          />
        } />
        <Route path="/seo-services-in-hyderabad" element={
          <SeoServicesHyderabadPage 
            handleMouseEnter={handleMouseEnter} 
            handleMouseLeave={handleMouseLeave} 
            openContactModal={openContactModal} 
          />
        } />
        <Route path="/website-design-company-in-hyderabad" element={
          <WebsiteDesignHyderabadPage 
            handleMouseEnter={handleMouseEnter} 
            handleMouseLeave={handleMouseLeave} 
            openContactModal={openContactModal} 
          />
        } />
        <Route path="/social-media-marketing-hyderabad" element={
          <SocialMediaHyderabadPage 
            handleMouseEnter={handleMouseEnter} 
            handleMouseLeave={handleMouseLeave} 
            openContactModal={openContactModal} 
          />
        } />
        <Route path="/google-ads-management-hyderabad" element={
          <GoogleAdsHyderabadPage 
            handleMouseEnter={handleMouseEnter} 
            handleMouseLeave={handleMouseLeave} 
            openContactModal={openContactModal} 
          />
        } />
        <Route path="/logo-design-and-branding-hyderabad" element={
          <BrandingHyderabadPage 
            handleMouseEnter={handleMouseEnter} 
            handleMouseLeave={handleMouseLeave} 
            openContactModal={openContactModal} 
          />
        } />
      </Routes>

      {/* Contact Modal */}
      <AnimatePresence>
        {isContactModalOpen && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center px-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsContactModalOpen(false)}
              className="absolute inset-0 bg-bg/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="relative bg-bg-secondary border border-border-soft rounded-[2rem] max-w-2xl w-full overflow-hidden shadow-2xl z-20"
            >
              <button 
                onClick={() => setIsContactModalOpen(false)}
                className="absolute top-6 right-6 text-muted hover:text-white-soft transition-colors z-10"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <X size={24} />
              </button>
              
              <div className="grid grid-cols-1 md:grid-cols-5 h-full">
                <div className="md:col-span-2 bg-accent p-8 text-white-soft hidden md:flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-2xl font-bold mb-4">Let's build something great.</h3>
                    <p className="text-white/80 text-sm leading-relaxed">
                      Tell us about your project and we'll help you scale to the next level.
                    </p>
                  </div>
                  <div className="space-y-6">
                    <div className="space-y-4">
                      <a 
                        href="mailto:hello@digistellar.in" 
                        className="flex items-center gap-3 text-sm hover:text-white transition-colors"
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                      >
                        <Mail size={16} /> hello@digistellar.in
                      </a>
                      <a 
                        href="tel:+919951112341" 
                        className="flex items-center gap-3 text-sm hover:text-white transition-colors"
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                      >
                        <Phone size={16} /> +91 99511 12341
                      </a>
                      <a 
                        href="https://wa.me/917684865330" 
                        className="flex items-center gap-3 text-sm hover:text-white transition-colors"
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                      >
                        <MessageCircle size={16} /> +91 76848 65330
                      </a>
                    </div>

                    <div className="pt-6 border-t border-white/20">
                      <p className="text-[0.7rem] uppercase tracking-widest font-bold mb-4 opacity-70">Follow Us</p>
                      <div className="flex gap-3">
                        {[
                          { icon: <Instagram size={16} />, link: 'https://www.instagram.com/digistellar_in/', label: 'Instagram' },
                          { icon: <Linkedin size={16} />, link: 'https://www.linkedin.com/in/digistellar-in-528a57382/', label: 'LinkedIn' },
                          { icon: <Facebook size={16} />, link: 'https://www.facebook.com/people/DigiStellar/61580498993824/', label: 'Facebook' }
                        ].map((social, i) => (
                          <a 
                            key={i} 
                            href={social.link} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            aria-label={social.label}
                            className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-all"
                            onMouseEnter={handleMouseEnter}
                            onMouseLeave={handleMouseLeave}
                          >
                            {social.icon}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="md:col-span-3 p-8">
                  <p className="font-display text-xl font-bold mb-6 text-white-soft">Get Started</p>
                  <form action="https://formspree.io/f/xlgpkden" method="POST" className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[0.75rem] text-muted uppercase tracking-wider font-semibold">Full Name</label>
                      <input name="name" type="text" placeholder="Arjun Sharma" className="w-full bg-bg-tertiary border border-border-soft rounded-xl px-4 py-3 text-white-soft text-[0.85rem] outline-none focus:border-accent transition-colors" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} required />
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-[0.75rem] text-muted uppercase tracking-wider font-semibold">Email</label>
                        <input name="email" type="email" placeholder="arjun@company.com" className="w-full bg-bg-tertiary border border-border-soft rounded-xl px-4 py-3 text-white-soft text-[0.85rem] outline-none focus:border-accent transition-colors" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} required />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[0.75rem] text-muted uppercase tracking-wider font-semibold">Mobile</label>
                        <input name="mobile" type="tel" placeholder="+91 99511 12341" className="w-full bg-bg-tertiary border border-border-soft rounded-xl px-4 py-3 text-white-soft text-[0.85rem] outline-none focus:border-accent transition-colors" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} required />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[0.75rem] text-muted uppercase tracking-wider font-semibold">Service</label>
                      <select name="service" value={selectedService} onChange={(e) => setSelectedService(e.target.value)} className="w-full bg-bg-tertiary border border-border-soft rounded-xl px-4 py-3 text-white-soft text-[0.85rem] outline-none focus:border-accent transition-colors appearance-none" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
                        <option value="">Select a service…</option>
                        <option>SEO & Organic Growth</option>
                        <option>Paid Advertising</option>
                        <option>Social Media Management</option>
                        <option>Website Building</option>
                        <option>Brand Identity & Design</option>
                        <option>Content Marketing</option>
                        <option>Full-Service Partnership</option>
                      </select>
                    </div>
                    
                    <div className="space-y-1.5">
                      <label className="text-[0.75rem] text-muted uppercase tracking-wider font-semibold">Message</label>
                      <textarea name="message" placeholder="Tell us about your goals…" className="w-full bg-bg-tertiary border border-border-soft rounded-xl px-4 py-3 text-white-soft text-[0.85rem] outline-none focus:border-accent transition-colors min-h-[80px] resize-none" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} required></textarea>
                    </div>
                    
                    <button 
                      type="submit" 
                      className="w-full py-3 bg-accent text-white-soft rounded-full text-[0.9rem] font-bold hover:shadow-[0_0_20px_rgba(249,69,45,0.3)] transition-all flex items-center justify-center gap-2"
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                    >
                      Send Message <ArrowRight size={16} />
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

const ImageBannerCarousel = ({ handleMouseEnter, handleMouseLeave }: { handleMouseEnter: () => void, handleMouseLeave: () => void }) => {
  const [index, setIndex] = useState(0);
  const banners = [
    { id: 1, image: 'https://res.cloudinary.com/dxsj2kcwu/image/upload/v1766734209/ChatGPT_Image_Dec_26_2025_12_59_57_PM_y4a7nm.png', title: 'Digital Excellence' },
    { id: 2, image: 'https://res.cloudinary.com/dxsj2kcwu/image/upload/v1766733864/ChatGPT_Image_Dec_26_2025_12_54_09_PM_plqaop.png', title: 'Growth Engineered' },
    { id: 3, image: 'https://res.cloudinary.com/dxsj2kcwu/image/upload/v1766732961/ChatGPT_Image_Dec_26_2025_12_39_11_PM_rifzcr.png', title: 'Stellar Results' },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % banners.length);
    }, 4000); // Slightly longer interval for a more relaxed feel
    return () => clearInterval(timer);
  }, [banners.length]);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 1.1
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.9
    })
  };

  return (
    <div className="px-[5vw] py-10">
      <div 
        className="relative w-full h-[300px] md:h-[500px] rounded-[2.5rem] overflow-hidden group shadow-2xl"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <AnimatePresence initial={false} custom={1}>
          <motion.div
            key={index}
            custom={1}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 35 },
              opacity: { duration: 0.6 },
              scale: { duration: 1.2, ease: "easeOut" }
            }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-black/20 z-10" />
            <img 
              src={banners[index].image} 
              alt={banners[index].title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-12 z-20">
              <div className="overflow-hidden">
                <motion.h3 
                  initial={{ y: 100 }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-4xl md:text-6xl font-black text-white-soft tracking-tighter"
                >
                  {banners[index].title}
                </motion.h3>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dots */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-4 z-30">
          {banners.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className="relative h-2 group"
              aria-label={`Go to slide ${i + 1}`}
            >
              <div className={`h-full rounded-full transition-all duration-500 ease-out ${
                i === index ? 'bg-accent w-12' : 'bg-white/30 w-3 group-hover:bg-white/50'
              }`} />
              {i === index && (
                <motion.div 
                  layoutId="activeDot"
                  className="absolute inset-0 bg-accent rounded-full blur-sm opacity-50"
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

function HomePage({ 
  handleMouseEnter, 
  handleMouseLeave, 
  openContactModal,
  selectedService,
  setSelectedService
}: { 
  handleMouseEnter: () => void, 
  handleMouseLeave: () => void,
  openContactModal: (serviceTitle?: string) => void,
  selectedService: string,
  setSelectedService: (val: string) => void
}) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  return (
    <>
      <SEO 
        title="Digital Marketing Agency in Hyderabad | Digistellar"
        description="Digistellar is a Hyderabad digital marketing agency building websites, SEO, and paid campaigns for growing businesses. One team for your website, your traffic, and your leads."
        canonical="https://digistellar.in/"
        ogImage="https://digistellar.in/og-image.jpg"
      />
      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center px-[5vw] pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_50%,black_30%,transparent_100%)] opacity-60 pointer-events-none"></div>
        <div className="absolute w-[520px] h-[520px] bg-[rgba(249,69,45,0.18)] rounded-full blur-[90px] -top-[120px] -right-[80px] pointer-events-none"></div>
        <div className="absolute w-[350px] h-[350px] bg-[rgba(249,69,45,0.08)] rounded-full blur-[90px] bottom-10 -left-[60px] pointer-events-none"></div>
        
        <div className="relative max-w-[780px]">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-[rgba(249,69,45,0.12)] border border-[rgba(249,69,45,0.25)] rounded-full px-4 py-1.5 text-[0.8rem] font-medium text-accent tracking-[0.06em] uppercase mb-7"
          >
            <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse"></span>
            Shine Across the Digital Galaxy
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display text-[clamp(3rem,7vw,5.5rem)] font-extrabold leading-[1.04] tracking-[-0.04em] mb-6"
          >
            We Launch Brands<br />
            <span className="text-accent block">Into The Stars.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="text-[clamp(0.95rem,1.8vw,1.15rem)] text-muted leading-[1.75] max-w-[540px] mb-10"
          >
            Digistellar Digital Marketing is a full-spectrum digital marketing agency that transforms bold ideas into measurable growth — through strategy, design, and data-driven execution.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-wrap gap-4"
          >
            <Link 
              to="/services" 
              className="bg-accent text-white-soft px-[2.2rem] py-[0.85rem] rounded-full text-[0.95rem] font-medium hover:shadow-[0_0_32px_rgba(249,69,45,0.35)] hover:-translate-y-0.5 transition-all"
              onMouseEnter={handleMouseEnter} 
              onMouseLeave={handleMouseLeave}
            >
              Explore Services
            </Link>
            <Link 
              to="/portfolio" 
              className="border border-border-soft text-white-soft px-[2.2rem] py-[0.85rem] rounded-full text-[0.95rem] font-normal hover:border-white/30 hover:bg-white/5 transition-all"
              onMouseEnter={handleMouseEnter} 
              onMouseLeave={handleMouseLeave}
            >
              View Our Work
            </Link>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="flex flex-wrap gap-10 mt-16"
          >
            {[
              { num: '50+', label: 'Brands Elevated' },
              { num: '4X', label: 'Average ROAS' },
              { num: '3 years', label: 'Industry Experience' }
            ].map((stat, i) => (
              <div key={i} className="border-l-2 border-accent pl-[1.1rem]">
                <div className="font-display text-[2rem] font-extrabold leading-none text-white-soft">{stat.num}</div>
                <div className="text-[0.8rem] text-muted mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Marquee */}
      <div className="bg-bg-secondary border-y border-border-soft overflow-hidden py-4">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex gap-12 whitespace-nowrap"
        >
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-12">
              {[
                'SEO Optimization', 'Paid Media', 'Social Media Growth', 
                'Brand Identity', 'Content Strategy', 'Website Building', 
                'Email Marketing'
              ].map((item, j) => (
                <div key={j} className="font-display text-[0.85rem] font-bold tracking-[0.12em] uppercase text-muted flex items-center gap-4">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
                  {item}
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Services Section */}
      <section id="services" className="px-[5vw] py-28">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <p className="text-[0.78rem] tracking-[0.12em] uppercase text-accent font-semibold mb-3">What We Do</p>
          <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-tight leading-[1.1] mb-4">Services Built<br />for Scale</h2>
          <p className="text-muted text-base leading-[1.7] max-w-[480px]">From visibility to conversion, every service we offer is engineered to compound your brand's momentum.</p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border-soft border border-border-soft rounded-[1.2rem] overflow-hidden">
          {[
            { icon: <Search className="text-accent" />, title: 'SEO & Organic Growth', path: '/seo-services', desc: 'Rank higher, get found faster. We build sustainable search authority through technical SEO, content, and authority signals.' },
            { icon: <Megaphone className="text-accent" />, title: 'Paid Advertising', path: '/google-ads-management', desc: 'Google, Meta, LinkedIn — precision campaigns that maximize every rupee of ad spend with relentless optimization.' },
            { icon: <Smartphone className="text-accent" />, title: 'Social Media Management', path: '/social-media-marketing', desc: 'Content calendars, community building, and platform-native creative that converts followers into fans and fans into customers.' },
            { icon: <Layout className="text-accent" />, title: 'Website Building', path: '/website-design-and-development', desc: 'High-performance, conversion-focused websites built with modern technologies to turn visitors into loyal customers.' },
            { icon: <Palette className="text-accent" />, title: 'Brand Identity & Design', path: '/branding-and-logo-design', desc: 'Logos, visual systems, and brand guidelines that make your company impossible to forget — across every touchpoint.' },
            { icon: <PenTool className="text-accent" />, title: 'Full-Funnel Digital Marketing', path: '/digital-marketing-services', desc: 'Integrated growth programs driving customer acquisition, local search authority, and high-intent inbound enquiries.' }
          ].map((service, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-bg p-10 relative group overflow-hidden hover:bg-bg-secondary transition-colors flex flex-col justify-between"
              onMouseEnter={handleMouseEnter} 
              onMouseLeave={handleMouseLeave}
            >
              <div>
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-accent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-400"></div>
                <div className="w-12 h-12 bg-[rgba(249,69,45,0.12)] rounded-xl flex items-center justify-center mb-6 text-xl">
                  {service.icon}
                </div>
                <h3 className="font-display text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-muted text-[0.9rem] leading-[1.7] mb-6">{service.desc}</p>
              </div>

              <div className="pt-4 border-t border-border-soft flex items-center justify-between">
                <Link
                  to={service.path}
                  className="text-accent text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                >
                  Explore Service <ArrowRight size={14} />
                </Link>
                <button
                  type="button"
                  onClick={() => openContactModal(service.title)}
                  className="text-xs text-muted hover:text-white-soft underline"
                >
                  Get Quote
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Image Banner Carousel */}
      <ImageBannerCarousel handleMouseEnter={handleMouseEnter} handleMouseLeave={handleMouseLeave} />

      {/* Process Section */}
      <section id="process" className="px-[5vw] py-28 bg-bg-tertiary">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-[0.78rem] tracking-[0.12em] uppercase text-accent font-semibold mb-3">Our Process</p>
          <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-tight leading-[1.1] mb-4">How We Launch<br />Your Success</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Connector Line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-border-soft -translate-y-1/2 z-0"></div>
          
          {[
            { step: '01', icon: <Lightbulb />, title: 'Discovery', desc: 'We dive deep into your brand, audience, and market landscape to find untapped opportunities.' },
            { step: '02', icon: <Target />, title: 'Strategy', desc: 'Crafting a data-backed roadmap designed to hit your specific growth KPIs and business goals.' },
            { step: '03', icon: <Rocket />, title: 'Execution', desc: 'Our specialists deploy high-impact campaigns across search, social, and paid channels.' },
            { step: '04', icon: <RefreshCcw />, title: 'Optimization', desc: 'Relentless testing and scaling to ensure your brand continues to dominate and grow.' }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative z-10 bg-bg p-8 rounded-2xl border border-border-soft hover:border-accent transition-colors group"
              onMouseEnter={handleMouseEnter} 
              onMouseLeave={handleMouseLeave}
            >
              <div className="absolute -top-4 -left-4 w-10 h-10 bg-accent text-white-soft rounded-full flex items-center justify-center font-display font-bold text-sm shadow-lg">
                {item.step}
              </div>
              <div className="w-14 h-14 bg-accent-soft rounded-2xl flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="font-display text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-muted text-[0.85rem] leading-[1.6]">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="px-[5vw] py-28 bg-bg-secondary">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <p className="text-[0.78rem] tracking-[0.12em] uppercase text-accent font-semibold mb-3">Our Work</p>
          <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-tight leading-[1.1] mb-4">Campaigns That<br />Move the Needle</h2>
          <p className="text-muted text-base leading-[1.7] max-w-[480px]">A curated look at brands we've helped launch, scale, and dominate their categories.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20 mt-14">
          {/* Vertical Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:row-span-2 rounded-3xl overflow-hidden border border-border-soft shadow-xl bg-bg-secondary group relative h-full min-h-[500px]"
            onMouseEnter={handleMouseEnter} 
            onMouseLeave={handleMouseLeave}
          >
            <img 
              src="https://res.cloudinary.com/dxsj2kcwu/image/upload/v1766749040/ddcv-01_lfjoyu.png" 
              alt="Brand campaign and visual strategy creative for growing Hyderabad businesses" 
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </motion.div>

          {/* Square Image 1 */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="rounded-3xl overflow-hidden border border-border-soft shadow-xl bg-bg-secondary group relative aspect-square"
            onMouseEnter={handleMouseEnter} 
            onMouseLeave={handleMouseLeave}
          >
            <img 
              src="https://res.cloudinary.com/dxsj2kcwu/image/upload/v1766746819/Untitled_design_57_ltpfob.png" 
              alt="Social media management and advertising creative design by Digistellar" 
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </motion.div>

          {/* Square Image 2 */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="rounded-3xl overflow-hidden border border-border-soft shadow-xl bg-bg-secondary group relative aspect-square"
            onMouseEnter={handleMouseEnter} 
            onMouseLeave={handleMouseLeave}
          >
            <img 
              src="https://res.cloudinary.com/dxsj2kcwu/image/upload/v1766747126/Untitled_design_59_hzsxxl.png" 
              alt="Paid digital advertising and conversion campaign design showcase" 
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </motion.div>
        </div>
        
        <div className="text-center">
          <Link 
            to="/works" 
            className="inline-flex items-center gap-2 text-white-soft border border-white/20 px-10 py-4 rounded-full font-bold hover:bg-white/10 transition-all"
            onMouseEnter={handleMouseEnter} 
            onMouseLeave={handleMouseLeave}
          >
            See All Projects <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="px-[5vw] py-28 overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-[0.78rem] tracking-[0.12em] uppercase text-accent font-semibold mb-3">Testimonials</p>
          <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-tight leading-[1.1] mb-4">What Our Clients<br />Are Saying</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: 'Rajesh Sharma', role: 'Director, Reymedic', text: 'DigiStellar\'s expertise in pharma marketing helped Reymedic reach a wider audience. Their digital strategies are precise and highly effective for our industry.' },
            { name: 'Priya Iyer', role: 'Marketing Head, Reyanova', text: 'The brand transformation for Reyanova was exceptional. Their team understands the nuances of the pharmaceutical sector and delivers stellar results.' },
            { name: 'Amit Patel', role: 'Founder, Webscynix', text: 'Partnering with DigiStellar for our digital marketing solutions was the best decision. Their innovative approach and technical skill have significantly boosted our client engagement.' }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-bg-secondary p-10 rounded-3xl border border-border-soft relative"
              onMouseEnter={handleMouseEnter} 
              onMouseLeave={handleMouseLeave}
            >
              <Quote className="text-accent/20 absolute top-8 right-8" size={48} />
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, j) => <span key={j} className="text-accent text-sm">★</span>)}
              </div>
              <p className="text-white-soft text-[1.05rem] leading-[1.6] mb-8 italic">"{item.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-surface rounded-full flex items-center justify-center font-display font-bold text-accent">
                  {item.name.charAt(0)}
                </div>
                <div>
                  <div className="font-display font-bold text-white-soft">{item.name}</div>
                  <div className="text-muted text-xs uppercase tracking-wider">{item.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="px-[5vw] py-20">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-accent rounded-[2rem] p-10 lg:p-20 text-center relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          <h2 className="font-display text-[clamp(2rem,5vw,4rem)] font-extrabold text-white-soft leading-tight mb-8 relative z-10">
            Ready to Take Your Brand<br />to the Next Level?
          </h2>
          <Link 
            to="/contact" 
            className="inline-flex items-center gap-3 bg-white-soft text-accent px-10 py-4 rounded-full font-display font-bold text-lg hover:shadow-2xl hover:-translate-y-1 transition-all relative z-10"
            onMouseEnter={handleMouseEnter} 
            onMouseLeave={handleMouseLeave}
          >
            Get Started Now <ArrowRight size={20} />
          </Link>
        </motion.div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="px-[5vw] py-28 bg-bg-secondary">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <p className="text-[0.78rem] tracking-[0.12em] uppercase text-accent font-semibold mb-3">FAQ</p>
            <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-tight leading-[1.1] mb-4">Common Questions</h2>
          </motion.div>

          <div className="space-y-4">
            {[
              { q: 'How long does it take to see results from SEO?', a: 'SEO is a long-term strategy. While some technical improvements can show impact quickly, significant organic growth typically takes 3 to 6 months of consistent effort.' },
              { q: 'What industries do you specialize in?', a: 'We work with a wide range of industries including Tech, E-commerce, Finance, and Lifestyle brands. Our data-driven approach is adaptable to any market.' },
              { q: 'Do you offer custom marketing packages?', a: 'Absolutely. We understand that every brand is unique. We craft tailored strategies based on your specific goals, budget, and timeline.' },
              { q: 'How do you measure campaign success?', a: 'We focus on KPIs that matter to your bottom line — ROAS, conversion rates, organic traffic growth, and cost per acquisition. You get transparent, real-time reporting.' }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="border border-border-soft rounded-2xl overflow-hidden"
              >
                <button 
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors"
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  onMouseEnter={handleMouseEnter} 
                  onMouseLeave={handleMouseLeave}
                >
                  <span className="font-display font-bold text-white-soft">{item.q}</span>
                  <motion.div
                    animate={{ rotate: activeFaq === i ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="text-accent" size={20} />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {activeFaq === i && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 pt-0 text-muted text-[0.9rem] leading-[1.7] border-t border-border-soft/50">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-[5vw] py-28 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <p className="text-[0.78rem] tracking-[0.12em] uppercase text-accent font-semibold mb-3">Contact Us</p>
          <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-tight leading-[1.1]">Let's Build<br />Something Stellar</h2>
        </motion.div>
        
        <div className="bg-bg-secondary border border-border-soft rounded-3xl grid grid-cols-1 lg:grid-cols-2 overflow-hidden">
          <div className="p-10 lg:p-16 bg-gradient-to-br from-bg-secondary to-bg-tertiary relative overflow-hidden">
            <div className="absolute w-80 h-80 rounded-full bg-[rgba(249,69,45,0.12)] -bottom-20 -left-20 blur-[60px] pointer-events-none"></div>
            <div className="relative z-20">
              <p className="text-[0.78rem] tracking-[0.12em] uppercase text-accent font-semibold mb-4">Get In Touch</p>
              <h3 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] font-bold leading-tight mb-4">Ready to<br />launch your brand?</h3>
              <p className="text-muted text-[0.92rem] leading-[1.75] max-w-[320px] mb-8">Tell us about your goals. We'll craft a tailored strategy and get back to you within 24 hours.</p>
              
              <div className="space-y-5">
                {[
                  { icon: <MapPin size={18} />, text: 'Hyderabad, Telangana, India', link: 'https://maps.google.com/?q=Hyderabad,Telangana' },
                  { icon: <Mail size={18} />, text: 'hello@digistellar.in', link: 'mailto:hello@digistellar.in' },
                  { icon: <Phone size={18} />, text: '+91 99511 12341', link: 'tel:+919951112341' },
                  { icon: <MessageCircle size={18} />, text: '+91 76848 65330', link: 'https://wa.me/917684865330' }
                ].map((detail, i) => (
                  <a 
                    key={i} 
                    href={detail.link}
                    className="flex items-center gap-3 text-muted text-[0.9rem] hover:text-accent transition-colors w-fit relative z-30"
                    onMouseEnter={handleMouseEnter} 
                    onMouseLeave={handleMouseLeave}
                  >
                    <span className="w-8.5 h-8.5 bg-[rgba(249,69,45,0.12)] rounded-lg flex items-center justify-center text-accent shrink-0">
                      {detail.icon}
                    </span>
                    {detail.text}
                  </a>
                ))}
              </div>
              
              <div className="mt-10 flex gap-3 relative z-30">
                {[
                  { icon: <Instagram size={18} />, link: 'https://www.instagram.com/digistellar_in/', label: 'Instagram' },
                  { icon: <Linkedin size={18} />, link: 'https://www.linkedin.com/in/digistellar-in-528a57382/', label: 'LinkedIn' },
                  { icon: <Facebook size={18} />, link: 'https://www.facebook.com/people/DigiStellar/61580498993824/', label: 'Facebook' }
                ].map((social, i) => (
                  <a 
                    key={i} 
                    href={social.link} 
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-8.5 h-8.5 bg-surface border border-border-soft rounded-lg flex items-center justify-center text-muted hover:border-accent hover:text-accent transition-all"
                    onMouseEnter={handleMouseEnter} 
                    onMouseLeave={handleMouseLeave}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
          
          <form action="https://formspree.io/f/xlgpkden" method="POST" className="p-10 lg:p-16">
            <div className="space-y-5.5">
              <div className="space-y-2">
                <label className="text-[0.82rem] text-muted tracking-wide">Full Name</label>
                <input name="name" type="text" placeholder="Arjun Sharma" className="w-full bg-bg-tertiary border border-border-soft rounded-xl px-4 py-3.5 text-white-soft text-[0.9rem] outline-none focus:border-accent transition-colors" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} required />
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[0.82rem] text-muted tracking-wide">Email Address</label>
                  <input name="email" type="email" placeholder="arjun@company.com" className="w-full bg-bg-tertiary border border-border-soft rounded-xl px-4 py-3.5 text-white-soft text-[0.9rem] outline-none focus:border-accent transition-colors" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} required />
                </div>
                <div className="space-y-2">
                  <label className="text-[0.82rem] text-muted tracking-wide">Mobile Number</label>
                  <input name="mobile" type="tel" placeholder="+91 99511 12341" className="w-full bg-bg-tertiary border border-border-soft rounded-xl px-4 py-3.5 text-white-soft text-[0.9rem] outline-none focus:border-accent transition-colors" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} required />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[0.82rem] text-muted tracking-wide">Service Interested In</label>
                <select name="service" value={selectedService} onChange={(e) => setSelectedService(e.target.value)} className="w-full bg-bg-tertiary border border-border-soft rounded-xl px-4 py-3.5 text-white-soft text-[0.9rem] outline-none focus:border-accent transition-colors appearance-none" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
                  <option value="">Select a service…</option>
                  <option>SEO & Organic Growth</option>
                  <option>Paid Advertising</option>
                  <option>Social Media Management</option>
                  <option>Website Building</option>
                  <option>Brand Identity & Design</option>
                  <option>Content Marketing</option>
                  <option>Full-Service Partnership</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[0.82rem] text-muted tracking-wide">Message</label>
                <textarea name="message" placeholder="Tell us about your project, goals, and timeline…" className="w-full bg-bg-tertiary border border-border-soft rounded-xl px-4 py-3.5 text-white-soft text-[0.9rem] outline-none focus:border-accent transition-colors min-h-[110px] resize-none" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} required></textarea>
              </div>
              
              <button 
                type="submit" 
                className="w-full py-[0.85rem] rounded-full text-[0.95rem] font-medium transition-all flex items-center justify-center gap-2 bg-accent text-white-soft hover:shadow-[0_0_32px_rgba(249,69,45,0.35)]"
                onMouseEnter={handleMouseEnter} 
                onMouseLeave={handleMouseLeave}
              >
                Send Message <ArrowRight size={18} />
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-bg-secondary border-t border-border-soft px-[5vw] pt-12 pb-6">
          <div className="flex flex-wrap justify-between gap-8 pb-8 border-b border-border-soft">
          <div className="max-w-[260px]">
            <Link to="/" className="font-display font-extrabold text-[1.3rem] tracking-tighter text-white-soft block mb-2">
              Digi<span className="text-accent">Stellar</span>
            </Link>
            <p className="text-muted text-[0.85rem] leading-[1.6] mb-6">Elevating brands from earth to orbit — through strategy, creativity, and data-driven marketing.</p>
            <div className="flex gap-4">
              {[
                { Icon: Instagram, link: 'https://www.instagram.com/digistellar_in/', label: 'Instagram' },
                { Icon: Linkedin, link: 'https://www.linkedin.com/in/digistellar-in-528a57382/', label: 'LinkedIn' },
                { Icon: Facebook, link: 'https://www.facebook.com/people/DigiStellar/61580498993824/', label: 'Facebook' }
              ].map((item, i) => (
                <a 
                  key={i} 
                  href={item.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label={item.label}
                  className="w-9 h-9 bg-bg rounded-lg flex items-center justify-center text-muted hover:bg-accent hover:text-white-soft transition-all"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <item.Icon size={16} />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <p className="font-display text-[0.85rem] font-bold tracking-[0.08em] uppercase text-muted mb-4">Navigation</p>
            <ul className="flex flex-col gap-2">
              <li><Link to="/" className="text-muted text-[0.88rem] hover:text-white-soft transition-colors">Home</Link></li>
              <li><Link to="/services" className="text-muted text-[0.88rem] hover:text-white-soft transition-colors">Services</Link></li>
              <li><Link to="/portfolio" className="text-muted text-[0.88rem] hover:text-white-soft transition-colors">Portfolio</Link></li>
              <li><Link to="/contact" className="text-muted text-[0.88rem] hover:text-white-soft transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <p className="font-display text-[0.85rem] font-bold tracking-[0.08em] uppercase text-muted mb-4">Core Services</p>
            <ul className="flex flex-col gap-2">
              <li><Link to="/digital-marketing-services" className="text-muted text-[0.88rem] hover:text-white-soft transition-colors">Digital Marketing</Link></li>
              <li><Link to="/seo-services" className="text-muted text-[0.88rem] hover:text-white-soft transition-colors">SEO Services</Link></li>
              <li><Link to="/website-design-and-development" className="text-muted text-[0.88rem] hover:text-white-soft transition-colors">Website Design</Link></li>
              <li><Link to="/social-media-marketing" className="text-muted text-[0.88rem] hover:text-white-soft transition-colors">Social Media Marketing</Link></li>
              <li><Link to="/google-ads-management" className="text-muted text-[0.88rem] hover:text-white-soft transition-colors">Google Ads Management</Link></li>
              <li><Link to="/branding-and-logo-design" className="text-muted text-[0.88rem] hover:text-white-soft transition-colors">Branding & Logo Design</Link></li>
            </ul>
          </div>

          <div>
            <p className="font-display text-[0.85rem] font-bold tracking-[0.08em] uppercase text-muted mb-4">Hyderabad Services</p>
            <ul className="flex flex-col gap-2">
              <li><Link to="/digital-marketing-services-in-hyderabad" className="text-muted text-[0.88rem] hover:text-white-soft transition-colors">Digital Marketing (Hyd)</Link></li>
              <li><Link to="/seo-services-in-hyderabad" className="text-muted text-[0.88rem] hover:text-white-soft transition-colors">SEO Services (Hyd)</Link></li>
              <li><Link to="/website-design-company-in-hyderabad" className="text-muted text-[0.88rem] hover:text-white-soft transition-colors">Website Design (Hyd)</Link></li>
              <li><Link to="/social-media-marketing-hyderabad" className="text-muted text-[0.88rem] hover:text-white-soft transition-colors">Social Media (Hyd)</Link></li>
              <li><Link to="/google-ads-management-hyderabad" className="text-muted text-[0.88rem] hover:text-white-soft transition-colors">Google Ads (Hyd)</Link></li>
              <li><Link to="/logo-design-and-branding-hyderabad" className="text-muted text-[0.88rem] hover:text-white-soft transition-colors">Logo Design (Hyd)</Link></li>
            </ul>
          </div>

          <div>
            <p className="font-display text-[0.85rem] font-bold tracking-[0.08em] uppercase text-muted mb-4">Legal</p>
            <ul className="flex flex-col gap-2">
              <li><Link to="/contact" className="text-muted text-[0.88rem] hover:text-white-soft transition-colors">Privacy Policy</Link></li>
              <li><Link to="/contact" className="text-muted text-[0.88rem] hover:text-white-soft transition-colors">Terms of Service</Link></li>
              <li><Link to="/contact" className="text-muted text-[0.88rem] hover:text-white-soft transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-wrap justify-between items-center gap-4 pt-6 text-[0.8rem] text-muted">
          <span>© 2026 Digistellar Digital Marketing. All rights reserved.</span>
          <span>Crafted with ✦ in Hyderabad, Telangana</span>
        </div>
      </footer>
    </>
  );
}
