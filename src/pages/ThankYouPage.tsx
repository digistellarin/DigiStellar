import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { CheckCircle2, MessageCircle, Phone, ArrowLeft, Briefcase } from 'lucide-react';
import { trackContactConversion } from '../utils/analytics.ts';

interface ThankYouPageProps {
  handleMouseEnter?: () => void;
  handleMouseLeave?: () => void;
}

export default function ThankYouPage({ handleMouseEnter, handleMouseLeave }: ThankYouPageProps) {
  useEffect(() => {
    // Fire Google Ads conversion tracking event on mount
    trackContactConversion();
  }, []);

  return (
    <div className="min-h-screen bg-bg text-white-soft flex flex-col justify-between pt-32 pb-16 px-6">
      <Helmet>
        <title>Thank You | Inquiry Received | Digistellar</title>
        <meta name="description" content="Thank you for contacting Digistellar. We will get back to you shortly." />
        <meta name="robots" content="noindex, nofollow" />
        {/* Event snippet for Contact conversion page */}
        <script type="text/javascript">
          {`if (typeof gtag === 'function') {
            gtag('event', 'conversion', {'send_to': 'AW-17534861381/TugaCOOL6e8cEMWAo6lB'});
          }`}
        </script>
      </Helmet>

      <div className="max-w-2xl mx-auto w-full text-center my-auto py-12">
        {/* Animated Success Badge */}
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-accent/10 border border-accent/20 text-accent mb-8 shadow-[0_0_40px_rgba(249,69,45,0.2)]">
          <CheckCircle2 size={42} className="animate-pulse" />
        </div>

        <h1 className="font-display text-[length:min(1.875rem,8.2vw)] sm:text-5xl font-extrabold tracking-tight mb-4 text-white">
          Message Received!
        </h1>
        <p className="text-muted text-base sm:text-lg leading-relaxed mb-8 max-w-lg mx-auto">
          Thank you for reaching out to <span className="text-white-soft font-semibold">Digistellar</span>. Our growth team is reviewing your project details and will be in touch within <span className="text-accent font-semibold">24 hours</span>.
        </p>

        {/* Quick Contact Options */}
        <div className="bg-bg-secondary border border-border-soft rounded-2xl p-6 mb-10 max-w-lg mx-auto text-left shadow-xl">
          <p className="text-xs font-bold uppercase tracking-wider text-muted mb-4">
            Need an immediate response?
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="https://wa.me/917684865330?text=Hi%20Digistellar%2C%20I%20just%20submitted%20a%20project%20inquiry%20and%20would%20like%20to%20connect."
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/30 text-[#25D366] font-semibold text-sm transition-all"
            >
              <MessageCircle size={18} />
              Chat on WhatsApp
            </a>
            <a
              href="tel:+919951112341"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white-soft font-semibold text-sm transition-all"
            >
              <Phone size={18} />
              +91 99511 12341
            </a>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-accent hover:bg-[#e33420] text-white font-bold text-sm shadow-[0_0_25px_rgba(249,69,45,0.3)] transition-all"
          >
            <ArrowLeft size={16} />
            Return to Homepage
          </Link>
          <Link
            to="/portfolio"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-bg-secondary hover:bg-bg-tertiary border border-border-soft text-white-soft font-semibold text-sm transition-all"
          >
            <Briefcase size={16} />
            View Our Portfolio
          </Link>
        </div>
      </div>

      <footer className="text-center text-xs text-muted">
        © 2026 DigiStellar Agency. All rights reserved.
      </footer>
    </div>
  );
}
