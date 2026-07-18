import React from 'react';
import { motion } from 'framer-motion';
import { STORE_POLICIES } from '../constants';
import { CreditCard, Truck, Brush } from 'lucide-react';

export const StoreInfo: React.FC = () => {
  const cards = [
    {
      id: 'payments',
      title: 'Medios de Pago',
      icon: <CreditCard className="w-8 h-8 text-mate-green" />,
      description: 'Facilidades para que lleves tu mate ideal.',
      items: STORE_POLICIES.payments,
    },
    {
      id: 'wholesale',
      title: 'Ventas por Mayor',
      icon: <Truck className="w-8 h-8 text-mate-green" />,
      description: `Mínimo de compra: ${STORE_POLICIES.wholesale.minimum}. ${STORE_POLICIES.wholesale.description}`,
      items: STORE_POLICIES.wholesale.items.slice(0, 4).concat(['Y más...']), // Show top 4
    },
    {
      id: 'customization',
      title: 'Personalización',
      icon: <Brush className="w-8 h-8 text-mate-green" />,
      description: STORE_POLICIES.customization.details,
      items: [STORE_POLICIES.customization.reservation, STORE_POLICIES.customization.returns],
    },
  ];

  return (
    <section id="info" className="py-24 bg-mate-cream">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-mate-brown/5 relative overflow-hidden group"
            >
              {/* Decorative background shape */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-mate-green/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-mate-green/10 transition-colors"></div>
              
              <div className="mb-6 bg-mate-cream w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm">
                {card.icon}
              </div>
              <h3 className="text-2xl font-serif font-bold text-mate-brownDark mb-4">
                {card.title}
              </h3>
              <p className="text-mate-brownDark/70 mb-6 font-medium">
                {card.description}
              </p>
              
              <ul className="space-y-3">
                {card.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-mate-brownDark/80">
                    <span className="text-mate-green mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
