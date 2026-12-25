import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { trackContactConversion } from '../utils/analytics.ts';
import { 
  X, 
  CheckCircle2, 
  ArrowRight, 
  MessageCircle, 
  Phone, 
  Sparkles, 
  Video, 
  Clock, 
  ShieldCheck, 
  AlertCircle,
  Loader2
} from 'lucide-react';
import { copyToCrm } from '../utils/sendLead';

export const STORAGE_KEY = 'digistellar_lead_popup_v1';
export const RESHOW_AFTER_DAYS: number | null = null;

// Session-level fallback for environments where localStorage is unavailable/disabled
let sessionBlocked = false;

interface LeadPopupProps {
  isAnyOtherModalOpen?: boolean;
  handleMouseEnter?: () => void;
  handleMouseLeave?: () => void;
}

export default function LeadPopup({ 
  isAnyOtherModalOpen = false, 
  handleMouseEnter, 
  handleMouseLeave 
}: LeadPopupProps) {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const [budget, setBudget] = useState('');

  // Accessibility & DOM refs
  const modalRef = useRef<HTMLDivElement | null>(null);
  const firstInputRef = useRef<HTMLInputElement | null>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);
  const triggerFiredRef = useRef<boolean>(false);
  const hasLoadedRef = useRef<number>(Date.now());
  const bodyScrollYRef = useRef<number>(0);

  // Check if storage blocks the popup
  const checkIsBlocked = useCallback((): boolean => {
    try {
      if (typeof window === 'undefined' || !window.localStorage) return sessionBlocked;
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return sessionBlocked;
      const parsed = JSON.parse(raw);
      if (parsed?.state === 'submitted') {
        return true;
      }
      if (parsed?.state === 'dismissed') {
        if (RESHOW_AFTER_DAYS !== null && typeof RESHOW_AFTER_DAYS === 'number') {
          const daysPassed = (Date.now() - (parsed.ts || 0)) / (1000 * 60 * 60 * 24);
          if (daysPassed >= RESHOW_AFTER_DAYS) {
            return false;
          }
        }
        return true;
      }
      return true;
    } catch (e) {
      return sessionBlocked;
    }
  }, []);

  // Write storage helper with fail-safe
  const writeStorageState = (state: 'submitted' | 'dismissed') => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          state,
          ts: Date.now()
        }));
      }
    } catch (e) {
      sessionBlocked = true;
    }
  };

  // Trigger opener
  const firePopup = useCallback(() => {
    if (triggerFiredRef.current) return;
    if (checkIsBlocked()) return;
    if (location.pathname === '/contact') return;
    if (isAnyOtherModalOpen) return;

    // Minimum 3 seconds delay rule
    const elapsed = Date.now() - hasLoadedRef.current;
    if (elapsed < 3000) {
      setTimeout(() => {
        firePopup();
      }, 3000 - elapsed);
      return;
    }

    triggerFiredRef.current = true;
    previousActiveElement.current = document.activeElement as HTMLElement | null;
    setIsOpen(true);
  }, [checkIsBlocked, location.pathname, isAnyOtherModalOpen]);

  // Handle dismiss (Close button, Escape key, or Backdrop click)
  const handleDismiss = useCallback(() => {
    if (!isOpen) return;
    writeStorageState('dismissed');
    setIsOpen(false);
  }, [isOpen]);

  // Lock body scroll and restore on close
  useEffect(() => {
    if (isOpen) {
      bodyScrollYRef.current = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${bodyScrollYRef.current}px`;
      document.body.style.width = '100%';
      document.body.style.overflow = 'hidden';

      // Focus first input
      setTimeout(() => {
        firstInputRef.current?.focus();
      }, 80);
    } else {
      if (document.body.style.position === 'fixed') {
        const topVal = document.body.style.top;
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        document.body.style.overflow = '';
        const parsedY = parseInt(topVal || '0', 10) * -1;
        window.scrollTo(0, isNaN(parsedY) ? 0 : parsedY);
      }
      // Return focus to previously active element
      if (previousActiveElement.current && typeof previousActiveElement.current.focus === 'function') {
        previousActiveElement.current.focus();
      }
    }
  }, [isOpen]);

  // Accessibility keyboard listeners (Escape & Focus Trap)
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleDismiss();
        return;
      }

      if (e.key === 'Tab') {
        if (!modalRef.current) return;
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;

        const firstElement = focusable[0];
        const lastElement = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleDismiss]);

  // If route changes to /contact while popup is open, close it
  useEffect(() => {
    if (location.pathname === '/contact' && isOpen) {
      handleDismiss();
    }
  }, [location.pathname, isOpen, handleDismiss]);

  // Main Triggers Setup
  useEffect(() => {
    // If already blocked or triggered, don't set up listeners
    if (checkIsBlocked() || triggerFiredRef.current) return;
    if (location.pathname === '/contact') return;

    // Trigger 1: 8 seconds after page load
    const timer = setTimeout(() => {
      firePopup();
    }, 8000);

    // Trigger 2: 50% scroll depth
    const handleScroll = () => {
      if (triggerFiredRef.current) return;
      const scrollTotal = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollTotal <= 0) return;
      const currentScroll = window.scrollY;
      if (currentScroll / scrollTotal >= 0.5) {
        firePopup();
      }
    };

    // Trigger 3: Exit intent (desktop only)
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const handleMouseLeave = (e: MouseEvent) => {
      if (triggerFiredRef.current || isTouch) return;
      // Exit toward the top of the viewport
      if (e.clientY <= 10) {
        firePopup();
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    if (!isTouch) {
      document.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
      if (!isTouch) {
        document.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, [checkIsBlocked, firePopup, location.pathname]);

  // Form Submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!name.trim() || !email.trim() || !service || !budget) {
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);

    try {
      copyToCrm({ name, email, phone, service, budget, _source: 'website_popup' });
      const response = await fetch('https://formspree.io/f/xlgpkden', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim() || 'Not provided',
          service,
          budget,
          _source: 'website_popup',
          _subject: 'New popup lead — Digistellar'
        })
      });

      if (response.ok) {
        // Record submitted state immediately
        writeStorageState('submitted');
        setIsSuccess(true);
        trackContactConversion();
      } else {
        const data = await response.json().catch(() => ({}));
        const err = data?.error || 'Unable to submit your request at this moment.';
        setErrorMessage(err);
      }
    } catch (err) {
      setErrorMessage('Network connection error. Please try again or reach us via WhatsApp or Phone below.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-popup-title"
    >
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-300 motion-reduce:transition-none"
        onClick={handleDismiss}
        aria-hidden="true"
      />

      {/* Modal Card */}
      <div 
        ref={modalRef}
        className="relative w-full max-w-[880px] my-auto bg-bg-secondary border border-border-soft rounded-[1.8rem] shadow-[0_25px_70px_rgba(0,0,0,0.85)] z-10 overflow-hidden flex flex-col md:flex-row max-h-[92vh] transition-all duration-300 motion-reduce:transition-none"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Close"
          className="absolute top-3.5 right-3.5 z-30 w-11 h-11 rounded-full bg-bg/80 border border-border-soft/80 flex items-center justify-center text-muted hover:text-white-soft hover:border-accent/60 transition-all focus:outline-none focus:ring-2 focus:ring-accent"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <X size={20} />
        </button>

        {/* LEFT PANEL: Branding & Value Proposition */}
        <div className="md:w-[42%] bg-gradient-to-br from-bg-tertiary via-bg-secondary to-accent/15 p-6 sm:p-8 border-b md:border-b-0 md:border-r border-border-soft flex flex-col justify-between shrink-0">
          <div>
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/15 border border-accent/30 text-accent text-[0.72rem] font-bold tracking-wider uppercase mb-4 sm:mb-5">
              <Sparkles size={13} className="text-accent" />
              FREE · NO OBLIGATION
            </div>

            {/* Headline */}
            <h2 
              id="lead-popup-title" 
              className="font-display text-xl sm:text-2xl lg:text-[1.7rem] font-extrabold text-white-soft leading-tight tracking-tight mb-3"
            >
              FREE WEBSITE &amp; MARKETING AUDIT
            </h2>

            {/* Subhead */}
            <p className="text-xs sm:text-sm text-white-soft/80 leading-relaxed mb-6">
              We&apos;ll record a short video showing exactly what&apos;s costing you customers — across your website, SEO, and ads.
            </p>

            {/* 3 Checkmark Benefits */}
            <ul className="space-y-3.5">
              <li className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center shrink-0 mt-0.5">
                  <Video size={12} className="text-accent" />
                </div>
                <span className="text-xs sm:text-[0.82rem] text-white-soft/90 font-medium leading-snug">
                  A recorded video walkthrough, not a sales call
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 size={12} className="text-accent" />
                </div>
                <span className="text-xs sm:text-[0.82rem] text-white-soft/90 font-medium leading-snug">
                  Specific fixes you can action right away
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center shrink-0 mt-0.5">
                  <Clock size={12} className="text-accent" />
                </div>
                <span className="text-xs sm:text-[0.82rem] text-white-soft/90 font-medium leading-snug">
                  Reply within one business day
                </span>
              </li>
            </ul>
          </div>

          <div className="hidden md:flex items-center gap-2 pt-6 mt-6 border-t border-border-soft/60 text-[0.72rem] text-muted">
            <ShieldCheck size={14} className="text-accent" />
            <span>Strict privacy. No unsolicited sales calls.</span>
          </div>
        </div>

        {/* RIGHT PANEL: Form or Success State */}
        <div className="md:w-[58%] p-6 sm:p-8 overflow-y-auto bg-bg-secondary flex flex-col justify-center">
          {isSuccess ? (
            /* Success State */
            <div className="text-center py-6 sm:py-8 px-2">
              <div className="w-16 h-16 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center text-accent mx-auto mb-4">
                <CheckCircle2 size={32} />
              </div>
              <h3 className="font-display text-2xl font-bold text-white-soft mb-2">
                Audit Request Received!
              </h3>
              <p className="text-sm text-muted leading-relaxed max-w-sm mx-auto mb-6">
                Thank you! We&apos;ve received your details and are preparing your video walkthrough. We will review your site and reply to <strong className="text-white-soft font-semibold">{email}</strong> within one business day.
              </p>

              <div className="p-4 rounded-xl bg-bg-tertiary border border-border-soft text-left mb-6">
                <p className="text-xs text-muted mb-2">Need a faster response or have urgent questions?</p>
                <a
                  href="https://wa.me/917684865330"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <MessageCircle size={16} /> Chat directly on WhatsApp (+91 76848 65330)
                </a>
              </div>

              <button
                type="button"
                onClick={handleDismiss}
                className="px-6 py-2.5 rounded-full bg-bg border border-border-soft hover:border-accent text-white-soft text-xs font-semibold transition-all"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                Close Window
              </button>
            </div>
          ) : (
            /* Lead Capture Form */
            <div>
              <div className="mb-4 pr-6">
                <p className="text-xs sm:text-sm font-medium text-white-soft">
                  Tell us where to send it. <span className="text-accent font-semibold">Takes 30 seconds.</span>
                </p>
              </div>

              {errorMessage && (
                <div className="mb-4 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-200 text-xs flex flex-col gap-2">
                  <div className="flex items-start gap-2">
                    <AlertCircle size={15} className="text-red-400 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-1 border-t border-red-500/20 text-[0.7rem] text-white-soft">
                    <a 
                      href="https://wa.me/917684865330" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="underline hover:text-accent inline-flex items-center gap-1"
                    >
                      <MessageCircle size={12} /> WhatsApp: +91 76848 65330
                    </a>
                    <a 
                      href="tel:+919951112341" 
                      className="underline hover:text-accent inline-flex items-center gap-1"
                    >
                      <Phone size={12} /> Call: +91 99511 12341
                    </a>
                  </div>
                </div>
              )}

              <form data-clarity-mask="true" onSubmit={handleSubmit} className="space-y-3.5">
                {/* Name Field */}
                <div>
                  <label htmlFor="lead-name" className="block text-[0.75rem] font-semibold text-muted uppercase tracking-wider mb-1">
                    Your Name <span className="text-accent">*</span>
                  </label>
                  <input
                    ref={firstInputRef}
                    id="lead-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Arjun Sharma"
                    className="w-full bg-bg-tertiary border border-border-soft rounded-xl px-3.5 py-2.5 text-white-soft text-xs sm:text-sm outline-none focus:border-accent transition-colors"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  />
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="lead-email" className="block text-[0.75rem] font-semibold text-muted uppercase tracking-wider mb-1">
                    Email Address <span className="text-accent">*</span>
                  </label>
                  <input
                    id="lead-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="arjun@company.com"
                    className="w-full bg-bg-tertiary border border-border-soft rounded-xl px-3.5 py-2.5 text-white-soft text-xs sm:text-sm outline-none focus:border-accent transition-colors"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  />
                </div>

                {/* Phone Field */}
                <div>
                  <label htmlFor="lead-phone" className="block text-[0.75rem] font-semibold text-muted uppercase tracking-wider mb-1">
                    Phone / WhatsApp <span className="text-muted/60 lowercase font-normal">(optional)</span>
                  </label>
                  <input
                    id="lead-phone"
                    name="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 99511 12341"
                    className="w-full bg-bg-tertiary border border-border-soft rounded-xl px-3.5 py-2.5 text-white-soft text-xs sm:text-sm outline-none focus:border-accent transition-colors"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  />
                </div>

                {/* Service Selection */}
                <div>
                  <label htmlFor="lead-service" className="block text-[0.75rem] font-semibold text-muted uppercase tracking-wider mb-1">
                    What do you need help with? <span className="text-accent">*</span>
                  </label>
                  <select
                    id="lead-service"
                    name="service"
                    required
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full bg-bg-tertiary border border-border-soft rounded-xl px-3.5 py-2.5 text-white-soft text-xs sm:text-sm outline-none focus:border-accent transition-colors appearance-none cursor-pointer"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <option value="" disabled>Select your primary goal…</option>
                    <option value="SEO & Organic Growth">SEO &amp; Organic Growth</option>
                    <option value="Website Design & Development">Website Design &amp; Development</option>
                    <option value="Paid Advertising (Google / Meta Ads)">Paid Advertising (Google / Meta Ads)</option>
                    <option value="Social Media Management">Social Media Management</option>
                    <option value="Brand Identity & Design">Brand Identity &amp; Design</option>
                    <option value="Content Marketing">Content Marketing</option>
                    <option value="Full-Service Partnership">Full-Service Partnership</option>
                    <option value="Not sure yet — need advice">Not sure yet — need advice</option>
                  </select>
                </div>

                {/* Budget Selection */}
                <div>
                  <label htmlFor="lead-budget" className="block text-[0.75rem] font-semibold text-muted uppercase tracking-wider mb-1">
                    Your Budget <span className="text-accent">*</span>
                  </label>
                  <select
                    id="lead-budget"
                    name="budget"
                    required
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full bg-bg-tertiary border border-border-soft rounded-xl px-3.5 py-2.5 text-white-soft text-xs sm:text-sm outline-none focus:border-accent transition-colors appearance-none cursor-pointer"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <option value="" disabled>Select estimated budget…</option>
                    <option value="Under ₹10,000">Under ₹10,000</option>
                    <option value="₹10,000 – ₹25,000">₹10,000 – ₹25,000</option>
                    <option value="₹25,000 – ₹50,000">₹25,000 – ₹50,000</option>
                    <option value="₹50,000 – ₹1,00,000">₹50,000 – ₹1,00,000</option>
                    <option value="₹1,00,000 – ₹3,00,000">₹1,00,000 – ₹3,00,000</option>
                    <option value="₹3,00,000+">₹3,00,000+</option>
                    <option value="Monthly retainer — ₹15,000–₹40,000/mo">Monthly retainer — ₹15,000–₹40,000/mo</option>
                    <option value="Monthly retainer — ₹40,000+/mo">Monthly retainer — ₹40,000+/mo</option>
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 px-6 rounded-xl bg-accent text-white font-bold text-xs sm:text-sm hover:bg-accent-hover transition-all shadow-lg shadow-accent/25 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        <span>Sending Request…</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Request</span>
                        <ArrowRight size={16} />
                      </>
                    )}
                  </button>

                  <p className="text-[0.72rem] text-muted text-center mt-2.5">
                    No spam, ever. We reply within one business day.
                  </p>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
