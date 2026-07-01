import { motion } from "framer-motion";
import { useState } from "react";
import { 
  Check, Phone, MessageCircle, Info, Sparkles,
  Bus, Users, Star, Shield, Music, MapPin, Film, Coffee, Wifi, Clock, Fuel, AlertCircle
} from 'lucide-react';

const WA_URL = `https://wa.me/918125606446?text=Hi%20Baba%20Tours%2C%20I%20want%20to%20enquire%20about%20pricing.`;

const plans = [
  { seats: 50, type: 'Large Bus', popular: true, icon: Bus },
  { seats: 40, type: 'Large Bus', popular: false, icon: Bus },
  { seats: 28, type: 'Mini Bus', popular: true, icon: Users },
  { seats: 22, type: 'Mini Bus', popular: false, icon: Users },
  { seats: 12, type: 'Tempo Traveller', popular: false, icon: Users },
];

const included = [
  'Fuel charges',
  'Professional driver',
  'Comfort amenities',
];

const amenities = [
  { label: 'Premium comfort seats with legroom', icon: Shield },
  { label: 'High-quality music system & Bluetooth', icon: Music },
  { label: 'Planned scenic & refreshment stops', icon: MapPin },
  { label: 'Entertainment on request (long trips)', icon: Film },
  { label: 'AC & Non-AC options available', icon: Coffee },
  { label: 'Clean & sanitized vehicles before every trip', icon: Wifi },
];

const additionalInfo = [
  {
    icon: Fuel,
    title: 'Fuel Included',
    description: 'Fuel costs are included in the per-km pricing'
  },
  {
    icon: Clock,
    title: 'Daily Limit',
    description: 'Maximum 300 km/day (extra km chargeable)'
  },
  {
    icon: AlertCircle,
    title: 'Additional Charges',
    description: 'Toll, parking, border taxes borne by customer'
  }
];

const Pricing = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="pricing" className="py-10 sm:py-16 bg-gradient-to-b from-background to-muted/20 relative overflow-hidden">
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
          className="text-center mb-10 sm:mb-14"
        >
          <p className="text-accent text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase mb-2 sm:mb-3">
            Transparent Pricing
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl text-foreground font-bold mb-3 sm:mb-4">
            Simple, <span className="text-accent">Honest Rates</span>
          </h2>
          <div className="w-16 h-1 bg-accent rounded-full mx-auto mb-4" />
          <p className="text-foreground/60 text-sm sm:text-base max-w-xl mx-auto px-4">
            Pricing is calculated per km based on your route and vehicle. Call or WhatsApp with your trip details for an instant quote - no hidden fees.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5 mb-10 sm:mb-12"
        >
          {plans.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{ 
                  y: -5,
                  boxShadow: "0 20px 40px -12px rgba(0,0,0,0.12)",
                  transition: { duration: 0.2 }
                }}
                className={`relative bg-white border rounded-2xl overflow-hidden flex flex-col h-full transition-all duration-300 shadow-sm hover:shadow-lg ${
                  p.popular 
                    ? 'border-accent/60 ring-2 ring-accent/20' 
                    : 'border-border/60 hover:border-accent/30'
                }`}
              >
                {/* Popular badge */}
                {p.popular && (
                  <div className="absolute top-3 right-3 z-10">
                    <span className="bg-gradient-to-r from-accent to-accent/80 text-accent-foreground text-[10px] sm:text-xs font-semibold px-2.5 py-1 rounded-full shadow-lg flex items-center gap-1">
                      <Star size={12} className="fill-current" />
                      Most Popular
                    </span>
                  </div>
                )}
                
                {/* Top gradient line */}
                {p.popular && (
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-accent to-accent/20" />
                )}
                
                <div className="p-4 sm:p-5 flex flex-col flex-1">
                  {/* Icon */}
                  <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center mb-3 ${
                    p.popular 
                      ? 'bg-accent/10 border border-accent/20' 
                      : 'bg-muted/30 border border-border/40'
                  }`}>
                    <Icon size={20} className={p.popular ? 'text-accent' : 'text-muted-foreground'} />
                  </div>

                  <div className="mb-3 sm:mb-4">
                    <h3 className="text-foreground font-bold text-xl sm:text-2xl">
                      {p.seats} <span className="text-sm sm:text-base font-normal text-foreground/80">Seater</span>
                    </h3>
                    <p className="text-foreground/60 text-xs sm:text-sm">{p.type}</p>
                  </div>

                  <div className={`rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 mb-4 text-center ${
                    p.popular 
                      ? 'bg-accent/10 border border-accent/20' 
                      : 'bg-muted/20 border border-border/40'
                  }`}>
                    <p className={`text-xs sm:text-sm font-medium ${p.popular ? 'text-accent' : 'text-muted-foreground'}`}>
                      Price on enquiry
                    </p>
                    <p className="text-foreground/50 text-[10px] sm:text-xs mt-0.5">Based on km · Call to confirm</p>
                  </div>

                  <ul className="space-y-1.5 sm:space-y-2 mb-4 sm:mb-5 flex-1">
                    {included.map((item, j) => (
                      <li key={j} className="flex items-center gap-2 text-xs sm:text-sm text-foreground/70">
                        <Check size={12} className="text-green-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="flex gap-2 mt-auto">
                    <a href="tel:+919396484899"
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 sm:py-2.5 bg-accent hover:bg-accent/90 rounded-lg text-[11px] sm:text-xs font-semibold text-accent-foreground transition-all duration-200 hover:scale-105"
                    >
                      <Phone size={11} /> Call
                    </a>
                    <a href={WA_URL} target="_blank" rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 sm:py-2.5 bg-green-600 hover:bg-green-700 rounded-lg text-[11px] sm:text-xs font-semibold text-white transition-all duration-200 hover:scale-105"
                    >
                      <MessageCircle size={11} /> WhatsApp
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Pricing Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="bg-white border border-yellow-500/30 rounded-xl p-4 flex gap-3 mb-10 sm:mb-12 shadow-sm"
        >
          <Info size={18} className="text-yellow-500 flex-shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-foreground/70 leading-relaxed">
            <span className="text-yellow-600 font-semibold">Note: </span>
            Toll charges, parking fees and state border taxes are <strong className="text-foreground">not</strong> included and are to be borne by the customer. Maximum 300 km per day (12:00 AM to 11:59 AM) for outstation trips; extra km is charged additionally.
          </p>
        </motion.div>

        {/* Amenities */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="bg-white border border-border/60 rounded-2xl p-5 sm:p-6 md:p-8 shadow-sm"
        >
          <h3 className="text-foreground font-semibold text-lg sm:text-xl mb-5 sm:mb-6 text-center">
            Amenities Included with Every Trip
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {amenities.map((a, i) => {
              const Icon = a.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.05, duration: 0.3 }}
                  className="flex items-start gap-3 group"
                >
                  <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-accent/20 transition-colors">
                    <Icon size={10} className="text-accent" />
                  </div>
                  <p className="text-foreground/70 text-xs sm:text-sm leading-relaxed group-hover:text-foreground transition-colors">
                    {a.label}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Additional Info Cards */}
        {/* <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 mt-8 sm:mt-10"
        >
          {additionalInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <motion.div
                key={index}
                whileHover={{ y: -3, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.08)" }}
                className="bg-white border border-border/60 rounded-xl p-4 sm:p-5 text-center transition-all duration-300 shadow-sm"
              >
                <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-accent/10 border border-accent/20 mb-3">
                  <Icon size={18} className="text-accent" />
                </div>
                <h3 className="text-foreground font-semibold text-sm sm:text-base mb-1">{info.title}</h3>
                <p className="text-foreground/70 text-xs sm:text-sm">{info.description}</p>
              </motion.div>
            );
          })}
        </motion.div> */}
      </div>
    </section>
  );
};

export default Pricing;