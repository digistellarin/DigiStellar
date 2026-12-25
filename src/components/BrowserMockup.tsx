import React, { useState } from 'react';
import { ExternalLink, Lock, Search, AlertCircle, FileText } from 'lucide-react';

interface BrowserMockupProps {
  url: string;
  type?: 'cravio' | 'reymedic' | 'websynix' | 'satyanarayan' | 'rapidcare';
  imageUrl?: string;
  screenTitle?: string;
  aspectRatio?: string;
}

export default function BrowserMockup({
  url,
  type,
  imageUrl,
  screenTitle,
  aspectRatio = 'aspect-[16/10]'
}: BrowserMockupProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="w-full rounded-2xl border border-border-soft bg-bg-secondary overflow-hidden shadow-2xl group transition-all duration-300">
      {/* Browser Chrome Header */}
      <div className="bg-[#18181e] px-4 py-3 border-b border-border-soft flex items-center justify-between gap-4">
        {/* Window controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          <div className="w-3 h-3 rounded-full bg-[#ff5f56]/80" />
          <div className="w-3 h-3 rounded-full bg-[#ffbd2e]/80" />
          <div className="w-3 h-3 rounded-full bg-[#27c93f]/80" />
        </div>

        {/* Address Bar */}
        <div className="flex-1 max-w-md mx-auto bg-[#0e0e12] border border-white/[0.06] rounded-md px-3 py-1 flex items-center justify-between text-[11px] text-muted truncate">
          <div className="flex items-center gap-1.5 truncate">
            <Lock size={11} className="text-accent shrink-0" />
            <span className="truncate text-white-soft/80">{url || 'Android app'}</span>
          </div>
          {url && (
            <a 
              href={url} 
              target="_blank" 
              rel="noopener noreferrer" 
              title="Open live website in new tab"
              className="text-muted hover:text-accent ml-2 shrink-0 transition-colors"
            >
              <ExternalLink size={12} />
            </a>
          )}
        </div>

        {/* Status indicator */}
        {url && (
          <div className="hidden sm:flex items-center gap-1.5 text-[10px] text-muted shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Live Site</span>
          </div>
        )}
      </div>

      {/* Screen Mockup Body */}
      <div className={`relative w-full ${aspectRatio} bg-[#0c0c0e] text-white-soft select-none overflow-hidden text-left`}>
        {/* 1. Real Image Screenshot if supplied and not failed */}
        {imageUrl && !imageFailed ? (
          <div className="w-full h-full relative overflow-hidden bg-bg-tertiary">
            <img
              src={imageUrl}
              alt={screenTitle || 'Live Project Screenshot'}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        ) : (
          /* 2. Fallback UI Mockups */
          <>
            {/* QUICK BITE ADMIN MOCKUP */}
            {type === 'cravio' && (
              <div className="w-full h-full flex flex-col bg-[#0f1117] text-xs font-sans">
                <div className="bg-[#161922] border-b border-white/[0.08] px-4 py-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="font-display font-black text-sm tracking-wider text-accent">QUICK BITE</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-accent/15 text-accent font-semibold">ADMIN CONSOLE</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 bg-[#0f1117] border border-white/[0.08] rounded text-[10px] text-muted">
                      <Search size={10} />
                      <span>Search orders, merchants (⌘K)</span>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-white/[0.06] text-[10px] text-white-soft">City: Pune</span>
                  </div>
                </div>

                <div className="flex-1 p-4 grid grid-cols-12 gap-3 overflow-hidden">
                  <div className="hidden md:flex md:col-span-3 flex-col gap-1 text-[11px] text-muted border-r border-white/[0.06] pr-2">
                    <div className="p-1.5 rounded bg-accent/15 text-accent font-semibold flex items-center gap-2">
                      <span>●</span> <span>Live Dashboard</span>
                    </div>
                    <div className="p-1.5 rounded hover:bg-white/[0.04] text-white-soft/70">Orders & Dispatch</div>
                    <div className="p-1.5 rounded hover:bg-white/[0.04] text-white-soft/70">Restaurant Catalog</div>
                    <div className="p-1.5 rounded hover:bg-white/[0.04] text-white-soft/70">Delivery Partners</div>
                    <div className="p-1.5 rounded hover:bg-white/[0.04] text-white-soft/70">Financial Settlements</div>
                    <div className="p-1.5 rounded hover:bg-white/[0.04] text-white-soft/70">City Performance</div>
                  </div>

                  <div className="col-span-12 md:col-span-9 flex flex-col gap-2.5 overflow-hidden">
                    <div className="bg-amber-500/10 border border-amber-500/20 rounded px-3 py-1.5 flex items-center gap-2 text-amber-300 text-[10px]">
                      <AlertCircle size={12} className="shrink-0" />
                      <span>Needs Attention: 3 orders awaiting merchant confirmation in Pune zone</span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      <div className="bg-[#161922] p-2.5 rounded border border-white/[0.06]">
                        <div className="text-[10px] text-muted">Orders Today</div>
                        <div className="text-sm sm:text-base font-bold text-white-soft">1,248</div>
                      </div>
                      <div className="bg-[#161922] p-2.5 rounded border border-white/[0.06]">
                        <div className="text-[10px] text-muted">Revenue Net</div>
                        <div className="text-sm sm:text-base font-bold text-accent">₹1,84,320</div>
                      </div>
                      <div className="bg-[#161922] p-2.5 rounded border border-white/[0.06]">
                        <div className="text-[10px] text-muted">Avg Delivery</div>
                        <div className="text-sm sm:text-base font-bold text-emerald-400">23.4 min</div>
                      </div>
                      <div className="bg-[#161922] p-2.5 rounded border border-white/[0.06]">
                        <div className="text-[10px] text-muted">Drivers Online</div>
                        <div className="text-sm sm:text-base font-bold text-sky-400">84 Active</div>
                      </div>
                    </div>

                    <div className="bg-[#161922] p-3 rounded border border-white/[0.06] flex-1 overflow-hidden">
                      <div className="text-[11px] font-semibold text-white-soft mb-2 flex items-center justify-between">
                        <span>Multi-City Performance Snapshot</span>
                        <span className="text-[9px] text-muted">Live sync</span>
                      </div>
                      <div className="space-y-1 text-[10px]">
                        <div className="flex justify-between py-1 border-b border-white/[0.04] text-muted">
                          <span>City Zone</span>
                          <span>Orders</span>
                          <span>Avg Delivery</span>
                          <span>Net Revenue</span>
                        </div>
                        <div className="flex justify-between py-1 text-white-soft/90">
                          <span className="font-medium">Pune</span>
                          <span>524</span>
                          <span>21 min</span>
                          <span className="text-accent">₹78,400</span>
                        </div>
                        <div className="flex justify-between py-1 text-white-soft/90">
                          <span className="font-medium">Mumbai</span>
                          <span>462</span>
                          <span>26 min</span>
                          <span className="text-accent">₹69,300</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* REYMEDIC MOCKUP */}
            {type === 'reymedic' && (
              <div className="w-full h-full flex flex-col bg-[#0b1017] text-xs font-sans">
                <div className="bg-[#101722] border-b border-white/[0.08] px-5 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-display font-black text-base text-accent tracking-wide">REYMEDIC</span>
                    <span className="text-[10px] text-muted border-l border-white/20 pl-2">HEALTHCARE</span>
                  </div>
                  <div className="hidden sm:flex items-center gap-4 text-[11px] text-muted">
                    <span className="text-white-soft">Home</span>
                    <span>About</span>
                    <span>Products Catalogue</span>
                    <span>Compliance</span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-accent text-[10px] font-semibold text-white-soft">
                    Request Quote
                  </span>
                </div>

                <div className="flex-1 p-6 flex flex-col justify-center max-w-xl">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-accent/15 text-accent text-[10px] font-semibold uppercase tracking-wider mb-2 w-fit">
                    WHO-GMP Certified Formulations
                  </div>
                  <h4 className="font-display text-xl sm:text-2xl font-bold leading-tight text-white-soft mb-2">
                    Essential Healthcare Formulations & Hospital Supplies
                  </h4>
                  <p className="text-muted text-[11px] sm:text-xs leading-relaxed mb-4">
                    Structured pharmaceutical catalog indexing, medical taxonomy architecture, and institutional distribution supply chain.
                  </p>
                </div>
              </div>
            )}

            {/* WEBSYNIX MOCKUP */}
            {type === 'websynix' && (
              <div className="w-full h-full flex flex-col bg-[#09090c] text-xs font-sans">
                <div className="bg-[#111116] border-b border-white/[0.08] px-5 py-3 flex items-center justify-between">
                  <div className="font-display font-black text-sm tracking-wider text-white-soft">
                    WEBSCYNIX<span className="text-accent">.</span>
                  </div>
                  <div className="hidden sm:flex items-center gap-4 text-[11px] text-muted">
                    <span className="text-white-soft">Services</span>
                    <span>Case Studies</span>
                    <span>About</span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white/[0.08] border border-white/20 text-[10px] font-semibold text-white-soft">
                    Consultation
                  </span>
                </div>

                <div className="flex-1 p-6 flex flex-col justify-center items-center text-center">
                  <div className="px-3 py-0.5 rounded-full bg-accent/10 border border-accent/30 text-accent text-[10px] font-semibold uppercase tracking-wider mb-2">
                    Modern Digital Agency Web Platform
                  </div>
                  <h4 className="font-display text-xl sm:text-2xl font-black text-white-soft max-w-md leading-tight mb-2">
                    Engineering Digital Growth & High-Speed Web Funnels
                  </h4>
                  <p className="text-muted text-[11px] max-w-sm mb-4">
                    Server-rendered architecture delivering rich meta tags, rapid initial paint, and conversion architecture.
                  </p>
                </div>
              </div>
            )}

            {/* SATYANARAYAN MOCKUP */}
            {type === 'satyanarayan' && (
              <div className="w-full h-full flex flex-col bg-[#0d0f14] text-xs font-sans">
                <div className="bg-accent text-white-soft px-4 py-1 text-[10px] font-semibold flex items-center justify-between">
                  <span>Notice: Academic Session Admissions Open | Koraput · Jeypore · Rayagada · Malkangiri</span>
                  <span className="underline cursor-pointer">Apply Online →</span>
                </div>

                <div className="bg-[#151922] border-b border-white/[0.08] px-4 py-2.5 flex items-center justify-between">
                  <div>
                    <div className="font-display font-bold text-xs text-white-soft">SATYANARAYAN GROUP</div>
                    <div className="text-[9px] text-muted">OF INSTITUTIONS · ODISHA</div>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-accent/20 border border-accent/40 text-[10px] text-accent font-bold">
                    Staff Admin CMS
                  </span>
                </div>

                <div className="flex-1 p-4">
                  <div className="bg-[#151922] rounded-lg border border-white/[0.08] p-3">
                    <div className="flex items-center justify-between pb-2 border-b border-white/[0.06] mb-2">
                      <span className="text-[11px] font-bold text-white-soft">Recent Official Circulars & Notices</span>
                    </div>
                    <div className="space-y-1.5 text-[10px]">
                      <div className="p-1.5 rounded bg-[#0d0f14] flex items-center justify-between">
                        <div className="flex items-center gap-2 truncate">
                          <FileText size={12} className="text-accent shrink-0" />
                          <span className="truncate text-white-soft">Annual Higher Secondary Examination Schedule 2025</span>
                        </div>
                        <span className="text-[9px] text-muted shrink-0 ml-2">PDF · 240 KB</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* RAPID CARE PHARMA MOCKUP */}
            {type === 'rapidcare' && (
              <div className="w-full h-full flex flex-col bg-[#0b0c10] text-xs font-sans">
                <div className="bg-[#12141a] border-b border-white/[0.08] px-5 py-3 flex items-center justify-between">
                  <div className="font-display font-extrabold text-sm tracking-wide text-white-soft">
                    RAPID CARE <span className="text-accent">PHARMA</span>
                  </div>
                  <span className="px-3 py-1 rounded bg-accent text-[10px] font-semibold text-white-soft">
                    Trade Inquiry
                  </span>
                </div>

                <div className="flex-1 p-6 flex flex-col justify-center max-w-lg">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-accent/15 text-accent text-[10px] font-semibold uppercase tracking-wider mb-2 w-fit">
                    Precision Healthcare Formulations
                  </div>
                  <h4 className="font-display text-xl font-bold text-white-soft leading-tight mb-2">
                    Accessible Generic Medications & B2B Medical Distribution
                  </h4>
                  <p className="text-muted text-[11px] leading-relaxed mb-4">
                    Corporate portal engineered for product discovery, therapeutic catalog exploration, and direct commercial partner inquiries.
                  </p>
                </div>
              </div>
            )}
          </>
        )}

        {/* Hover overlay hint */}
        <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none flex items-center justify-center">
          <div className="px-4 py-2 rounded-full bg-bg/90 border border-accent/40 text-xs font-semibold text-white-soft shadow-xl backdrop-blur-md flex items-center gap-2">
            <span>{screenTitle || 'Inspect Live Platform'}</span>
            <ExternalLink size={13} className="text-accent" />
          </div>
        </div>
      </div>
    </div>
  );
}
