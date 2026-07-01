import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { 
  Users, Fuel, UserCheck, Phone, MessageCircle, 
  Music, Wind, Armchair, MapPin, Clock, Sparkles,
  Star
} from 'lucide-react';

const WA_URL = `https://wa.me/918125606446?text=Hi%20Baba%20Tours%2C%20I%20want%20to%20enquire%20about%20vehicle%20hire.`;

const vehicles = [
  {
    name: '50 Seater Bus',
    seats: 50,
    type: 'Large Bus',
    img: '/images/bus_white_50.webp',
    desc: 'Spacious AC/Non-AC luxury bus ideal for large groups - school outings, corporate events, pilgrimages.',
    features: ['Push-back seats', 'Music system', 'Wide windows', 'Luggage space'],
    popular: true,
  },
  {
    name: '40 Seater Bus',
    seats: 40,
    type: 'Large Bus',
    img: '/images/bus_investment.webp',
    desc: 'Comfortable AC bus for groups of up to 40. Great for weddings, college trips and corporate outings.',
    features: ['Reclining seats', 'AC available', 'Large windows', 'Luggage rack'],
    popular: false,
  },
  {
    name: '28 Seater Bus',
    seats: 28,
    type: 'Mini Bus',
    img: '/images/bus_royal_rider.webp',
    desc: 'Versatile mini bus for medium groups. Perfect for family outings, small corporate teams or school trips.',
    features: ['Comfortable seats', 'Good visibility', 'Flexible routes', 'Fuel included'],
    popular: true,
  },
  {
    name: '22 Seater Bus',
    seats: 22,
    type: 'Mini Bus',
    img: '/images/bus_white_icbl.webp',
    desc: 'Ideal for smaller groups - family celebrations, picnics and office day-outs.',
    features: ['Comfortable seating', 'AC available', 'Safe & reliable', 'Experienced driver'],
    popular: false,
  },
  {
    name: '12 Seater Tempo',
    seats: 12,
    type: 'Tempo Traveller',
    img: '/images/tempo_front.webp',
    desc: 'The popular Tempo Traveller - perfect for small families, friend groups and small office trips.',
    features: ['AC / Non-AC', 'Push-back seats', 'Music system', 'Comfortable ride'],
    popular: false,
  },
];

const featureIconMap = {
  'Push-back seats': Armchair,
  'Music system': Music,
  'Wide windows': Wind,
  'Luggage space': MapPin,
  'Reclining seats': Armchair,
  'AC available': Wind,
  'Large windows': Wind,
  'Luggage rack': MapPin,
  'Comfortable seats': Armchair,
  'Good visibility': Wind,
  'Flexible routes': Clock,
  'Fuel included': Fuel,
  'Comfortable seating': Armchair,
  'Safe & reliable': UserCheck,
  'Experienced driver': UserCheck,
  'AC / Non-AC': Wind,
  'Comfortable ride': Armchair,
};

const VehicleCard = ({ v, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
      whileHover={{ 
        y: -10,
        boxShadow: "0 25px 50px -12px rgba(0,0,0,0.15)",
        transition: { duration: 0.2 }
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative bg-white border rounded-2xl overflow-hidden flex flex-col h-full transition-all duration-300 shadow-sm ${
        v.popular 
          ? 'border-accent/50 shadow-accent/10' 
          : 'border-border/60 hover:border-accent/30'
      }`}
    >
      {/* Popular card glow */}
      {v.popular && (
        <div className="absolute -inset-0.5 bg-gradient-to-r from-accent/20 via-accent/10 to-accent/20 blur-xl opacity-50 rounded-2xl -z-10" />
      )}

      {/* Image section */}
      <div className="relative h-48 sm:h-52 bg-gradient-to-br from-muted/30 to-muted/10 overflow-hidden flex-shrink-0">
        <motion.img
          animate={{ scale: isHovered ? 1.08 : 1 }}
          transition={{ duration: 0.5 }}
          src={v.img}
          alt={v.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        
        {/* Type badge */}
        <div className="absolute bottom-3 left-3">
          <span className="bg-white/90 backdrop-blur-sm text-foreground text-xs font-medium px-3 py-1 rounded-full border border-border/40 shadow-sm">
            {v.type}
          </span>
        </div>

        {/* Popular badge */}
        {v.popular && (
          <div className="absolute top-3 right-3">
            <span className="bg-gradient-to-r from-accent to-accent/80 text-accent-foreground text-[10px] font-semibold px-3 py-1 rounded-full shadow-lg flex items-center gap-1 animate-pulse">
              <Star size={12} className="fill-current" />
              Most Popular
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="text-foreground font-semibold text-base sm:text-lg group-hover:text-accent transition-colors">
            {v.name}
          </h3>
          <div className={`flex items-center gap-1 rounded-lg px-2.5 py-1 flex-shrink-0 ${
            v.popular ? 'bg-accent/10 border border-accent/20' : 'bg-muted/30 border border-border/40'
          }`}>
            <Users size={12} className={v.popular ? 'text-accent' : 'text-muted-foreground'} />
            <span className={v.popular ? 'text-accent font-semibold' : 'text-muted-foreground'} style={{ fontSize: '0.75rem' }}>
              {v.seats}
            </span>
          </div>
        </div>

        {/* Full description - no truncation */}
        <p className="text-foreground/70 text-xs sm:text-sm leading-relaxed mb-3">
          {v.desc}
        </p>

        {/* Features */}
        <ul className="space-y-1.5 mb-4 flex-1">
          {v.features.map((f, i) => {
            const FeatureIcon = featureIconMap[f] || Users;
            return (
              <motion.li 
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.05 }}
                className="flex items-center gap-2 text-[10px] sm:text-xs text-foreground/70"
              >
                <FeatureIcon size={10} className="text-accent flex-shrink-0" />
                <span>{f}</span>
              </motion.li>
            );
          })}
        </ul>

        {/* CTA Buttons */}
        <div className="flex gap-2 mt-auto pt-2 border-t border-border/30">
          <a href="tel:+919396484899"
            className="flex-1 flex items-center justify-center gap-1.5 py-2 sm:py-2.5 bg-accent hover:bg-accent/90 rounded-lg text-xs sm:text-sm font-semibold text-accent-foreground transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            <Phone size={12} /> Call Now
          </a>
          <a href={WA_URL} target="_blank" rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 py-2 sm:py-2.5 bg-green-600 hover:bg-green-700 rounded-lg text-xs sm:text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            <MessageCircle size={12} /> WhatsApp
          </a>
        </div>
      </div>
    </motion.div>
  );
};

const Fleet = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section 
      id="fleet" 
      ref={sectionRef}
      className="py-10 sm:py-16 relative overflow-hidden bg-gradient-to-b from-background to-muted/20"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <p className="text-accent text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase mb-2">
            Our Vehicles
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-foreground font-bold mb-3">
            Choose Your <span className="text-accent relative">
              Fleet
              {/* <motion.div
                initial={{ width: 0 }}
                animate={isInView ? { width: "100%" } : {}}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-accent to-transparent rounded-full"
              /> */}
            </span>
          </h2>
          <div className="w-16 h-1 bg-accent rounded-full mx-auto mb-4" />
          <p className="text-muted-foreground/80 text-sm sm:text-base max-w-xl mx-auto px-4">
            Every vehicle includes a professional driver and fuel. Seating counts exclude the driver's seat.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
          {vehicles.map((v, i) => (
            <VehicleCard key={i} v={v} index={i} />
          ))}
        </div>

        {/* Bottom Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-12 sm:mt-16 bg-white border border-border/60 rounded-2xl p-6 sm:p-8 shadow-sm relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-accent via-accent/50 to-transparent" />
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6 text-center relative z-10">
            {[
              { icon: Fuel, title: 'Fuel Included', desc: 'Fuel costs are part of the per-km price. No surprises.' },
              { icon: Clock, title: '300 km / Day', desc: 'Daily limit for outstation. Extra km charged at actuals.' },
              { icon: MapPin, title: 'Toll & Parking Extra', desc: 'Toll, parking and border taxes are paid by the customer.' },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4, scale: 1.02 }}
                className="group transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 border border-accent/20 mb-3 group-hover:bg-accent/20 transition-colors">
                  <item.icon size={20} className="text-accent" />
                </div>
                <h4 className="text-foreground font-semibold text-sm sm:text-base mb-1 group-hover:text-accent transition-colors">
                  {item.title}
                </h4>
                <p className="text-foreground/70 text-xs sm:text-sm">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Fleet;