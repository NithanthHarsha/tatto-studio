import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import organicBook from '../assets/organic_book.png';

export default function Hero() {
  const containerRef = useRef(null);

  // Motion values for smooth 3D parallax tilt of the antique book
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Spring configuration for physical lookbook movement
  const springConfig = { damping: 25, stiffness: 85, mass: 0.65 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), springConfig);

  // Minor translation inside the container
  const translateBookX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig);
  const translateBookY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-10, 10]), springConfig);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    
    // Relative coordinate offset between -0.5 and 0.5
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#FCFBF9] pt-24 pb-16 md:py-0 select-none"
    >
      {/* Warm Sunlight & Natural Shadow Leak Overlays */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.45]"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.7) 10%, rgba(212,174,83,0.06) 45%, rgba(10,10,12,0.02) 60%, rgba(255,255,255,0) 80%)'
        }}
      />
      <div 
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.25]"
        style={{
          background: 'radial-gradient(circle at 75% 30%, rgba(212,174,83,0.12) 10%, transparent 65%)'
        }}
      />

      {/* Architectural Grid Line Overlays */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]">
        <div className="w-full h-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-12 gap-0 border-x border-zinc-950">
          <div className="col-span-4 border-r border-zinc-950 h-full" />
          <div className="col-span-4 border-r border-zinc-950 h-full" />
          <div className="col-span-4 h-full" />
        </div>
        <div className="absolute top-[25%] left-0 right-0 h-[1px] bg-zinc-950" />
        <div className="absolute top-[70%] left-0 right-0 h-[1px] bg-zinc-950" />
      </div>

      {/* Main Core Grid Layout Container */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        
        {/* Left Column: Black Serif Editorial Panel (5% padding, 40% width) */}
        <div className="col-span-1 lg:col-span-5 flex flex-col justify-center text-left">
          
          {/* Subtle Segment Indicator Badge */}
          <div className="flex items-center space-x-2.5 mb-6">
            <span className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
            <span className="text-[10px] tracking-[0.35em] text-gold-600 font-sans uppercase font-medium">
              PRIVATE ATELIER // ESTABLISHED RITUALS
            </span>
          </div>

          {/* Sophisticated display typography */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-light tracking-[0.04em] leading-[1.08] mb-8 uppercase font-display text-zinc-950 select-text">
            AUTHENTICITY.
            <br />
            THE
            <br />
            ORGANIC
            <br />
            ATELIER.
          </h1>

          {/* Minimalist Paragraph */}
          <p className="text-zinc-700 font-sans font-light tracking-wide text-sm sm:text-base leading-relaxed mb-10 select-text max-w-md">
            Deep authenticity, clear intent, and honest materials. We embrace personal truth as a fine art form, creating symbols that honor your core values and emphasize unique inner beauty.
          </p>

          {/* Fine Art Collections Button */}
          <motion.a
            href="#contact"
            whileHover={{ x: 5 }}
            className="relative py-4 border-b border-zinc-900 text-zinc-950 font-sans text-xs uppercase tracking-[0.25em] font-semibold w-fit flex items-center space-x-3 transition-colors group"
          >
            <span>Reserve Session</span>
            <span className="text-gold-500 group-hover:translate-x-1 transition-transform">→</span>
            {/* Gold slide line */}
            <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold-500 group-hover:w-full transition-all duration-300" />
          </motion.a>

        </div>

        {/* Right Column: Hand-held Antique Book with 3D Tilt responsiveness */}
        <div className="col-span-1 lg:col-span-7 flex justify-center items-center h-[460px] sm:h-[520px] lg:h-[600px]">
          
          <div 
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative w-full max-w-[460px] sm:max-w-[560px] lg:max-w-[620px] aspect-[4/3] sm:aspect-auto cursor-pointer flex justify-center items-center"
            style={{
              perspective: 1200,
              transformStyle: "preserve-3d"
            }}
          >
            {/* Soft Ambient Shadow cast below the book */}
            <div className="absolute w-[80%] h-[12px] bg-zinc-950/5 blur-md rounded-full bottom-[-10px] pointer-events-none z-0" />

            {/* Glowing Golden Arch Silhouette Behind the Book */}
            <div className="absolute w-[280px] h-[360px] rounded-t-full border border-dashed border-gold-500/10 pointer-events-none z-0 hidden lg:block" />

            {/* Interactive 3D Book Frame */}
            <motion.div
              style={{
                rotateX,
                rotateY,
                x: translateBookX,
                y: translateBookY,
                transformStyle: "preserve-3d",
                z: 0
              }}
              className="relative w-full h-full flex justify-center items-center pointer-events-none select-none z-10"
            >
              {/* Antique book generated high-resolution image */}
              <img 
                src={organicBook} 
                alt="Antique leather-bound book showing fine-line fern and anatomical heart sketches" 
                className="w-full h-auto object-contain filter contrast-[1.02] drop-shadow-[0_20px_45px_rgba(0,0,0,0.12)]"
              />

              {/* Viewport Crosshairs representing alignment and drafting */}
              <div className="absolute top-1/4 left-1/4 w-3 h-3 border-t-[0.75px] border-l-[0.75px] border-zinc-400/20" />
              <div className="absolute bottom-1/4 right-1/4 w-3 h-3 border-b-[0.75px] border-r-[0.75px] border-zinc-400/20" />
            </motion.div>

          </div>

        </div>

      </div>

      {/* Bottom Lookbook Footer */}
      <div className="absolute bottom-8 left-0 right-0 z-20 px-6 md:px-12 max-w-7xl mx-auto flex items-center justify-between pointer-events-none select-none text-[9px] md:text-xs uppercase tracking-[0.3em] text-zinc-400 font-sans font-light">
        <div>
          01 ESSENTIAL TRUTH SERIES
        </div>
        <div className="cursor-pointer pointer-events-auto hover:text-gold-500 transition-colors text-zinc-500" onClick={() => document.getElementById('artists').scrollIntoView({ behavior: 'smooth' })}>
          SCROLL TO EXPLORE
        </div>
        <div className="hidden md:block">
          AW 2026/27 EDITION
        </div>
      </div>
    </section>
  );
}
