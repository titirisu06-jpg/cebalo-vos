import React from 'react';
import { motion } from 'framer-motion';
import { COMPANY_INFO } from '../constants';

const InstagramIcon = ({ size = 24, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

// Custom TikTok Icon using SVG since lucide-react doesn't have it natively sometimes or we want exact brand
const TikTokIcon = ({ size = 24, className = "" }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

export const Community: React.FC = () => {
  return (
    <section id="community" className="py-24 bg-mate-brownDark text-mate-cream overflow-hidden relative">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-mate-green/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-mate-brown/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
      
      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            Sumate a nuestra comunidad
          </h2>
          <p className="text-lg md:text-xl text-mate-creamDark/80 max-w-2xl mx-auto mb-12">
            Seguinos en nuestras redes sociales para enterarte de nuevos ingresos, tips materos, sorteos exclusivos y ser parte de nuestra comunidad. 🧉
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a 
              href={COMPANY_INFO.instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-3 bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] p-[2px] rounded-2xl hover:scale-105 transition-transform duration-300"
            >
              <div className="bg-mate-brownDark w-full h-full rounded-[14px] flex items-center justify-center gap-3 px-8 py-4 group-hover:bg-opacity-80 transition-all duration-300">
                <InstagramIcon size={28} />
                <span className="font-bold text-lg">{COMPANY_INFO.instagram}</span>
              </div>
            </a>
            
            <a 
              href={COMPANY_INFO.tiktokLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-3 bg-gradient-to-r from-[#00f2fe] via-black to-[#fe0979] p-[2px] rounded-2xl hover:scale-105 transition-transform duration-300"
            >
              <div className="bg-mate-brownDark w-full h-full rounded-[14px] flex items-center justify-center gap-3 px-8 py-4 group-hover:bg-opacity-80 transition-all duration-300">
                <TikTokIcon size={28} />
                <span className="font-bold text-lg">{COMPANY_INFO.tiktok}</span>
              </div>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
