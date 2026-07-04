import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MapPin, Menu, X } from 'lucide-react';
import { restaurantInfo } from '@/data/menu';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#menu', label: 'القائمة' },
    { href: '#offers', label: 'العروض' },
    { href: '#contact', label: 'تواصل معنا' },
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-card/95 backdrop-blur-md shadow-lg py-2'
          : 'bg-transparent py-4'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between" dir="rtl">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <motion.div
              className="gradient-hero rounded-lg p-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-2xl md:text-3xl font-black text-primary-foreground">
                {restaurantInfo.name}
              </span>
            </motion.div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <motion.a
                key={link.href}
                href={link.href}
                className="text-foreground font-semibold hover:text-primary transition-colors relative group"
                whileHover={{ scale: 1.05 }}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
              </motion.a>
            ))}
          </nav>

          {/* Contact Info - Desktop */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href={`tel:${restaurantInfo.phone[0].replace('/', '')}`}
              className="flex items-center gap-2 text-primary font-bold hover:text-secondary transition-colors"
            >
              <Phone className="w-5 h-5" />
              <span>{restaurantInfo.phone[0]}</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-card border-t border-border"
          >
            <nav className="container mx-auto px-4 py-4" dir="rtl">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  className="block py-3 text-lg font-semibold text-foreground hover:text-primary transition-colors border-b border-border last:border-0"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="pt-4 flex flex-col gap-2">
                <a
                  href={`tel:${restaurantInfo.phone[0].replace('/', '')}`}
                  className="flex items-center gap-2 text-primary font-bold"
                >
                  <Phone className="w-5 h-5" />
                  <span>{restaurantInfo.phone[0]}</span>
                </a>
                <a
                  href={`tel:${restaurantInfo.phone[1].replace('/', '')}`}
                  className="flex items-center gap-2 text-primary font-bold"
                >
                  <Phone className="w-5 h-5" />
                  <span>{restaurantInfo.phone[1]}</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
