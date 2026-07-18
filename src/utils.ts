import type { CartItem } from './types';
import { COMPANY_INFO } from './constants';

export const generateWhatsAppLink = (cart: CartItem[]): string => {
  if (cart.length === 0) return `https://wa.me/${COMPANY_INFO.whatsapp}`;
  
  let text = `Hola ${COMPANY_INFO.name}! 👋\nMe gustaría hacer un pedido:\n\n`;
  
  let total = 0;
  cart.forEach((item) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;
    text += `▪ ${item.quantity}x ${item.name} ($${item.price} c/u) = $${itemTotal}\n`;
  });
  
  text += `\n*Total estimado: $${total}*\n\n`;
  text += `¡Muchas gracias!`;
  
  return `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(text)}`;
};
