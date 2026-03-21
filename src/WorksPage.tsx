import React, { useEffect } from 'react';
import { motion } from 'motion/react';

const portfolioImages = [
  'https://res.cloudinary.com/dxsj2kcwu/image/upload/v1766777655/tsk_2223_copy_oa5ce0.png',
  'https://res.cloudinary.com/dxsj2kcwu/image/upload/v1766781994/logies-01_dfnyx4.png',
  'https://res.cloudinary.com/dxsj2kcwu/image/upload/v1766746819/Untitled_design_57_ltpfob.png',
  'https://res.cloudinary.com/dxsj2kcwu/image/upload/v1766746968/Untitled_design_58_b6aupw.png',
  'https://res.cloudinary.com/dxsj2kcwu/image/upload/v1766747126/Untitled_design_59_hzsxxl.png',
  'https://res.cloudinary.com/dxsj2kcwu/image/upload/v1766747267/Untitled_design_60_z2nrjy.png',
  'https://res.cloudinary.com/dxsj2kcwu/image/upload/v1766749040/ddcv-01_lfjoyu.png',
  'https://res.cloudinary.com/dxsj2kcwu/image/upload/v1766750240/creatives_3_ay5b1s.png',
  'https://res.cloudinary.com/dxsj2kcwu/image/upload/v1766750006/DESIGNED_FOR_xqrdxk.png',
  'https://res.cloudinary.com/dxsj2kcwu/image/upload/v1766777656/gyz_copy_icyhim.png',
  'https://res.cloudinary.com/dxsj2kcwu/image/upload/v1766785062/Untitled_design_64_lqzqy4.png',
  'https://res.cloudinary.com/dxsj2kcwu/image/upload/v1766788864/Untitled_design_65_vuezsk.png'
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
      <div className="max-w-7xl mx-auto">
        <div className="columns-1 md:columns-2 gap-8 md:gap-12 mb-20">
          {portfolioImages.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="break-inside-avoid mb-8 md:mb-12 rounded-3xl overflow-hidden border border-border-soft shadow-xl bg-bg-secondary hover:border-accent/30 transition-all duration-500"
            >
              <img 
                src={src} 
                alt={`Portfolio ${index + 1}`}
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
