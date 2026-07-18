import React from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { COMPANY_INFO } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

export const Header: React.FC<HeaderProps> = ({ cartCount, onOpenCart }) => {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#home' },
    { name: 'Mates', href: '#about-mates' },
    { name: 'Catálogo', href: '#catalog' },
    { name: 'Comunidad', href: '#community' },
  ];

  const headerBgClass = isScrolled ? 'bg-mate-cream/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5';
  const textColorClass = isScrolled ? 'text-mate-brownDark' : 'text-mate-cream';
  const linkColorClass = isScrolled ? 'text-mate-brownDark/80 hover:text-mate-green' : 'text-mate-cream/90 hover:text-white drop-shadow-md';

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${headerBgClass}`}>
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <a href="#home" className={`text-2xl font-serif font-bold flex items-center gap-2 ${textColorClass} drop-shadow-sm transition-colors`}>
            <span className="text-mate-green drop-shadow-none">🧉</span> {COMPANY_INFO.name}
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className={`text-sm font-medium transition-colors ${linkColorClass}`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button 
              onClick={onOpenCart}
              className={`relative p-2 transition-colors ${textColorClass} hover:opacity-80`}
              aria-label="Abrir carrito"
            >
              <ShoppingBag size={24} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 w-5 h-5 bg-mate-green text-mate-cream rounded-full text-xs flex items-center justify-center font-bold shadow-sm">
                  {cartCount}
                </span>
              )}
            </button>
            <button 
              className={`md:hidden p-2 transition-colors ${textColorClass}`}
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-50 bg-mate-cream flex flex-col p-6 shadow-2xl"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="text-2xl font-serif font-bold text-mate-brownDark">
                {COMPANY_INFO.name}
              </span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-mate-brownDark hover:bg-mate-brown/10 rounded-full transition-colors">
                <X size={28} />
              </button>
            </div>
            <nav className="flex flex-col gap-6 text-2xl font-serif font-medium text-mate-brownDark">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="hover:text-mate-green transition-colors pb-4 border-b border-mate-brown/10"
                >
                  {link.name}
                </a>
              ))}
            </nav>
            <div className="mt-auto pb-8 text-center text-sm text-mate-brownDark/60 italic font-serif">
              {COMPANY_INFO.slogan}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
