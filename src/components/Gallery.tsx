import React from 'react';
import { motion } from 'framer-motion';

const images = [
  { id: 1, src: '/foto%20chiquita%20mate%20numero%20(1).jpg', alt: 'Mate Cebalo Vos 1' },
  { id: 2, src: '/mate%20chiquito%20en%20el%20medio%20(2).jpeg', alt: 'Mate Cebalo Vos 2' },
  { id: 3, src: '/Mate%20chiquito%20(3).jpg', alt: 'Mate Cebalo Vos 3' },
];

export const Gallery: React.FC = () => {
  return (
    <section className="py-20 bg-mate-creamDark/10 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-10">
          {images.map((img, index) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.2, duration: 0.6, ease: "easeOut" }}
              className={`w-64 h-80 md:w-72 md:h-96 relative group ${
                index === 1 ? 'md:-translate-y-8' : '' // The middle image is slightly higher
              }`}
            >
              <div className="absolute inset-0 bg-mate-brownDark/20 rounded-2xl rotate-3 group-hover:rotate-6 transition-transform duration-500"></div>
              <div className="absolute inset-0 bg-mate-cream rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 z-10 group-hover:-translate-y-2 group-hover:-translate-x-2">
                <img 
                  src={img.src} 
                  alt={img.alt} 
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
