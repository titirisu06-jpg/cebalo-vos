import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Product } from '../types';
import { PRODUCTS } from '../constants';
import { ShoppingBag, Plus, Camera, Sparkles } from 'lucide-react';

interface CatalogProps {
  onAddToCart: (product: Product) => void;
}

export const Catalog: React.FC<CatalogProps> = ({ onAddToCart }) => {
  const [filter, setFilter] = useState<'all' | 'mates' | 'termos' | 'bombillas' | 'accesorios'>('all');

  const categories = [
    { id: 'all', label: 'Todos' },
    { id: 'mates', label: 'Mates' },
    { id: 'termos', label: 'Termos' },
    { id: 'bombillas', label: 'Bombillas' },
    { id: 'accesorios', label: 'Accesorios' },
  ];

  const displayProducts = useMemo(() => {
    let filtered = PRODUCTS;
    if (filter !== 'all') {
      filtered = PRODUCTS.filter(p => p.category === filter);
    }
    if (filter === 'all') {
      return filtered.slice(0, 9);
    }
    return filtered;
  }, [filter]);

  return (
    <section id="catalog" className="py-24 bg-[#F2F0E9]">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mb-16 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-4 text-mate-green"
          >
            <Sparkles size={20} />
            <span className="uppercase tracking-[0.2em] font-bold text-xs">Colección</span>
            <Sparkles size={20} />
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-black text-mate-brownDark tracking-tighter mb-6 text-center"
          >
            Nuestros Productos.
          </motion.h2>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-20">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id as any)}
              className={`px-6 py-3 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-300 ${
                filter === cat.id 
                  ? 'bg-mate-green text-white shadow-lg shadow-mate-green/30 scale-105' 
                  : 'bg-white text-mate-brownDark shadow-sm hover:bg-mate-cream hover:text-mate-green'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          <AnimatePresence mode="popLayout">
            {displayProducts.map((product) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                key={product.id}
                className="group flex flex-col relative"
              >
                {/* Image Container with organic shape hint */}
                <div className="relative aspect-[4/5] w-full rounded-[2rem] rounded-tr-md overflow-hidden mb-6 bg-gradient-to-br from-[#E8E5DA] to-[#DFDBCF] shadow-inner">
                  {product.isPopular && (
                    <span className="absolute top-4 left-4 z-10 bg-mate-brownDark text-mate-cream text-[10px] uppercase tracking-widest font-black px-4 py-2 rounded-full shadow-lg">
                      Más Elegido
                    </span>
                  )}
                  
                  {product.image ? (
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out mix-blend-multiply"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-mate-brownDark/40 transition-colors duration-500 group-hover:bg-[#D6D1C1]">
                      <div className="w-16 h-16 rounded-full bg-white/30 flex items-center justify-center mb-4 backdrop-blur-sm">
                        <Camera size={28} strokeWidth={1.5} />
                      </div>
                      <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Espacio reservado</span>
                    </div>
                  )}
                  
                  {/* Hover Add to Cart (Desktop) */}
                  <div className="absolute inset-0 bg-mate-brownDark/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <button
                      onClick={() => onAddToCart(product)}
                      className="bg-white text-mate-brownDark hover:bg-mate-green hover:text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 transform translate-y-8 group-hover:translate-y-0 transition-all duration-500 shadow-2xl"
                    >
                      <ShoppingBag size={18} /> {product.price > 0 ? 'Agregar' : 'Consultar'}
                    </button>
                  </div>
                </div>
                
                {/* Typography / Details */}
                <div className="flex flex-col flex-grow px-2">
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <h3 className="text-xl font-bold text-mate-brownDark leading-tight tracking-tight group-hover:text-mate-green transition-colors">
                      {product.name}
                    </h3>
                    <span className="text-lg font-black text-mate-green whitespace-nowrap bg-mate-green/10 px-3 py-1 rounded-lg">
                      {product.price > 0 ? `$${product.price}` : <span className="text-xs uppercase tracking-widest text-mate-green">A cotizar</span>}
                    </span>
                  </div>
                  <p className="text-sm text-mate-brownDark/60 mb-6 line-clamp-2 leading-relaxed font-medium">
                    {product.description}
                  </p>
                  
                  {/* Mobile Add to Cart */}
                  <div className="mt-auto lg:hidden">
                    <button
                      onClick={() => onAddToCart(product)}
                      className="w-full flex items-center justify-center gap-2 py-4 bg-mate-brownDark text-white rounded-xl font-bold active:scale-95 transition-all"
                    >
                      <Plus size={18} /> {product.price > 0 ? 'Agregar al carrito' : 'Consultar precio'}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {filter === 'all' && PRODUCTS.length > 9 && (
          <div className="flex justify-center mt-20">
            <div className="bg-white/60 px-8 py-4 rounded-full text-mate-brownDark/60 text-sm font-bold uppercase tracking-widest shadow-sm">
              Usa los filtros para ver más
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
