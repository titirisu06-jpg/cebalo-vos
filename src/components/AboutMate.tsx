import React from 'react';
import { motion } from 'framer-motion';
import { MATE_TYPES } from '../constants';

export const AboutMate: React.FC = () => {
  return (
    <section id="about-mates" className="py-24 bg-mate-cream">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl font-serif font-bold text-mate-brownDark mb-4"
          >
            Elegir un mate habla de vos ✨
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="text-mate-brown max-w-2xl mx-auto"
          >
            Te mostramos las diferencias entre estos dos modelos para que encuentres el perfecto para vos 🧉
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto">
          {MATE_TYPES.map((type, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="flex flex-col bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow border border-mate-brown/5"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-mate-creamDark/20">
                <img 
                  src={type.image} 
                  alt={type.title}
                  className={`w-full h-full object-cover hover:scale-105 transition-transform duration-700 ${index === 1 ? 'object-[center_85%]' : 'object-center'}`}
                />
              </div>
              
              <div className="p-8 md:p-10 flex flex-col flex-grow">
                <h3 className="text-3xl font-serif font-bold text-mate-brownDark mb-4 italic">
                  {type.title}
                </h3>
                <p className="text-mate-brownDark/80 mb-4 leading-relaxed font-medium">
                  {type.description}
                </p>
                <p className="text-sm text-mate-brownDark/70 leading-relaxed mb-6">
                  {type.details}
                </p>
                <div className="mt-auto pt-6 border-t border-mate-brown/10">
                  <span className="font-serif italic text-lg text-mate-brown/40">¡Cebalo Vos!</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
