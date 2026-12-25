import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  ArrowLeft, 
  Send, 
  Instagram, 
  Linkedin, 
  Facebook, 
  MessageCircle
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import SEO from './components/SEO.tsx';
import { trackContactConversion } from './utils/analytics.ts';

export default function ContactPage({ 
  handleMouseEnter, 
  handleMouseLeave,
  selectedService,
  setSelectedService
}: { 
  handleMouseEnter: () => void, 
  handleMouseLeave: () => void,
  selectedService: string,
  setSelectedService: (val: string) => void
}) {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const form = e.currentTarget;
    const formData = new FormData(form);

    // Track conversion event for Google Ads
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
      console.error('Form submission error:', err);
    } finally {
      setIsSubmitting(false);
      navigate('/thank-you');
    }
  };

  return (
    <div className="min-h-screen bg-bg text-white-soft pt-20">
      <SEO 
        title="Contact Us | Digistellar Digital Marketing Hyderabad"
        description="Get in touch with Digistellar for digital marketing, SEO, Google Ads, website design and branding in Hyderabad. Call +91 99511 12341 or email hello@digistellar.in."
        canonical="https://digistellar.in/contact"
        schema={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "name": "Contact Digistellar",
          "url": "https://digistellar.in/contact",
          "description": "Contact Digistellar for digital marketing services in Hyderabad.",
          "mainEntity": {
            "@type": "ProfessionalService",
            "name": "Digistellar Digital Marketing",
            "telephone": "+91-99511-12341",
            "email": "hello@digistellar.in"
          }
        }}
      />
      <section className="px-[5vw] py-24">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-4">Get In Touch</p>
            <h1 className="font-display text-[clamp(min(2.5rem,8.2vw),5vw,4rem)] font-extrabold tracking-tight leading-[1.1] mb-8">
              Let's Start Your <span className="text-accent">Stellar Journey.</span>
            </h1>
            <p className="text-muted text-lg leading-[1.7] mb-12 max-w-[500px]">
              Ready to take your brand to the next level? Fill out the form or reach out directly to start the conversation.
            </p>

            <div className="space-y-8 mb-16">
              {[
                { icon: <Mail />, title: 'Email Us', value: 'hello@digistellar.in', link: 'mailto:hello@digistellar.in' },
                { icon: <Phone />, title: 'Call Us', value: '+91 99511 12341', link: 'tel:+919951112341' },
                { icon: <MessageCircle />, title: 'WhatsApp Us', value: '+91 76848 65330', link: 'https://wa.me/917684865330' },
                { icon: <MapPin />, title: 'Visit Us', value: 'Hyderabad, Telangana', link: 'https://maps.google.com/?q=Hyderabad,Telangana' }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-6 group">
                  <div className="w-14 h-14 bg-bg-secondary rounded-2xl flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white-soft transition-all duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-display text-[0.85rem] font-bold tracking-[0.08em] uppercase text-muted mb-1">{item.title}</p>
                    <a 
                      href={item.link} 
                      className="text-xl font-medium hover:text-accent transition-colors"
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                    >
                      {item.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <p className="font-display text-[0.85rem] font-bold tracking-[0.08em] uppercase text-muted mb-6">Follow Our Orbit</p>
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
                    className="w-12 h-12 bg-bg-secondary rounded-xl flex items-center justify-center text-muted hover:bg-accent hover:text-white-soft transition-all"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <item.Icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-bg-secondary p-10 md:p-14 rounded-[3rem] border border-border-soft relative"
          >
            <h2 className="font-display text-2xl font-bold mb-6 text-white-soft">Send Us a Message</h2>
            <form
              onSubmit={handleSubmit}
              action="https://formspree.io/f/xlgpkden"
              method="POST"
              className="space-y-6"
            >
              <input type="hidden" name="_next" value="https://digistellar.in/thank-you" />
              <input type="hidden" name="_source" value="contact_page" />
              <div className="space-y-2">
                <label className="text-[0.8rem] font-bold uppercase tracking-wider text-muted ml-1">Full Name</label>
                <input 
                  required
                  name="name"
                  type="text" 
                  placeholder="John Doe"
                  className="w-full bg-bg border border-border-soft rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors cursor-pointer"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[0.8rem] font-bold uppercase tracking-wider text-muted ml-1">Email Address</label>
                  <input 
                    required
                    name="email"
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full bg-bg border border-border-soft rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors cursor-pointer"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[0.8rem] font-bold uppercase tracking-wider text-muted ml-1">Mobile Number</label>
                  <input 
                    required
                    name="mobile"
                    type="tel" 
                    placeholder="+91 99511 12341"
                    className="w-full bg-bg border border-border-soft rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors cursor-pointer"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[0.8rem] font-bold uppercase tracking-wider text-muted ml-1">Service Interested In</label>
                <select 
                  name="service"
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full bg-bg border border-border-soft rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors appearance-none cursor-pointer"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <option value="">Select a service</option>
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
                <label className="text-[0.8rem] font-bold uppercase tracking-wider text-muted ml-1">Your Message</label>
                <textarea 
                  required
                  name="message"
                  rows={5}
                  placeholder="Tell us about your project..."
                  className="w-full bg-bg border border-border-soft rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors resize-none cursor-pointer"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                ></textarea>
              </div>
              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-accent text-white-soft py-5 rounded-2xl font-bold text-lg hover:bg-[#e33420] transition-all flex items-center justify-center gap-3 group cursor-pointer disabled:opacity-60"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                {isSubmitting ? (
                  <span>Sending Message…</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-[5vw] py-12 border-t border-border-soft text-center text-muted text-sm">
        <p>© 2026 DigiStellar Agency. All rights reserved.</p>
      </footer>
    </div>
  );
}
