import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function StickyWhatsApp() {
  return (
    <aside aria-label="Quick Communication">
      <a
        id="sticky-whatsapp-button"
        href="https://wa.me/917684865330?text=Hi%20Digistellar%2C%20I%20would%20like%20to%20inquire%20about%20your%20digital%20marketing%20services."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Direct WhatsApp Consultation with Digistellar"
        className="fixed bottom-6 right-6 z-[90] flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20bd5a] text-white px-4 py-3.5 rounded-full shadow-[0_8px_24px_rgba(37,211,102,0.35)] hover:shadow-[0_12px_32px_rgba(37,211,102,0.5)] hover:-translate-y-1 active:translate-y-0 transition-all duration-200 group focus-visible:outline-2 focus-visible:outline-white"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-white" />
        </span>
        <MessageCircle size={22} className="shrink-0" />
        <span className="text-xs sm:text-sm font-semibold tracking-wide hidden sm:inline-block">
          Chat on WhatsApp
        </span>
      </a>
    </aside>
  );
}
