import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Facebook, MessageCircle, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  handleMouseEnter?: () => void;
  handleMouseLeave?: () => void;
}

export default function Footer({ handleMouseEnter, handleMouseLeave }: FooterProps) {
  return (
    <footer 
      id="main-footer" 
      aria-label="Site Footer" 
      className="bg-bg-secondary border-t border-border-soft text-white-soft px-[5vw] pt-20 pb-12 relative z-20"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-border-soft">
          {/* Brand & Description */}
          <div className="lg:col-span-4">
            <Link 
              to="/" 
              className="site-logo font-extrabold text-3xl tracking-tighter text-white-soft block mb-4"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              Digi<span className="text-accent">Stellar</span>
            </Link>
            <p className="text-muted text-sm leading-relaxed mb-6 max-w-sm">
              One accountable partner for your website, your traffic, and your revenue. Launching ambitious brands to digital excellence with engineering precision.
            </p>

            <div className="space-y-3 mb-6">
              <a 
                href="mailto:digistellar.in@gmail.com" 
                className="flex items-center gap-3 text-xs sm:text-sm text-muted hover:text-white-soft transition-colors"
              >
                <Mail size={16} className="text-accent shrink-0" />
                <span>digistellar.in@gmail.com</span>
              </a>
              <a 
                href="tel:+919951112341" 
                className="flex items-center gap-3 text-xs sm:text-sm text-muted hover:text-white-soft transition-colors"
              >
                <Phone size={16} className="text-accent shrink-0" />
                <span>+91 99511 12341</span>
              </a>
              <a 
                href="https://wa.me/917684865330" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-3 text-xs sm:text-sm text-muted hover:text-white-soft transition-colors"
              >
                <MessageCircle size={16} className="text-accent shrink-0" />
                <span>+91 76848 65330 (WhatsApp Direct)</span>
              </a>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-muted">
                <MapPin size={16} className="text-accent shrink-0" />
                <span>Hyderabad, Telangana, India</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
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
                  className="w-10 h-10 bg-bg-tertiary border border-border-soft rounded-xl flex items-center justify-center text-muted hover:text-white-soft hover:border-accent hover:bg-accent/15 transition-all duration-200"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <item.Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display uppercase text-sm tracking-wider text-white-soft mb-5">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="text-muted hover:text-white-soft transition-colors">Home</Link></li>
              <li><Link to="/services" className="text-muted hover:text-white-soft transition-colors">Services Overview</Link></li>
              <li><Link to="/portfolio" className="text-muted hover:text-white-soft transition-colors">Portfolio & Work</Link></li>
              <li><Link to="/pricing" className="text-muted hover:text-white-soft transition-colors text-accent font-medium">Pricing & Packages</Link></li>
              <li><Link to="/website-design-cost" className="text-muted hover:text-white-soft transition-colors">Website Cost Guide</Link></li>
              <li><Link to="/seo-packages-and-pricing" className="text-muted hover:text-white-soft transition-colors">SEO Pricing Guide</Link></li>
              <li><Link to="/blog" className="text-muted hover:text-white-soft transition-colors">Blog</Link></li>
              <li><Link to="/contact" className="text-muted hover:text-white-soft transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Core Services Hubs */}
          <div className="lg:col-span-3">
            <h3 className="font-display uppercase text-sm tracking-wider text-white-soft mb-5">
              Core Services
            </h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/seo-services" className="text-muted hover:text-white-soft transition-colors">SEO & Organic Growth</Link></li>
              <li><Link to="/website-design-and-development" className="text-muted hover:text-white-soft transition-colors">Website Design & Dev</Link></li>
              <li><Link to="/google-ads-management" className="text-muted hover:text-white-soft transition-colors">Google Ads Management</Link></li>
              <li><Link to="/social-media-marketing" className="text-muted hover:text-white-soft transition-colors">Social Media Marketing</Link></li>
              <li><Link to="/branding-and-logo-design" className="text-muted hover:text-white-soft transition-colors">Branding & Logo Design</Link></li>
              <li><Link to="/digital-marketing-services" className="text-muted hover:text-white-soft transition-colors">Digital Marketing Services</Link></li>
            </ul>
          </div>

          {/* Regional Hubs (Hyderabad) */}
          <div className="lg:col-span-3">
            <h3 className="font-display uppercase text-sm tracking-wider text-white-soft mb-5">
              Hyderabad Branch
            </h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/digital-marketing-services-in-hyderabad" className="text-muted hover:text-white-soft transition-colors">Digital Marketing Hyderabad</Link></li>
              <li><Link to="/seo-services-in-hyderabad" className="text-muted hover:text-white-soft transition-colors">SEO Services Hyderabad</Link></li>
              <li><Link to="/website-design-company-in-hyderabad" className="text-muted hover:text-white-soft transition-colors">Website Design Hyderabad</Link></li>
              <li><Link to="/mobile-app-development-company-in-hyderabad" className="text-muted hover:text-white-soft transition-colors">Mobile Apps Hyderabad</Link></li>
              <li><Link to="/social-media-marketing-hyderabad" className="text-muted hover:text-white-soft transition-colors">Social Media Hyderabad</Link></li>
              <li><Link to="/google-ads-management-hyderabad" className="text-muted hover:text-white-soft transition-colors">Google Ads Hyderabad</Link></li>
              <li><Link to="/logo-design-and-branding-hyderabad" className="text-muted hover:text-white-soft transition-colors">Logo & Branding Hyderabad</Link></li>
            </ul>
          </div>
        </div>

        <p className="footer-wordmark" aria-hidden="true">DigiStellar</p>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
          <p>© 2026 Digistellar Digital Marketing. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white-soft transition-colors">Privacy Policy</Link>
            <Link to="/contact" className="hover:text-white-soft transition-colors">Terms of Service</Link>
            <span className="text-accent">✦ Built with precision in Hyderabad</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
