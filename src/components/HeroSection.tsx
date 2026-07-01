import { motion } from "framer-motion";
import { MapPin, ChevronDown, Phone } from 'lucide-react';
import heroImage from "@/assets/hero-bus.jpg";

const HeroSection = () => {
  const scroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/65 to-accent/25"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(0,0,0,0.3)_100%)]"></div>
      </div>
      
      {/* Floating Elements */}
      <motion.div
        className="absolute top-20 left-10 w-24 h-24 bg-accent/15 rounded-full blur-2xl"
        animate={{
          y: [0, -25, 0],
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div
        className="absolute bottom-32 right-16 w-40 h-40 bg-secondary/15 rounded-full blur-2xl"
        animate={{
          y: [0, 35, 0],
          opacity: [0.15, 0.4, 0.15],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-3 sm:px-5 lg:px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-amber-500/15 border border-amber-400/30 rounded-full px-4 sm:px-5 py-1.5 sm:py-2 text-xs sm:text-sm text-amber-400 font-medium mb-6 sm:mb-8 backdrop-blur-sm"
          >
            <MapPin size={14} />
            <span>Based in Vanasthalipuram, Hyderabad</span>
          </motion.div>

          {/* Main Title - Bolder */}
          <motion.h1 
            className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-4"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="block text-white font-bold tracking-wide">
              Hyderabad's Trusted
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-red-500 font-extrabold mt-1">
              Bus Hire
            </span>
          </motion.h1>
          
          {/* Description */}
          <motion.p 
            className="text-base sm:text-lg lg:text-xl text-white/70 leading-relaxed mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            From 12-seater traveller to 50-seater luxury buses for city tours, school trips, weddings, corporate events & outstation travel. Fuel included. Professional drivers. Any destination.
          </motion.p>
          
          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
          >
            <motion.a
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px -10px rgba(0,0,0,0.4)" }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              onClick={(e) => { e.preventDefault(); scroll('#contact'); }}
              className="flex items-center justify-center gap-2 px-8 sm:px-10 py-3.5 sm:py-4 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 rounded-xl text-white font-semibold text-sm sm:text-base lg:text-lg transition-all duration-300 shadow-lg shadow-amber-500/25"
            >
              <Phone size={18} />
              Book Your Trip
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                →
              </motion.span>
            </motion.a>
            
            <motion.a
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px -10px rgba(0,0,0,0.3)" }}
              whileTap={{ scale: 0.95 }}
              href="#fleet"
              onClick={(e) => { e.preventDefault(); scroll('#fleet'); }}
              className="flex items-center justify-center gap-2 px-8 sm:px-10 py-3.5 sm:py-4 bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 rounded-xl text-white font-semibold text-sm sm:text-base lg:text-lg transition-all duration-300"
            >
              View Fleet
            </motion.a>
          </motion.div>

          {/* Quick note - Centered with ticks only */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs sm:text-sm text-white/40"
          >
            <span className="flex items-center gap-1.5">
              <span className="text-green-400 font-bold">✓</span>
              Fuel included
            </span>
            <span className="text-white/20">•</span>
            <span className="flex items-center gap-1.5">
              <span className="text-green-400 font-bold">✓</span>
              Professional driver
            </span>
            <span className="text-white/20">•</span>
            <span className="flex items-center gap-1.5">
              <span className="text-green-400 font-bold">✓</span>
              AC & Non-AC available
            </span>
            <span className="text-white/20">•</span>
            <span className="flex items-center gap-1.5">
              <span className="text-green-400 font-bold">✓</span>
              Toll & parking extra
            </span>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Scroll Indicator - Simple Chevron only, no overlap */}
      <motion.button
        onClick={() => scroll('#services')}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer z-10 group"
      >
        <ChevronDown size={20} className="text-white/30 group-hover:text-white/60 transition-colors duration-300" />
      </motion.button>
    </section>
  );
};

export default HeroSection;