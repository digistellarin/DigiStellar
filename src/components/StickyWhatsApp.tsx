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
        className="fixed bottom-6 right-6 z-[95] inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-[#141414] font-bold text-sm hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 group"
      >
        <MessageCircle size={18} />
        <span>WhatsApp Us</span>
      </a>
    </aside>
  );
}

