import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function StickyWhatsApp() {
  return (
    <aside aria-label="Quick Communication">
      <a
        id="sticky-whatsapp-button"
        href="https://wa.me/917684865330?text=Hi%20Digistellar%2C%20I%27d%20like%20to%20discuss%20growing%20my%20business."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Digistellar on WhatsApp"
        className="fixed bottom-6 right-6 z-[95] inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-semibold text-xs sm:text-sm shadow-[0_4px_20px_rgba(37,211,102,0.38)] hover:shadow-[0_6px_28px_rgba(37,211,102,0.55)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 group"
      >
        <MessageCircle size={18} className="fill-white/20 stroke-white" />
        <span className="tracking-wide">WhatsApp Us</span>
      </a>
    </aside>
  );
}

