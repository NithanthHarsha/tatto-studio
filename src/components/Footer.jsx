import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, Mail, ArrowRight, Check } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [focused, setFocused] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
      }, 3000);
    }
  };

  return (
    <footer id="contact" className="bg-[#F7F6F3] pt-24 pb-12 border-t border-zinc-200 relative overflow-hidden">

      {/* Background ambient lighting */}
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-gold-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* Footer Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 pb-20 border-b border-zinc-200">

          {/* Col 1: Brand Info */}
          <div className="lg:col-span-4 flex flex-col space-y-6 relative pl-0 lg:pl-8">
            {/* Vertical Lookbook Brand Serial Margin */}
            <div className="absolute left-[3px] top-[15%] rotate-270 origin-left text-[7px] font-mono text-zinc-400 tracking-[0.3em] pointer-events-none select-none hidden lg:block uppercase">
              ATELIER SPEC // IA-8809L // COPYRIGHT 2026
            </div>

            <div className="flex flex-col">
              <span className="font-display text-2xl md:text-3xl font-medium tracking-[0.2em] text-zinc-950">
                INK & ALCHEMY
              </span>
              <span className="text-[9px] uppercase tracking-[0.4em] text-zinc-500 font-sans -mt-1">
                Luxury Tattoo Atelier
              </span>
            </div>
            <p className="text-xs md:text-sm text-zinc-650 font-sans font-light tracking-wide leading-relaxed">
              We translate personal narratives into timeless luxury artifacts on skin. Dedicated to safety, artistic sophistication, and private, bespoke services.
            </p>

            {/* Social Icons */}
            <div className="flex items-center space-x-4">
              <a href="#" className="w-8 h-8 rounded-full border border-zinc-200 bg-white hover:border-gold-500 hover:text-gold-600 transition-all duration-300 flex items-center justify-center text-zinc-500" aria-label="Instagram">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-zinc-200 bg-white hover:border-gold-500 hover:text-gold-600 transition-all duration-300 flex items-center justify-center text-zinc-500" aria-label="Facebook">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0 -5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-zinc-200 bg-white hover:border-gold-500 hover:text-gold-600 transition-all duration-300 flex items-center justify-center text-zinc-500" aria-label="Explore">
                <Compass className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-2 flex flex-col space-y-5">
            <h4 className="font-sans text-[10px] md:text-xs uppercase tracking-[0.2em] font-semibold text-zinc-950">
              The Atelier
            </h4>
            <div className="flex flex-col space-y-3">
              <a href="#home" className="text-xs text-zinc-650 hover:text-gold-600 font-sans font-light tracking-wider transition-colors duration-300">
                Home
              </a>
              <a href="#artists" className="text-xs text-zinc-650 hover:text-gold-600 font-sans font-light tracking-wider transition-colors duration-300">
                Artists
              </a>
              <a href="#gallery" className="text-xs text-zinc-650 hover:text-gold-600 font-sans font-light tracking-wider transition-colors duration-300">
                Gallery
              </a>
              <a href="#experience" className="text-xs text-zinc-650 hover:text-gold-600 font-sans font-light tracking-wider transition-colors duration-300">
                Experience
              </a>
            </div>
          </div>

          {/* Col 3: Hours & Location */}
          <div className="lg:col-span-3 flex flex-col space-y-5">
            <h4 className="font-sans text-[10px] md:text-xs uppercase tracking-[0.2em] font-semibold text-zinc-950">
              Session Hours
            </h4>
            <div className="flex flex-col space-y-3 font-sans text-xs text-zinc-650 font-light tracking-wider leading-relaxed">
              <p>Tuesday — Saturday</p>
              <p className="text-zinc-900 font-medium">11:00 AM — 08:00 PM</p>
              <div className="h-[1px] bg-zinc-200 my-2" />
              <p>puthiya-stand,focus-mall,2nd Floor</p>
              <p>kozhikode</p>
              <p className="text-gold-600 hover:text-gold-500 transition-colors duration-300 cursor-pointer mt-1">
                atelier@inkandalchemy.com
              </p>
            </div>
          </div>

          {/* Col 4: Newsletter Subscription */}
          <div className="lg:col-span-3 flex flex-col space-y-5">
            <h4 className="font-sans text-[10px] md:text-xs uppercase tracking-[0.2em] font-semibold text-zinc-950">
              The Alchemy Newsletter
            </h4>
            <p className="text-xs text-zinc-650 font-sans font-light tracking-wide leading-relaxed">
              Subscribe to receive exclusive insights on artist residencies, private openings, and custom flash collections.
            </p>

            <form onSubmit={handleSubmit} className="relative mt-2">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setFocused(false)}
                  required
                  placeholder="Your Email Address"
                  className="w-full bg-transparent border-b border-zinc-300 focus:border-gold-500 py-3.5 pr-10 text-xs text-zinc-950 placeholder-zinc-400 focus:outline-none transition-colors duration-500 font-sans tracking-widest"
                />

                {/* Submit Button */}
                <button
                  type="submit"
                  className="absolute right-0 top-1/2 -translate-y-1/2 p-2 hover:text-gold-600 transition-colors duration-300 text-zinc-400"
                  aria-label="Subscribe"
                >
                  {subscribed ? (
                    <motion.div
                      initial={{ scale: 0.5 }}
                      animate={{ scale: 1 }}
                      className="text-gold-600"
                    >
                      <Check className="w-4 h-4" />
                    </motion.div>
                  ) : (
                    <ArrowRight className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Bottom expanding gold border */}
              <div className={`absolute bottom-0 left-0 h-[1px] bg-gold-500 transition-all duration-700 ease-out ${focused ? 'w-full' : 'w-0'
                }`} />

              {/* Subscribed Success Text */}
              {subscribed && (
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-[10px] text-gold-600 font-sans font-light tracking-wide mt-2 block"
                >
                  Thank you. You are added to the luxury circle.
                </motion.span>
              )}
            </form>
          </div>

        </div>

        {/* Footer Bottom (Copyrights) */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-10 text-[10px] font-sans text-zinc-500 uppercase tracking-[0.2em] font-light border-t border-zinc-200 mt-10">
          <p className="font-mono text-[9px] tracking-widest text-zinc-400">© 2026 INK & ALCHEMY // SYSTEM ID AW26.0</p>
          <div className="flex space-x-6 mt-4 md:mt-0 font-mono text-[9px]">
            <a href="#" className="hover:text-gold-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold-600 transition-colors">Terms of Atelier</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
