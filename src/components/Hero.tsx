import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 flex items-center bg-[#1A1614] overflow-hidden">
      {/* Dynamic Ambient Glow (Sunset Vibe) */}
      <div className="absolute top-1/4 -right-1/4 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] bg-orange-500/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none animate-pulse"></div>
      <div className="absolute -bottom-1/4 -left-1/4 w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] bg-mate-green/20 rounded-full blur-[100px] mix-blend-screen pointer-events-none"></div>

      <div className="container mx-auto px-4 z-10 relative">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex-1 text-center lg:text-left pt-10 lg:pt-0"
          >
            <motion.span 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="inline-block py-2 px-5 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/20 text-xs font-bold tracking-widest uppercase mb-8 backdrop-blur-md shadow-[0_0_15px_rgba(249,115,22,0.1)]"
            >
              Artesanía & Tradición
            </motion.span>
            
            {/* Using the slogan as the main impactful H1 */}
            <h1 className="text-5xl md:text-6xl xl:text-[5.5rem] font-serif font-bold text-white mb-6 leading-[1.05] tracking-tight">
              Por un año lleno <br className="hidden lg:block" /> 
              de <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-300 to-amber-500">mates y atardeceres.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/60 mb-12 max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed">
              Descubrí tu compañero ideal. Calidad premium para acompañarte en cada cebada, estés donde estés.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6">
              <a 
                href="#catalog"
                className="relative overflow-hidden group bg-gradient-to-r from-orange-500 to-amber-600 text-white px-10 py-4 rounded-full font-bold transition-all duration-300 w-full sm:w-auto text-center text-lg shadow-[0_0_30px_rgba(249,115,22,0.3)] hover:shadow-[0_0_40px_rgba(249,115,22,0.5)] hover:-translate-y-1 transform"
              >
                <span className="relative z-10">Ver Catálogo</span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></div>
              </a>
              <a 
                href="#about-mates"
                className="text-white/80 font-bold hover:text-white px-6 py-4 transition-colors duration-300 flex items-center gap-2 group"
              >
                Conocer más <ChevronDown size={20} className="group-hover:translate-y-1 transition-transform text-orange-400" />
              </a>
            </div>
          </motion.div>

          {/* Image Content - WOW Factor */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
            className="flex-1 w-full flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[420px] xl:max-w-[500px]">
              {/* Glassmorphism backing frame */}
              <div className="absolute -inset-4 bg-white/5 backdrop-blur-xl rounded-[2.5rem] transform rotate-3 border border-white/10 shadow-2xl z-0"></div>
              
              {/* Main Image */}
              <div className="relative z-10 aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl ring-1 ring-white/20">
                <img 
                  src="/hero-mate.jpg?v=2" 
                  alt="Mate y atardecer" 
                  className="w-full h-full object-cover transform scale-105 hover:scale-100 transition-transform duration-1000 ease-out"
                />
                {/* Inner shadow/gradient for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              </div>
              
              {/* Floating aesthetic pill - Glassmorphism */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="absolute -bottom-6 -left-6 lg:-left-12 bg-black/40 backdrop-blur-md p-4 rounded-2xl shadow-2xl z-20 border border-white/10 flex items-center gap-4 group hover:bg-black/60 transition-colors"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-amber-600 rounded-full flex items-center justify-center text-white shadow-inner">
                  ✨
                </div>
                <div className="pr-2">
                  <p className="text-[10px] text-white/50 font-bold uppercase tracking-widest mb-0.5 group-hover:text-white/70 transition-colors">Diseño Premium</p>
                  <p className="text-white font-serif font-bold text-lg leading-none">Tu compañero ideal</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

