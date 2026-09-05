import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import SEO from './components/SEO.tsx';

const portfolioItems = [
  { src: 'https://res.cloudinary.com/dxsj2kcwu/image/upload/v1766777655/tsk_2223_copy_oa5ce0.png', alt: 'Digistellar Brand Identity and Visual Design Showcase' },
  { src: 'https://res.cloudinary.com/dxsj2kcwu/image/upload/v1766781994/logies-01_dfnyx4.png', alt: 'Corporate Brand Logo Identity and Design Concept' },
  { src: 'https://res.cloudinary.com/dxsj2kcwu/image/upload/v1766746819/Untitled_design_57_ltpfob.png', alt: 'Social Media Campaign Creative Design by Digistellar' },
  { src: 'https://res.cloudinary.com/dxsj2kcwu/image/upload/v1766746968/Untitled_design_58_b6aupw.png', alt: 'Digital Marketing Creative Campaign Graphics' },
  { src: 'https://res.cloudinary.com/dxsj2kcwu/image/upload/v1766747126/Untitled_design_59_hzsxxl.png', alt: 'Performance Marketing Campaign Ad Creative Design' },
  { src: 'https://res.cloudinary.com/dxsj2kcwu/image/upload/v1766747267/Untitled_design_60_z2nrjy.png', alt: 'Brand Growth & Digital Social Media Creative' },
  { src: 'https://res.cloudinary.com/dxsj2kcwu/image/upload/v1766749040/ddcv-01_lfjoyu.png', alt: 'Featured Creative Campaign Poster for Growing Brands' },
  { src: 'https://res.cloudinary.com/dxsj2kcwu/image/upload/v1766750240/creatives_3_ay5b1s.png', alt: 'Product Marketing Creative Strategy and Visual Design' },
  { src: 'https://res.cloudinary.com/dxsj2kcwu/image/upload/v1766750006/DESIGNED_FOR_xqrdxk.png', alt: 'Brand Communication & Identity Design Showcase' },
  { src: 'https://res.cloudinary.com/dxsj2kcwu/image/upload/v1766777656/gyz_copy_icyhim.png', alt: 'Creative Visual Production and Campaign Concept' },
  { src: 'https://res.cloudinary.com/dxsj2kcwu/image/upload/v1766785062/Untitled_design_64_lqzqy4.png', alt: 'E-commerce and Brand Creative Graphic Design' },
  { src: 'https://res.cloudinary.com/dxsj2kcwu/image/upload/v1766788864/Untitled_design_65_vuezsk.png', alt: 'Digital Identity & Brand Typography Campaign' }
];

export default function WorksPage({ 
  handleMouseEnter, 
  handleMouseLeave 
}: { 
  handleMouseEnter: () => void, 
  handleMouseLeave: () => void,
  openContactModal?: (serviceTitle?: string) => void
}) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-bg text-white-soft pt-32 pb-20 px-[5vw]">
      <SEO 
        title="Creative Works & Portfolio | Digistellar Digital Marketing"
        description="Explore our portfolio of high-converting websites, creative branding campaigns, and digital marketing results crafted for ambitious businesses by Digistellar."
        canonical="https://digistellar.in/portfolio"
        schema={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "name": "Digistellar Portfolio & Works",
          "url": "https://digistellar.in/portfolio",
          "description": "Portfolio of design, SEO, branding, and digital marketing works by Digistellar in Hyderabad."
        }}
      />
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-4">Our Creative Archive</p>
          <h1 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-extrabold tracking-tight leading-[1.1] mb-6">
            Work That Delivers <span className="text-accent">Real Impact.</span>
          </h1>
          <p className="text-muted text-lg leading-[1.7]">
            A showcase of brand identities, creative campaigns, and digital experiences crafted to turn attention into sustainable business growth.
          </p>
        </div>

        <div className="columns-1 md:columns-2 gap-8 md:gap-12 mb-20">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="break-inside-avoid mb-8 md:mb-12 rounded-3xl overflow-hidden border border-border-soft shadow-xl bg-bg-secondary hover:border-accent/30 transition-all duration-500"
            >
              <img 
                src={item.src} 
                alt={item.alt}
                loading={index > 1 ? "lazy" : "eager"}
                referrerPolicy="no-referrer"
                className="w-full h-auto block hover:scale-105 transition-transform duration-700"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              />
            </motion.div>
          ))}
        </div>
      </div>
      
      <footer className="py-10 border-t border-border-soft text-center text-muted text-sm">
        © 2026 DigiStellar Agency. All rights reserved.
      </footer>
    </div>
  );
}
