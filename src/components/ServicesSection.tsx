import { motion } from "framer-motion";
import { 
  MapPin, GraduationCap, Heart, Briefcase, Route, Building2,
  Sparkles
} from 'lucide-react';

const services = [
  {
    icon: MapPin,
    title: 'City Sightseeing',
    desc: 'Explore Hyderabad - Charminar, Ramoji Film City, Golkonda Fort, Hussain Sagar and more. Flexible timings, knowledgeable drivers.',
    tags: ['Flexible timing', 'All attractions', 'City pickups'],
  },
  {
    icon: GraduationCap,
    title: 'School & College Trips',
    desc: 'Safe, reliable transportation for educational institutions. Experienced drivers, well-maintained vehicles, affordable group rates.',
    tags: ['Safety first', 'Affordable rates', 'Parent-approved'],
  },
  {
    icon: Heart,
    title: 'Weddings & Events',
    desc: 'Fleet management for guests, bridal party and ceremonial travel. Punctual and comfortable rides for all your guests.',
    tags: ['Punctual', 'Large fleet', 'Guest management'],
  },
  {
    icon: Briefcase,
    title: 'Corporate Travel',
    desc: 'Premium transportation for business meetings, conferences and corporate events. On-time, professional and comfortable.',
    tags: ['Professional drivers', 'On-time', 'Premium comfort'],
  },
  {
    icon: Route,
    title: 'Outstation Trips',
    desc: 'Long-distance travel from Hyderabad to any destination. 300 km/day included (12 AM to 11:59 AM). Fuel included.',
    tags: ['Fuel included', 'Any destination', '300 km/day'],
  },
  {
    icon: Building2,
    title: 'Airport & Station',
    desc: 'Reliable airport and railway station pickups and drops across Hyderabad. Early morning, late night - we are always on time.',
    tags: ['24/7 available', 'All terminals', 'On time'],
  },
];

const Services = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5},
    },
  };

  return (
    <section id="services" className="py-10 sm:py-16 bg-gradient-to-b from-background to-muted/20 relative overflow-hidden">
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
          className="text-center mb-12 sm:mb-16"
        >
          <p className="text-accent text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase mb-2">
            What We Offer
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-foreground font-bold mb-3">
            Our <span className="text-accent relative">
              Services
              {/* <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-accent to-transparent rounded-full"
              /> */}
            </span>
          </h2>
          <div className="w-16 h-1 bg-accent rounded-full mx-auto mb-4" />
          <p className="text-foreground/80 text-sm sm:text-base max-w-xl mx-auto px-4">
            Comprehensive transportation solutions for every occasion - from a quick city ride to a multi-day outstation trip.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{ 
                  y: -8,
                  boxShadow: "0 25px 50px -12px rgba(0,0,0,0.12)",
                  transition: { duration: 0.2 }
                }}
                className="group bg-white border border-border/60 hover:border-accent/40 rounded-2xl p-5 sm:p-6 transition-all duration-300 h-full flex flex-col shadow-sm hover:shadow-xl relative overflow-hidden"
              >
                {/* Top gradient line */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-accent to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Icon */}
                <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                  <motion.div 
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors"
                  >
                    <Icon size={20} className="text-accent" />
                  </motion.div>
                  <h3 className="text-foreground font-semibold text-base sm:text-lg group-hover:text-accent transition-colors">
                    {s.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-foreground/70 text-xs sm:text-sm leading-relaxed mb-4 flex-1">
                  {s.desc}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-auto pt-3 border-t border-border/30">
                  {s.tags.map((t, j) => (
                    <span 
                      key={j} 
                      className="text-[10px] sm:text-xs text-accent bg-accent/10 border border-accent/20 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full transition-colors group-hover:bg-accent/20"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;