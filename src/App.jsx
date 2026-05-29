import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Artists from './components/Artists';
import Gallery from './components/Gallery';
import StudioExperience from './components/StudioExperience';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);

  // Scroll Progress Indicator
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    // Simulate loading luxury assets
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Luxury Loader Splash Screen */}
      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ 
              opacity: 0,
              transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
            }}
            className="fixed inset-0 z-[100] bg-zinc-950 flex flex-col items-center justify-center"
          >
            <div className="text-center relative">
              {/* Spinning gold ambient circle */}
              <motion.div
                initial={{ rotate: 0, opacity: 0 }}
                animate={{ rotate: 360, opacity: 0.15 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 -m-16 border border-dashed border-gold-400 rounded-full w-[calc(100%+8rem)] h-[calc(100%+8rem)] pointer-events-none"
              />

              {/* Logo Reveal */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col"
              >
                <span className="font-display text-3xl md:text-5xl font-medium tracking-[0.25em] text-gold-gradient text-glow-gold">
                  INK & ALCHEMY
                </span>
                <span className="text-[10px] md:text-xs uppercase tracking-[0.45em] text-zinc-500 font-sans mt-2">
                  Luxury Tattoo Atelier
                </span>
              </motion.div>

              {/* Loader Line */}
              <div className="w-48 h-[1px] bg-zinc-800 mx-auto mt-10 overflow-hidden relative">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-gold-400 to-transparent"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Website Wrapper */}
      {!loading && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col overflow-hidden"
        >
          {/* Top Scroll Progress Line */}
          <motion.div 
            style={{ scaleX }}
            className="fixed top-0 left-0 right-0 h-[2px] bg-gold-gradient origin-left z-[60]"
          />

          <Navbar />
          
          <main className="flex-grow">
            <Hero />
            <Artists />
            <Gallery />
            <StudioExperience />
          </main>

          <Footer />
        </motion.div>
      )}
    </>
  );
}
