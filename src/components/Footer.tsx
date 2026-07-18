import React from 'react';
import { COMPANY_INFO } from '../constants';
import { MapPin, Truck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-mate-greenDark text-mate-cream py-16">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
        
        <div className="flex flex-col items-center md:items-start">
          <h3 className="text-3xl font-serif font-bold text-mate-cream mb-4">
            {COMPANY_INFO.name}
          </h3>
          <p className="text-mate-cream/70 font-serif italic max-w-xs">
            "{COMPANY_INFO.slogan}"
          </p>
        </div>
        
        <div className="flex flex-col items-center md:items-start gap-4">
          <h4 className="text-xl font-bold mb-2">Información</h4>
          <div className="flex items-center gap-3 text-mate-cream/80">
            <MapPin size={20} className="text-mate-green" />
            <span>{COMPANY_INFO.location}</span>
          </div>
          <div className="flex items-center gap-3 text-mate-cream/80">
            <Truck size={20} className="text-mate-green" />
            <span>{COMPANY_INFO.shipping}</span>
          </div>
        </div>

        <div className="flex flex-col items-center md:items-start gap-4">
          <h4 className="text-xl font-bold mb-2">Seguinos</h4>
          <a 
            href={COMPANY_INFO.instagramLink} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-mate-cream/80 hover:text-mate-cream hover:underline transition-all"
          >
            Instagram: {COMPANY_INFO.instagram}
          </a>
          <a 
            href={COMPANY_INFO.tiktokLink} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-mate-cream/80 hover:text-mate-cream hover:underline transition-all"
          >
            TikTok: {COMPANY_INFO.tiktok}
          </a>
        </div>
        
      </div>
      
      <div className="container mx-auto px-4 mt-16 pt-8 border-t border-mate-cream/10 text-center text-sm text-mate-cream/50">
        &copy; {new Date().getFullYear()} {COMPANY_INFO.name}. Todos los derechos reservados.
      </div>
    </footer>
  );
};
