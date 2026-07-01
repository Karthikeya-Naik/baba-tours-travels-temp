import { motion, AnimatePresence } from "framer-motion";
import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

const images = [
  { src: '/images/bus_baba_red.webp',     alt: 'Baba Tours 50 Seater Red Bus',           label: 'Baba Bus - 50 Seater',       cat: 'Buses' },
  { src: '/images/bus_white_50.webp',     alt: 'Large white 50 seater bus',               label: 'Large White Bus - 50 Seater', cat: 'Buses' },
  { src: '/images/bus_dreamline.webp',    alt: 'Red & white Dreamline bus exterior',      label: 'Dreamline Bus',               cat: 'Buses' },
  { src: '/images/bus_royal_rider.webp',  alt: 'Royal Rider 22 seater bus',               label: 'Royal Rider Bus - 22 Seater', cat: 'Buses' },
  { src: '/images/bus_white_icbl.webp',   alt: 'ICBL white mini bus',                     label: 'Mini Bus - 22 Seater',        cat: 'Buses' },
  { src: '/images/bus_investment.webp',   alt: 'White bus with travel quote',             label: 'Coach Bus - 40 Seater',       cat: 'Buses' },
  { src: '/images/bus_front_white.webp',  alt: 'White bus front view',                    label: 'Bus Front View',              cat: 'Buses' },
  { src: '/images/tempo_front.webp',      alt: 'White Tempo Traveller 12 seater',         label: 'Tempo Traveller - 12 Seater', cat: 'Tempo' },
  { src: '/images/bus_interior_blue1.webp', alt: 'Bus interior blue seats',               label: 'Spacious Interior',           cat: 'Interiors' },
  { src: '/images/bus_interior_blue2.webp', alt: 'Bus interior comfortable seating',      label: 'Comfortable Seating',         cat: 'Interiors' },
  { src: '/images/bus_interior_1.webp',   alt: 'Bus interior white headrest seats',       label: 'Premium Seating',             cat: 'Interiors' },
  { src: '/images/bus_interior_2.webp',   alt: 'Coach interior white push back seats',    label: 'Coach Interior',              cat: 'Interiors' },
];

const cats = ['All', 'Buses', 'Tempo', 'Interiors'];

const Gallery = () => {
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  const filtered = filter === 'All' ? images : images.filter(i => i.cat === filter);

  const prev = () => {
    const idx = filtered.findIndex(i => i.src === lightbox.src);
    setLightbox(filtered[(idx - 1 + filtered.length) % filtered.length]);
  };
  
  const next = () => {
    const idx = filtered.findIndex(i => i.src === lightbox.src);
    setLightbox(filtered[(idx + 1) % filtered.length]);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4 },
    },
  };

  return (
    <section id="gallery" className="py-10 sm:py-16 bg-gradient-to-b from-background to-muted/20 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-8"
        >
          <p className="text-accent text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase mb-2 sm:mb-3">
            Our Fleet
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl text-foreground font-bold mb-3 sm:mb-4">
            <span className="text-accent">Gallery</span>
          </h2>
          <div className="w-16 h-1 bg-accent rounded-full mx-auto mb-4" />
          <p className="text-muted-foreground/80 text-sm sm:text-base max-w-lg mx-auto px-4">
            Real photos of our vehicles - what you see is what you get.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-wrap justify-center gap-2 mb-8 sm:mb-10"
        >
          {cats.map(c => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-4 sm:px-6 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
                filter === c
                  ? 'bg-accent text-accent-foreground shadow-md hover:shadow-lg'
                  : 'bg-white border border-border/60 text-muted-foreground/70 hover:border-accent/30 hover:text-foreground'
              }`}
            >
              {c}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {filtered.map((img, i) => (
            <motion.button
              key={i}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.03,
                boxShadow: "0 20px 40px -12px rgba(0,0,0,0.15)",
                transition: { duration: 0.2 }
              }}
              onClick={() => setLightbox(img)}
              className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-white border border-border/60 hover:border-accent/40 transition-all duration-300 shadow-sm hover:shadow-lg"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Category badge */}
              <div className="absolute top-2 left-2 sm:top-3 sm:left-3">
                <span className="bg-accent/90 backdrop-blur-sm text-accent-foreground text-[8px] sm:text-[10px] font-semibold px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full">
                  {img.cat}
                </span>
              </div>
              
              {/* Label on hover */}
              <div className="absolute bottom-0 left-0 right-0 p-2 sm:p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white text-[10px] sm:text-xs font-medium text-center drop-shadow-lg">
                  {img.label}
                </p>
              </div>
            </motion.button>
          ))}
        </motion.div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground/70">No images found for this category.</p>
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-4"
            onClick={() => setLightbox(null)}
          >
            {/* Close button */}
            <motion.button
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={() => setLightbox(null)}
              className="absolute top-3 sm:top-6 right-3 sm:right-6 w-10 h-10 sm:w-12 sm:h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-colors z-10"
            >
              <X size={20} className="sm:text-[24px]" />
            </motion.button>

            {/* Previous button */}
            <motion.button
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-colors z-10"
            >
              <ChevronLeft size={20} className="sm:text-[24px]" />
            </motion.button>

            {/* Image */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-5xl max-h-[85vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                className="w-full h-full object-contain rounded-xl max-h-[80vh]"
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent rounded-b-xl">
                <p className="text-white text-center text-sm sm:text-base font-medium">
                  {lightbox.label}
                </p>
                <p className="text-white/60 text-center text-xs sm:text-sm mt-1">
                  {lightbox.cat}
                </p>
              </div>
            </motion.div>

            {/* Next button */}
            <motion.button
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-colors z-10"
            >
              <ChevronRight size={20} className="sm:text-[24px]" />
            </motion.button>

            {/* Counter */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute bottom-20 sm:bottom-24 left-1/2 -translate-x-1/2 text-white/60 text-xs sm:text-sm"
            >
              {filtered.findIndex(i => i.src === lightbox.src) + 1} / {filtered.length}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;