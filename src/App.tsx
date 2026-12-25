import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'motion/react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import WorksPage from './WorksPage.tsx';
import ServicesPage from './ServicesPage.tsx';
import ContactPage from './ContactPage.tsx';
import ThankYouPage from './pages/ThankYouPage.tsx';
import { trackContactConversion } from './utils/analytics.ts';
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
import PricingPage from './pages/PricingPage.tsx';
import WebsiteDesignCostPage from './pages/WebsiteDesignCostPage.tsx';
import SeoPackagesPricingPage from './pages/SeoPackagesPricingPage.tsx';
import LeadPopup from './components/LeadPopup.tsx';
import SEO from './components/SEO.tsx';
import HomePage from './pages/HomePage.tsx';
import PortfolioGridPage from './pages/PortfolioGridPage.tsx';
import CaseStudyDetailPage from './pages/CaseStudyDetailPage.tsx';
import NotFoundPage from './pages/NotFoundPage.tsx';
import Footer from './components/Footer.tsx';
import StickyWhatsApp from './components/StickyWhatsApp.tsx';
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
  const navigate = useNavigate();
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Contact Modal State
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const [isModalSubmitting, setIsModalSubmitting] = useState(false);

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

  const handleModalSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsModalSubmitting(true);
    const form = e.currentTarget;
    const formData = new FormData(form);

    // Track conversion with Google Ads
    trackContactConversion();

    try {
      await fetch('https://formspree.io/f/xlgpkden', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
    } catch (err) {
      console.error('Modal form submission error:', err);
    } finally {
      setIsModalSubmitting(false);
      setIsContactModalOpen(false);
      navigate('/thank-you');
    }
  };

  // The homepage uses the light theme in home.css; every other page keeps the dark one.
  const isHome = location.pathname === '/';
  useLayoutEffect(() => {
    document.documentElement.classList.toggle('theme-paper', isHome);
  }, [isHome]);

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
      {/* Custom Cursor — Two elements: .cur-dot and .cur-ring */}
      <div className="fixed inset-0 pointer-events-none z-[9999] hidden md:block">
        <div 
          className="cur-dot"
          style={{ transform: `translate3d(${cursorPos.x}px, ${cursorPos.y}px, 0) translate(-50%, -50%)` }}
        />
        <motion.div 
          className={`cur-ring ${isHovering ? 'grow' : ''}`}
          style={{ 
            x: ringX, 
            y: ringY,
            translateX: '-50%',
            translateY: '-50%'
          }}
        />
      </div>

      {/* Global Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-[5vw] py-5 transition-all duration-300 ${isMobileMenuOpen ? 'bg-bg' : isScrolled ? 'bg-bg/90 backdrop-blur-lg border-b border-border-soft' : 'bg-transparent'}`}>
        <Link to="/" className="site-logo font-extrabold text-2xl tracking-tighter text-white-soft" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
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
              to="/pricing" 
              className={`text-[0.92rem] font-medium tracking-wide transition-all duration-300 relative group ${location.pathname === '/pricing' ? 'text-accent' : 'text-muted hover:text-white-soft'}`}
              onMouseEnter={handleMouseEnter} 
              onMouseLeave={handleMouseLeave}
            >
              Pricing
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-accent transition-all duration-300 ${location.pathname.startsWith('/pricing') || location.pathname === '/website-design-cost' || location.pathname === '/seo-packages-and-pricing' ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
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
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMobileMenuOpen}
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
            className="fixed inset-0 z-[99] bg-bg flex flex-col items-center px-6 pt-24 pb-10 overflow-y-auto overscroll-contain"
          >
            <div className="flex flex-col items-center gap-6 my-auto text-center">
              {[
                { name: 'Home', path: '/' },
                { name: 'Services Overview', path: '/services' },
                { name: 'Portfolio', path: '/portfolio' },
                { name: 'Pricing & Packages', path: '/pricing' },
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
                <p className="text-[0.7rem] uppercase font-bold text-accent tracking-widest mb-3">Pricing Guides</p>
                <div className="flex flex-col gap-2 text-sm text-muted mb-4">
                  <Link to="/pricing" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white-soft font-semibold text-accent">All Services Pricing</Link>
                  <Link to="/website-design-cost" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white-soft">Website Design Cost Guide</Link>
                  <Link to="/seo-packages-and-pricing" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white-soft">SEO Packages & Retainers</Link>
                </div>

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
          <HomePage />
        } />
        <Route path="/works" element={
          <PortfolioGridPage 
            handleMouseEnter={handleMouseEnter} 
            handleMouseLeave={handleMouseLeave} 
            openContactModal={openContactModal} 
          />
        } />
        <Route path="/portfolio" element={
          <PortfolioGridPage 
            handleMouseEnter={handleMouseEnter} 
            handleMouseLeave={handleMouseLeave} 
            openContactModal={openContactModal} 
          />
        } />
        <Route path="/portfolio/:slug" element={
          <CaseStudyDetailPage 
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
        <Route path="/content-marketing" element={
          <DigitalMarketingHubPage 
            handleMouseEnter={handleMouseEnter} 
            handleMouseLeave={handleMouseLeave} 
            openContactModal={openContactModal} 
          />
        } />

        {/* Pricing Page & Dedicated High-Intent Cost Guides */}
        <Route path="/pricing" element={
          <PricingPage 
            handleMouseEnter={handleMouseEnter} 
            handleMouseLeave={handleMouseLeave} 
            openContactModal={openContactModal} 
          />
        } />
        <Route path="/website-design-cost" element={
          <WebsiteDesignCostPage 
            handleMouseEnter={handleMouseEnter} 
            handleMouseLeave={handleMouseLeave} 
            openContactModal={openContactModal} 
          />
        } />
        <Route path="/seo-packages-and-pricing" element={
          <SeoPackagesPricingPage 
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

        {/* Dedicated Conversion / Thank You Page */}
        <Route path="/thank-you" element={
          <ThankYouPage 
            handleMouseEnter={handleMouseEnter} 
            handleMouseLeave={handleMouseLeave} 
          />
        } />

        {/* Catch-all 404 Route for Unmatched URLs */}
        <Route path="*" element={
          <NotFoundPage 
            handleMouseEnter={handleMouseEnter} 
            handleMouseLeave={handleMouseLeave} 
          />
        } />
      </Routes>

      {/* Shared Footer */}
      <Footer 
        showWordmark={isHome}
        handleMouseEnter={handleMouseEnter} 
        handleMouseLeave={handleMouseLeave} 
      />

      {/* Sticky WhatsApp Floating Button */}
      <StickyWhatsApp />

      {/* Global Lead Capture Popup */}
      <LeadPopup 
        isAnyOtherModalOpen={isContactModalOpen}
        handleMouseEnter={handleMouseEnter}
        handleMouseLeave={handleMouseLeave}
      />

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
                  <form onSubmit={handleModalSubmit} className="space-y-4">
                    <input type="hidden" name="_next" value="https://digistellar.in/thank-you" />
                    <input type="hidden" name="_source" value="contact_modal" />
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
                      disabled={isModalSubmitting}
                      className="w-full py-3 bg-accent text-white-soft rounded-full text-[0.9rem] font-bold hover:shadow-[0_0_20px_rgba(249,69,45,0.3)] transition-all flex items-center justify-center gap-2 disabled:opacity-60"
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                    >
                      {isModalSubmitting ? 'Sending Message…' : (
                        <>
                          Send Message <ArrowRight size={16} />
                        </>
                      )}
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
