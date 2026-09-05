import React from 'react';

const MARQUEE_ITEMS = [
  'TECHNICAL SEO',
  'HIGH-SPEED WEBSITES',
  'GOOGLE & META ADS',
  'FULL-FUNNEL CRO',
  'BRAND ARCHITECTURE',
  'INBOUND LEAD ENGINES'
];

export default function MarqueeStrip() {
  return (
    <div
      id="homepage-marquee"
      tabIndex={0}
      className="marquee-strip w-full bg-[#0E0E11] border-y border-[rgba(255,255,255,0.07)] py-[14px] md:py-[18px] min-h-[46px] md:min-h-[56px] overflow-hidden cursor-default focus:outline-none focus-visible:ring-1 focus-visible:ring-accent/40"
      aria-label="Digistellar core specialisations"
    >
      <div className="marquee-track flex w-max will-change-transform">
        {/* Primary item list — accessible to screen readers */}
        <div className="flex items-center shrink-0">
          {MARQUEE_ITEMS.map((item, idx) => (
            <div
              key={`primary-${idx}`}
              className="inline-flex items-center gap-5 md:gap-7 pr-5 md:pr-7"
            >
              <span className="font-semibold uppercase text-[12px] md:text-[14px] tracking-[0.18em] text-[#B8B5BE] whitespace-nowrap select-none leading-none">
                {item}
              </span>
              <span
                className="text-[#FF3D2B] text-[15px] select-none shrink-0 leading-none"
                aria-hidden="true"
              >
                ✦
              </span>
            </div>
          ))}
        </div>

        {/* Identical clone — aria-hidden so screen readers do not read twice */}
        <div
          className="marquee-track-clone flex items-center shrink-0"
          aria-hidden="true"
        >
          {MARQUEE_ITEMS.map((item, idx) => (
            <div
              key={`clone-${idx}`}
              className="inline-flex items-center gap-5 md:gap-7 pr-5 md:pr-7"
            >
              <span className="font-semibold uppercase text-[12px] md:text-[14px] tracking-[0.18em] text-[#B8B5BE] whitespace-nowrap select-none leading-none">
                {item}
              </span>
              <span
                className="text-[#FF3D2B] text-[15px] select-none shrink-0 leading-none"
              >
                ✦
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
