import React from 'react';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { CartItem } from '../types';
import { generateWhatsAppLink } from '../utils';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem
}) => {
  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleCheckout = () => {
    window.open(generateWhatsAppLink(items), '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-mate-brownDark/40 backdrop-blur-sm z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col"
          >
            <div className="p-6 border-b border-mate-brown/10 flex items-center justify-between bg-mate-cream">
              <h2 className="text-2xl font-serif font-bold text-mate-brownDark flex items-center gap-2">
                <ShoppingBag /> Mi Pedido
              </h2>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-mate-brown/10 rounded-full transition-colors text-mate-brownDark"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-mate-brown/50 space-y-4">
                  <ShoppingBag size={64} className="opacity-20" />
                  <p className="text-lg">Tu carrito está vacío</p>
                  <button 
                    onClick={onClose}
                    className="mt-4 px-6 py-2 border border-mate-green text-mate-green rounded-full hover:bg-mate-green hover:text-white transition-colors"
                  >
                    Ver catálogo
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {items.map((item) => (
                    <motion.div 
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      key={item.id} 
                      className="flex gap-4 bg-mate-cream/50 p-4 rounded-2xl border border-mate-brown/5"
                    >
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-20 h-20 object-cover rounded-xl"
                      />
                      <div className="flex-1 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                          <h3 className="font-bold text-mate-brownDark">{item.name}</h3>
                          <button 
                            onClick={() => onRemoveItem(item.id)}
                            className="text-mate-brown/40 hover:text-red-500 transition-colors"
                          >
                            <X size={20} />
                          </button>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-3 bg-white px-3 py-1.5 rounded-lg border border-mate-brown/10">
                            <button 
                              onClick={() => onUpdateQuantity(item.id, -1)}
                              className="text-mate-brown hover:text-mate-green transition-colors"
                            >
                              <Minus size={16} />
                            </button>
                            <span className="w-4 text-center font-bold text-mate-brownDark">{item.quantity}</span>
                            <button 
                              onClick={() => onUpdateQuantity(item.id, 1)}
                              className="text-mate-brown hover:text-mate-green transition-colors"
                            >
                              <Plus size={16} />
                            </button>
                          </div>
                          <span className="font-bold text-mate-green">
                            ${item.price * item.quantity}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 bg-mate-cream border-t border-mate-brown/10">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-lg font-bold text-mate-brownDark">Total estimado:</span>
                  <span className="text-2xl font-bold text-mate-green">${total}</span>
                </div>
                <button
                  onClick={handleCheckout}
                  className="w-full bg-[#25D366] hover:bg-[#1EBE5D] text-white py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" 
                    alt="WhatsApp" 
                    className="w-6 h-6 invert brightness-0" 
                  />
                  Hacer pedido
                </button>
                <p className="text-center text-xs text-mate-brown/60 mt-4">
                  Serás redirigido a WhatsApp para confirmar tu pedido.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
