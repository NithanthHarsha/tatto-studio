import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Sparkles, Coffee, Heart } from 'lucide-react';

export default function StudioExperience() {
  const amenities = [
    {
      icon: <Shield className="w-5 h-5 text-gold-400" />,
      title: "Medical-Grade Sanctity",
      description: "Our atelier exceeds standard regulations, utilizing state-of-the-art medical sterilization, medical-grade HEPA filters, and 100% single-use instruments."
    },
    {
      icon: <Coffee className="w-5 h-5 text-gold-400" />,
      title: "VIP Obsidian Lounges",
      description: "Settle into fully private glass-enclosed suites featuring Italian leather recliners, custom acoustic styling, and a premium complimentary beverage menu."
    },
    {
      icon: <Sparkles className="w-5 h-5 text-gold-400" />,
      title: "Custom Tattoo Rituals",
      description: "We transform standard tattoo appointments into bespoke sensory rituals, complete with aromatherapy options and sound-isolated zones."
    },
    {
      icon: <Heart className="w-5 h-5 text-gold-400" />,
      title: "Gold-Standard Aftercare",
      description: "Every session concludes with a application of breathable dermal barrier film and a custom-blended organic hydration kit designed for flawless skin regeneration."
    }
  ];

  return (
    <section id="experience" className="py-24 md:py-36 bg-[#FCFBF9] relative overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-10 right-0 w-[500px] h-[500px] bg-gold-500/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-zinc-200/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="mb-20">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.4em] text-gold-600 font-sans font-light mb-4 block">
            A SANCTUARY OF ARTISTRY
          </span>
          <h2 className="text-4xl md:text-6xl font-light text-zinc-950 uppercase tracking-wider">
            The Studio <span className="font-display italic text-gold-gradient font-medium pr-2">Experience</span>
          </h2>
          <div className="w-16 h-[1px] bg-gold-500 mt-6" />
        </div>

        {/* Dynamic Presentation Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Overlapping Editorial Images with Scroll reveal */}
          <div className="col-span-1 lg:col-span-6 relative flex flex-col items-center">
            
            {/* Main Widescreen Image */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="w-full aspect-[16/10] overflow-hidden border border-zinc-200 shadow-xl relative bg-zinc-50 group/img"
            >
              {/* Gold Lookbook Corner Brackets */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t-[1.5px] border-l-[1.5px] border-gold-400/35 z-20 pointer-events-none group-hover/img:border-gold-500 transition-colors" />
              <div className="absolute top-0 right-0 w-3 h-3 border-t-[1.5px] border-r-[1.5px] border-gold-400/35 z-20 pointer-events-none group-hover/img:border-gold-500 transition-colors" />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b-[1.5px] border-l-[1.5px] border-gold-400/35 z-20 pointer-events-none group-hover/img:border-gold-500 transition-colors" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-[1.5px] border-r-[1.5px] border-gold-400/35 z-20 pointer-events-none group-hover/img:border-gold-500 transition-colors" />

              <img 
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000" 
                alt="Luxury Studio Interior Lounge" 
                className="w-full h-full object-cover md:grayscale grayscale-0 brightness-95 contrast-105 hover:grayscale-0 hover:scale-103 transition-all duration-700 ease-in-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/30 to-transparent" />
            </motion.div>

            {/* Overlapping Secondary Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-3/5 aspect-square overflow-hidden border border-gold-400 shadow-2xl absolute -bottom-10 -left-6 hidden md:block z-25 bg-white group/sq"
            >
              {/* Gold Lookbook Corner Brackets */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t-[1.5px] border-l-[1.5px] border-gold-400 z-20 pointer-events-none" />
              <div className="absolute top-0 right-0 w-3 h-3 border-t-[1.5px] border-r-[1.5px] border-gold-400 z-20 pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b-[1.5px] border-l-[1.5px] border-gold-400 z-20 pointer-events-none" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-[1.5px] border-r-[1.5px] border-gold-400 z-20 pointer-events-none" />

              <img 
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1000" 
                alt="Studio Leather Seating Details" 
                className="w-full h-full object-cover md:grayscale grayscale-0 brightness-90 hover:grayscale-0 hover:scale-105 transition-all duration-700 ease-in-out"
              />
              <div className="absolute inset-0 bg-zinc-950/5" />
            </motion.div>

            {/* Vertical Segment Stamp */}
            <div className="absolute -left-12 top-[20%] rotate-270 origin-left text-[8px] font-mono text-zinc-400/80 tracking-[0.25em] pointer-events-none select-none z-20 hidden lg:block">
              [VIP COUTURE APPOINTMENTS // SPEC-04]
            </div>

            {/* Accent Gold Frame Decoration */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border-t border-r border-gold-400/35 -z-10 pointer-events-none hidden md:block" />
          </div>

          {/* Right Side: Amenities List & Brand Details */}
          <div className="col-span-1 lg:col-span-6 flex flex-col justify-center mt-8 lg:mt-0">
            
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-zinc-700 text-sm md:text-base font-sans font-light tracking-wide leading-relaxed mb-12 select-text"
            >
              Step out of the ordinary noise and immerse yourself in a quiet sanctuary of dark wood, premium leather, and ambient warmth. We have designed every corner of **INK & ALCHEMY** to inspire creativity and deliver complete serenity during your tattooing session.
            </motion.p>

            {/* Amenities Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {amenities.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col space-y-3"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full border border-gold-400 bg-gold-50 flex items-center justify-center">
                      {item.icon}
                    </div>
                    <h3 className="font-sans text-xs uppercase tracking-[0.2em] font-semibold text-zinc-950">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs text-zinc-600 font-sans font-light tracking-wide leading-relaxed pl-11">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
