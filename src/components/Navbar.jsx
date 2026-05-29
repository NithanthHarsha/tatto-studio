import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Calendar } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Artists', href: '#artists' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
          scrolled
            ? 'bg-[#FCFBF9]/85 backdrop-blur-md border-zinc-200/55 py-4 shadow-[0_4px_30px_rgba(0,0,0,0.02)]'
            : 'bg-transparent border-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex flex-col group">
            <span className="font-display text-2xl md:text-3xl font-medium tracking-[0.2em] transition-all duration-300 text-zinc-900 group-hover:text-gold-500">
              INK & ALCHEMY
            </span>
            <span className="text-[9px] uppercase tracking-[0.4em] font-sans -mt-1 transition-all duration-300 text-zinc-500 group-hover:text-gold-600">
              Luxury Tattoo Atelier
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative font-sans text-xs uppercase tracking-[0.2em] transition-colors duration-300 py-2 group text-zinc-800 hover:text-zinc-950"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold-400 group-hover:w-full transition-all duration-300 ease-out" />
              </a>
            ))}
          </div>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center space-x-6">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="hidden lg:flex items-center space-x-2 border rounded-none text-xs uppercase tracking-[0.2em] font-sans transition-all duration-300 border-zinc-800 bg-transparent text-zinc-900 hover:bg-zinc-950 hover:text-white px-5 py-2.5"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Session</span>
            </motion.a>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 transition-colors focus:outline-none text-zinc-800 hover:text-gold-500"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 bg-zinc-950/95 backdrop-blur-lg md:hidden flex flex-col justify-center px-8"
          >
            <div className="flex flex-col space-y-8">
              {navLinks.map((link, i) => (
                <motion.a
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -20, opacity: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="font-display text-3xl font-light tracking-widest text-zinc-300 hover:text-gold-300 transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.a
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -20, opacity: 0 }}
                transition={{ delay: navLinks.length * 0.1, duration: 0.4 }}
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="w-full flex justify-center items-center space-x-2 border border-gold-300/40 bg-zinc-900/60 text-gold-300 hover:bg-gold-500 hover:text-zinc-950 py-4 text-sm uppercase tracking-[0.2em] font-sans transition-all duration-300"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Session</span>
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
