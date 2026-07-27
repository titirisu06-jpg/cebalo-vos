import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 flex items-center bg-[#FDFBF7] overflow-hidden">
      <div className="container mx-auto px-4 z-10 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-12">
          
          {/* Text Content - Very Clean */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex-1 text-center lg:text-left pt-10 lg:pt-0"
          >
            <span className="inline-block border border-mate-brownDark/20 text-mate-brownDark/70 text-[10px] font-bold tracking-[0.2em] uppercase px-4 py-2 rounded-full mb-8">
              Artesanía & Tradición
            </span>
            
            <h1 className="text-5xl md:text-7xl xl:text-[5.5rem] font-black text-mate-brownDark mb-6 leading-[1.05] tracking-tighter">
              Cebalo Vos. <br className="hidden lg:block" /> 
              El mate que <br className="hidden lg:block" />
              <span className="text-mate-green italic font-serif font-light tracking-normal">te acompaña.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-mate-brownDark/60 mb-10 max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
              Descubrí tu compañero ideal. Calidad premium para acompañarte en cada cebada, estés donde estés.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 mt-4">
              <a 
                href="#catalog"
                className="bg-mate-brownDark text-white hover:bg-mate-green px-8 py-3.5 rounded-full font-medium transition-all duration-300 w-full sm:w-auto text-center shadow-sm"
              >
                Ver Catálogo
              </a>
              <a 
                href="#about-mates"
                className="text-mate-brownDark/80 hover:text-mate-green font-medium transition-colors duration-300 flex items-center gap-1 group"
              >
                Conocer más <ChevronDown size={16} className="group-hover:translate-y-1 transition-transform" />
              </a>
            </div>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="mt-16 text-sm font-serif italic text-mate-brownDark/40"
            >
              {COMPANY_INFO.slogan}
            </motion.p>
          </motion.div>

          {/* Image Content - Clean & Classic */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
            className="flex-1 w-full flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[500px] xl:max-w-[600px] aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl bg-mate-creamDark/10">
              <img 
                src="/hero-clean.jpg" 
                alt="Mate atardecer" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000 ease-out"
              />
              {/* Very subtle inner shadow so borders look clean */}
              <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-[2rem] pointer-events-none"></div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

