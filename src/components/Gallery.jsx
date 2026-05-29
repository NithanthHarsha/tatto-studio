import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Fine-Line', 'Blackwork', 'Geometric', 'Realism'];

  const items = [
    {
      id: 1,
      title: "Sacred Geometry Sleeve",
      category: "Geometric",
      img: "https://images.unsplash.com/photo-1590247813693-5541d1c609fd?q=80&w=1000",
      size: "col-span-1 md:col-span-2 row-span-2",
      description: "Fine line dotwork depicting celestial mandalas."
    },
    {
      id: 2,
      title: "Ethereal Botanicals",
      category: "Fine-Line",
      img: "https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?q=80&w=1000",
      size: "col-span-1 row-span-1",
      description: "Delicate floral composition mapped perfectly to collarbone curve."
    },
    {
      id: 3,
      title: "Obsidian Ink Flow",
      category: "Blackwork",
      img: "https://images.unsplash.com/photo-1598257006458-087169a1f08d?q=80&w=1000",
      size: "col-span-1 row-span-2",
      description: "Heavy blackout contrast combined with delicate negative space details."
    },
    {
      id: 4,
      title: "Dark Surrealism",
      category: "Realism",
      img: "https://images.unsplash.com/photo-1550537687-c91072c4792d?q=80&w=1000",
      size: "col-span-1 row-span-1",
      description: "Chiaroscuro shaded portrait with hyper-realistic textures."
    },
    {
      id: 5,
      title: "Linear Constellations",
      category: "Geometric",
      img: "https://images.unsplash.com/photo-1562962230-16e4623d36e6?q=80&w=1000",
      size: "col-span-1 md:col-span-2 row-span-1",
      description: "Abstract fine-line alignment connecting spiritual vertices."
    },
    {
      id: 6,
      title: "Graphic Neo-Traditional",
      category: "Blackwork",
      img: "https://images.unsplash.com/photo-1560707303-4e980c87f8ad?q=80&w=1000",
      size: "col-span-1 row-span-1",
      description: "Sleek obsidian lines framing raw organic aesthetics."
    }
  ];

  const filteredItems = activeFilter === 'All' 
    ? items 
    : items.filter(item => item.category === activeFilter);

  return (
    <section id="gallery" className="py-24 md:py-36 bg-[#FCFBF9] relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gold-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-6">
          <div>
            <span className="text-[10px] md:text-xs uppercase tracking-[0.4em] text-gold-600 font-sans font-light mb-4 block">
              VISUAL INSPIRATION
            </span>
            <h2 className="text-4xl md:text-6xl font-light text-zinc-950 uppercase tracking-wider">
              The <span className="font-display italic text-gold-gradient font-medium pr-2">Gallery</span>
            </h2>
          </div>

          {/* Filters Selector */}
          <div className="flex flex-wrap gap-2 md:gap-4">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 text-[10px] md:text-xs uppercase tracking-widest font-sans border transition-all duration-300 rounded-none ${
                  activeFilter === filter
                    ? 'border-gold-500 bg-gold-50/50 text-gold-600 font-semibold'
                    : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 hover:text-zinc-950'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Bento Box Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px] md:auto-rows-[300px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className={`${item.size} group relative overflow-hidden rounded-none border border-zinc-200 bg-zinc-50 cursor-pointer`}
              >
                {/* Gold Lookbook Corner Brackets */}
                <div className="absolute top-0 left-0 w-3 h-3 border-t-[1.5px] border-l-[1.5px] border-gold-400/25 z-20 pointer-events-none group-hover:border-gold-500 transition-colors duration-300" />
                <div className="absolute top-0 right-0 w-3 h-3 border-t-[1.5px] border-r-[1.5px] border-gold-400/25 z-20 pointer-events-none group-hover:border-gold-500 transition-colors duration-300" />
                <div className="absolute bottom-0 left-0 w-3 h-3 border-b-[1.5px] border-l-[1.5px] border-gold-400/25 z-20 pointer-events-none group-hover:border-gold-500 transition-colors duration-300" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b-[1.5px] border-r-[1.5px] border-gold-400/25 z-20 pointer-events-none group-hover:border-gold-500 transition-colors duration-300" />

                {/* Focus Crosshairs overlay represent drafting precision */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 border-t-[0.5px] border-l-[0.5px] border-white/10 group-hover:border-white/25 transition-colors duration-500 z-20 pointer-events-none" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 border-b-[0.5px] border-r-[0.5px] border-white/10 group-hover:border-white/25 transition-colors duration-500 z-20 pointer-events-none" />

                {/* Monospaced System Alignment specs stamp */}
                <div className="absolute top-4 right-4 text-[7px] font-mono text-white/50 tracking-widest uppercase pointer-events-none select-none z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  [SYS-ALIGN // SCALE 1:0.04]
                </div>

                {/* Image */}
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover md:grayscale grayscale-0 brightness-95 group-hover:grayscale-0 group-hover:brightness-[0.9] group-hover:scale-103 transition-all duration-700 ease-in-out"
                />

                {/* Dark overlay that disappears on hover */}
                <div className="absolute inset-0 bg-zinc-950/20 group-hover:bg-zinc-950/40 transition-all duration-500" />

                {/* Content Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out z-10">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-75">
                    <span className="text-[9px] uppercase tracking-[0.25em] text-gold-600 font-sans font-semibold px-2 py-0.5 bg-gold-50 border border-gold-300 inline-block mb-3">
                      {item.category}
                    </span>
                    <h3 className="font-display text-2xl md:text-3xl font-light text-white mb-2 shadow-sm">
                      {item.title}
                    </h3>
                    <p className="text-xs text-zinc-200 font-sans font-light tracking-wide leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Subtle visual gold border highlight on hover */}
                <div className="absolute inset-0 border border-transparent group-hover:border-gold-500/40 transition-colors duration-500 pointer-events-none" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
