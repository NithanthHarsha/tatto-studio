import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, Mail, ArrowRight, Check, MapPin } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [focused, setFocused] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  // Inquiry form states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    artist: 'any',
    message: ''
  });
  const [inquirySubmitting, setInquirySubmitting] = useState(false);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [inquiryRefId, setInquiryRefId] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
      }, 3000);
    }
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    setInquirySubmitting(true);
    
    // Simulate luxury transmission delay
    setTimeout(() => {
      setInquirySubmitting(false);
      setInquirySubmitted(true);
      setInquiryRefId(`AC-${Math.floor(100000 + Math.random() * 900000)}`);
      setFormData({
        name: '',
        email: '',
        artist: 'any',
        message: ''
      });
    }, 2000);
  };

  return (
    <footer id="contact" className="bg-[#F7F6F3] pt-24 pb-12 border-t border-zinc-200 relative overflow-hidden">

      {/* Background ambient lighting */}
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-gold-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* ================= INQUIRY & COORDINATES SECTION ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 pb-20 mb-20 border-b border-zinc-200">
          
          {/* Left Column: Contact Form */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            <div className="border border-zinc-200 bg-[#FCFBF9]/65 backdrop-blur-md p-8 md:p-10 relative overflow-hidden">
              {/* Architectural layout crosshairs */}
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-zinc-400" />
              <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-zinc-400" />
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-zinc-400" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-zinc-400" />

              {/* Technical label plaque */}
              <div className="text-[7px] font-mono text-zinc-400 tracking-[0.25em] mb-6 uppercase flex justify-between">
                <span>INTAKE PORTAL // NARRATIVE APP</span>
                <span>SYS.ID // BK-2609</span>
              </div>

              <h3 className="font-display text-2xl tracking-[0.1em] text-zinc-950 font-normal">
                THE INQUIRY
              </h3>
              <p className="text-[9px] uppercase tracking-[0.3em] text-zinc-500 font-sans mt-1 mb-8">
                Request a Custom Tattoo Consultation
              </p>

              {inquirySubmitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6 py-8 text-center"
                >
                  <div className="w-12 h-12 rounded-full border border-zinc-950 bg-zinc-950/5 mx-auto flex items-center justify-center text-zinc-950">
                    <Check className="w-5 h-5" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-display text-xl tracking-wider text-zinc-950">TRANSMISSION SECURED</h4>
                    <p className="text-xs text-zinc-600 font-sans font-light tracking-wide max-w-md mx-auto leading-relaxed">
                      Your tattoo proposal has been successfully logged in our private ledger. An atelier coordinator will review your narrative and respond to schedule a consultation within 48 hours.
                    </p>
                  </div>
                  <div className="inline-block px-4 py-2 border border-dashed border-zinc-300 bg-[#F7F6F3] rounded-sm font-mono text-[9px] text-zinc-500 tracking-widest">
                    REFERENCE KEY // {inquiryRefId}
                  </div>
                  <button
                    onClick={() => setInquirySubmitted(false)}
                    className="block mx-auto text-[9px] uppercase tracking-[0.2em] font-mono text-zinc-950 hover:text-zinc-650 transition-colors mt-6 pt-2 underline"
                  >
                    Submit Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="relative">
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-transparent border-b border-zinc-300 focus:border-zinc-950 py-3 text-xs text-zinc-950 placeholder-zinc-400 focus:outline-none transition-colors duration-300 font-sans tracking-wide"
                        placeholder="Full Name"
                      />
                    </div>
                    {/* Email */}
                    <div className="relative">
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-transparent border-b border-zinc-300 focus:border-zinc-950 py-3 text-xs text-zinc-950 placeholder-zinc-400 focus:outline-none transition-colors duration-300 font-sans tracking-wide"
                        placeholder="Email Address"
                      />
                    </div>
                  </div>

                  {/* Preferred Artist Selector */}
                  <div className="relative">
                    <select
                      value={formData.artist}
                      onChange={(e) => setFormData({ ...formData, artist: e.target.value })}
                      className="w-full bg-transparent border-b border-zinc-300 focus:border-zinc-950 py-3 text-xs text-zinc-950 focus:outline-none transition-colors duration-300 font-sans tracking-wide appearance-none cursor-pointer"
                    >
                      <option value="any" className="bg-[#FCFBF9] text-zinc-800">Preferred resident artist: First Available</option>
                      <option value="marcus" className="bg-[#FCFBF9] text-zinc-800">Marcus Sterling (Geometric & Organic Linework)</option>
                      <option value="valerie" className="bg-[#FCFBF9] text-zinc-800">Valerie Thorne (Dark Botanical & Illustrative)</option>
                      <option value="elena" className="bg-[#FCFBF9] text-zinc-800">Elena Rostova (Fine-line Cosmic & Surrealism)</option>
                    </select>
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-400">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>

                  {/* Message/Narrative Concept Area */}
                  <div className="relative">
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-transparent border-b border-zinc-300 focus:border-zinc-950 py-3 text-xs text-zinc-950 placeholder-zinc-400 focus:outline-none transition-colors duration-300 font-sans tracking-wide resize-none leading-relaxed"
                      placeholder="Concept Narrative (Design style, approximate size, body placement, inspiration...)"
                    />
                  </div>

                  {/* Luxury Submission Action */}
                  <button
                    type="submit"
                    disabled={inquirySubmitting}
                    className="w-full py-4 border border-zinc-950 hover:bg-zinc-950 hover:text-[#FCFBF9] bg-transparent text-zinc-950 transition-all duration-500 text-[10px] uppercase font-mono tracking-[0.3em] font-medium flex items-center justify-center space-x-2 select-none"
                  >
                    {inquirySubmitting ? (
                      <span>TRANSMITTING INTAKE SECURELY...</span>
                    ) : (
                      <>
                        <span>SUBMIT CONSULTATION REQUEST</span>
                        <ArrowRight className="w-3.5 h-3.5 ml-2" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Map & Atelier GPS coordinates */}
          <div className="lg:col-span-5 flex flex-col space-y-6 justify-between">
            <div className="flex flex-col space-y-2">
              <h3 className="font-display text-2xl tracking-[0.1em] text-zinc-950 font-normal">
                THE COORDINATES
              </h3>
              <p className="text-[9px] uppercase tracking-[0.3em] text-zinc-500 font-sans">
                Location & Accessibility Logs
              </p>
            </div>

            {/* Matted Gallery Frame displaying Google Maps */}
            <div className="relative w-full h-[300px] lg:h-full lg:min-h-[280px]">
              {/* Parallax background gold shadow frame */}
              <div className="absolute -inset-0.5 border border-gold-400/40 -translate-x-2.5 translate-y-2.5 pointer-events-none rounded-sm z-0" />
              
              {/* Matte Board Mount */}
              <div className="absolute inset-0 bg-white p-3.5 border border-zinc-200 shadow-md flex flex-col z-10">
                <div className="relative w-full h-full overflow-hidden border border-zinc-100 bg-[#FCFBF9]">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3912.8711417031343!2d75.7831518758832!3d11.258814788915006!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba6593465134707%3A0xe9f7cb634358a9e4!2sFocus%20Mall!5e0!3m2!1sen!2sin!4v1716982000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full grayscale contrast-110 opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-700 ease-in-out"
                  />
                </div>
                
                {/* Lookbook print coordinates margin label */}
                <div className="text-[7.5px] font-mono text-zinc-400 tracking-[0.25em] mt-3 uppercase text-center">
                  ATELIER // KOZHIKODE BRANCH // MAP-REF: AW26
                </div>
              </div>
            </div>

            {/* Geographical coordinates plaque */}
            <div className="grid grid-cols-2 gap-4 border border-zinc-200 bg-white/50 backdrop-blur-sm p-4 relative font-mono text-[9px] text-zinc-650 tracking-wider">
              {/* Fine architectural corners */}
              <div className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-zinc-400" />
              <div className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-zinc-400" />
              
              <div className="space-y-1">
                <div className="text-[7px] text-zinc-450 uppercase tracking-widest font-sans font-semibold">ATELIER POSITION</div>
                <div>LAT // 11.2588° N</div>
                <div>LON // 75.7804° E</div>
              </div>
              <div className="space-y-1 pl-4 border-l border-zinc-200">
                <div className="text-[7px] text-zinc-450 uppercase tracking-widest font-sans font-semibold">LOCATION DETAILS</div>
                <div>FOCUS MALL, 2ND FL.</div>
                <div>KOZHIKODE, INDIA</div>
              </div>
            </div>

            {/* Navigation action button */}
            <a
              href="https://maps.app.goo.gl/uX3MpxU2QnF1PqX48"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 border border-zinc-950 hover:bg-zinc-950 hover:text-[#FCFBF9] bg-white text-center transition-all duration-500 text-[9px] uppercase font-mono tracking-widest text-zinc-950 flex items-center justify-center space-x-2"
            >
              <MapPin className="w-3.5 h-3.5 text-zinc-900" />
              <span>OPEN DIRECTIONS IN GOOGLE MAPS</span>
            </a>
          </div>

        </div>
        {/* ================================================================= */}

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
