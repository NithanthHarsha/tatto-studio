import React from 'react';
import { motion } from 'framer-motion';

export default function Artists() {
  const artists = [
    {
      name: "Valerie Thorne",
      specialty: "Fine-Line & Botanical",
      bio: "Focusing on highly intricate botanical symmetry and micro-realism. Valerie brings organic flow and soft grace to ink.",
      portrait: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1000"
    },
    {
      name: "Marcus Sterling",
      specialty: "Ornamental & Blackwork",
      bio: "Renowned for bold structural concepts, heavy blackwork contrast, and intricate geometric mandalas mapped to human anatomy.",
      portrait: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1000"
    },
    {
      name: "Elena Rostova",
      specialty: "Surrealism & Soft Shadows",
      bio: "Elena crafts dreamlike imagery and ethereal shadow-play. Her illustrations feel like elegant graphite drawings on skin.",
      portrait: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=1000"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.8, 
        ease: [0.16, 1, 0.3, 1] 
      } 
    }
  };

  return (
    <section id="artists" className="py-24 md:py-36 bg-[#FCFBF9] relative overflow-hidden select-none">
      {/* Background Subtle Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-24 md:mb-32">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.4em] text-gold-600 font-sans font-light mb-4 block">
            MASTERS OF THE CRAFT
          </span>
          <h2 className="text-4xl md:text-6xl font-light text-zinc-950 uppercase tracking-wider select-text">
            Our Tattoo <span className="font-display italic text-gold-gradient font-medium pr-2">Artists</span>
          </h2>
          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto mt-6" />
        </div>

        {/* 3-Column Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-12"
        >
          {artists.map((artist, idx) => (
            <motion.div
              key={artist.name}
              variants={cardVariants}
              className="bg-transparent border-0 group relative flex flex-col h-full"
            >
              
              {/* Relative Perspective Container for 3D depth */}
              <div className="relative aspect-[3/4] w-full">
                
                {/* Gold Ghost Frame Background */}
                <div className="absolute inset-0 border border-gold-400/40 translate-y-3.5 -translate-x-2.5 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-500 pointer-events-none z-0" />

                {/* Matted Picture Frame Canvas */}
                <div className="relative z-10 border border-zinc-200 bg-white p-3.5 shadow-md group-hover:shadow-[0_25px_60px_rgba(0,0,0,0.06)] transition-all duration-500 group-hover:-translate-y-3.5 group-hover:translate-x-2.5 flex flex-col h-full">
                  
                  {/* Photo Container */}
                  <div className="relative w-full h-full overflow-hidden bg-zinc-50">
                    <img 
                      src={artist.portrait} 
                      alt={artist.name} 
                      className="w-full h-full object-cover md:grayscale grayscale-0 group-hover:grayscale-0 hover:scale-105 transition-all duration-700 ease-in-out"
                    />
                    {/* Subtle soft white shadow leak */}
                    <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent opacity-50 pointer-events-none" />
                    <div className="absolute inset-0 bg-zinc-950/5 group-hover:bg-transparent transition-colors duration-500" />
                  </div>

                  {/* Matted Caption specs */}
                  <div className="mt-3.5 flex items-center justify-between text-[7px] font-mono text-zinc-400 tracking-[0.25em] uppercase">
                    <span>LOOKBOOK COLLECTION</span>
                    <span>REF: AW26-0{idx+1}</span>
                  </div>

                </div>

              </div>

              {/* Museum Plaque (Details Box below floating frame) */}
              <div className="mt-8 flex flex-col text-left pl-2 group-hover:pl-4 transition-all duration-500">
                <span className="text-[9px] uppercase tracking-[0.3em] text-gold-600 font-sans font-semibold mb-2 block">
                  {artist.specialty}
                </span>
                
                <h3 className="font-display text-3xl font-medium tracking-wide text-zinc-950 mb-3 group-hover:text-gold-600 transition-colors duration-300">
                  {artist.name}
                </h3>
                
                <p className="text-xs md:text-sm text-zinc-650 font-sans font-light tracking-wide leading-relaxed mb-4 select-text">
                  {artist.bio}
                </p>

                {/* Micro Metadata Log Stamp */}
                <div className="text-[8px] font-mono text-zinc-400 tracking-wider flex flex-col space-y-0.5 border-t border-zinc-100 pt-4 mt-2">
                  <span>ATELIER KEY: AW26-0{idx+1}A</span>
                  <span>FOCAL REGION: {artist.specialty.toUpperCase()}</span>
                </div>
              </div>

            </motion.div>
          ))}
        </motion.div>
        
      </div>
    </section>
  );
}
