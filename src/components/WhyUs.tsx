// import { motion } from "framer-motion";
// import { ShieldCheck, Clock, Fuel, Users, MapPin, Headphones, Award, ThumbsUp } from 'lucide-react';

// const reasons = [
//   {
//     icon: ShieldCheck,
//     title: 'Safety First',
//     desc: 'Well-maintained vehicles with regular servicing. Experienced, verified drivers committed to your safety.',
//     color: 'from-red-500/20 to-red-500/5',
//     borderColor: 'hover:border-red-500/40',
//     iconColor: 'text-red-500',
//   },
//   {
//     icon: Clock,
//     title: 'Always On Time',
//     desc: 'We understand the value of your time. Punctual pickups and drop-offs for every booking, guaranteed.',
//     color: 'from-blue-500/20 to-blue-500/5',
//     borderColor: 'hover:border-blue-500/40',
//     iconColor: 'text-blue-500',
//   },
//   {
//     icon: Fuel,
//     title: 'Fuel Inclusive',
//     desc: 'No hidden fuel costs. All per-km pricing includes fuel - you only pay toll and parking separately.',
//     color: 'from-green-500/20 to-green-500/5',
//     borderColor: 'hover:border-green-500/40',
//     iconColor: 'text-green-500',
//   },
//   {
//     icon: Users,
//     title: 'Any Group Size',
//     desc: 'From 12-seater Tempo to 50-seater luxury bus, we have the perfect vehicle for your group size.',
//     color: 'from-purple-500/20 to-purple-500/5',
//     borderColor: 'hover:border-purple-500/40',
//     iconColor: 'text-purple-500',
//   },
//   {
//     icon: MapPin,
//     title: 'Any Destination',
//     desc: 'City rides, outstation trips, Hyderabad to Vijayawada, Tirupati and beyond - any route, any time.',
//     color: 'from-orange-500/20 to-orange-500/5',
//     borderColor: 'hover:border-orange-500/40',
//     iconColor: 'text-orange-500',
//   },
//   {
//     icon: Headphones,
//     title: 'Responsive Support',
//     desc: 'Call or WhatsApp any time. Our team responds fast and ensures your trip is planned perfectly.',
//     color: 'from-teal-500/20 to-teal-500/5',
//     borderColor: 'hover:border-teal-500/40',
//     iconColor: 'text-teal-500',
//   },
// ];

// const WhyUs = () => {
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.1,
//         delayChildren: 0.3,
//       },
//     },
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, y: 30 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { 
//         duration: 0.5
//       },
//     },
//   };

//   const leftVariants = {
//     hidden: { opacity: 0, x: -50 },
//     visible: {
//       opacity: 1,
//       x: 0,
//       transition: { duration: 0.6 },
//     },
//   };

//   return (
//     <section id="why-us" className="pt-10 pb-10 sm:pt-16 sm:pb-16 relative overflow-hidden bg-gradient-to-b from-background to-muted/20">
//       {/* Background Pattern */}
//       <div className="absolute inset-0 opacity-5 pointer-events-none">
//         <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full blur-3xl"></div>
//         <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
//       </div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//         <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
//           {/* Left text */}
//           <motion.div
//             variants={leftVariants}
//             initial="hidden"
//             animate="visible"
//             className="lg:w-80 flex-shrink-0 sticky top-24"
//           >
//             {/* Badge */}
//             <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 rounded-full px-3 py-1 mb-4">
//               <Award size={12} className="text-accent" />
//               <span className="text-accent text-[10px] font-semibold tracking-wider uppercase">Trusted Since Years</span>
//             </div>

//             <p className="text-accent text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase mb-2 sm:mb-3">
//               Why Choose Us
//             </p>
//             <h2 className="text-2xl sm:text-3xl lg:text-4xl text-foreground font-bold mb-3 sm:mb-4">
//               The Baba Tours <br />
//               <span className="text-accent relative">
//                 Difference
//                 <svg className="absolute -bottom-1 left-0 w-full h-2" viewBox="0 0 100 8" fill="none">
//                   <path d="M0 4 L100 4" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" className="text-accent/30"/>
//                 </svg>
//               </span>
//             </h2>
            
//             <div className="w-16 h-1 bg-gradient-to-r from-accent to-accent/20 rounded-full mb-4" />
            
//             <p className="text-foreground/80 text-sm sm:text-base leading-relaxed mb-5 sm:mb-6">
//               Hyderabad locals have trusted us for years for school trips, weddings, corporate events and outstation travel. Here's why.
//             </p>

//             <div className="space-y-3 bg-gradient-to-br from-muted/30 to-muted/50 border border-border/60 rounded-2xl p-4 sm:p-5">
//               <div className="flex items-center gap-3 text-xs sm:text-sm text-foreground/80">
//                 <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
//                   <ThumbsUp size={12} className="text-accent" />
//                 </div>
//                 <span>Based in Vanasthalipuram, Hyderabad</span>
//               </div>
//               <div className="flex items-center gap-3 text-xs sm:text-sm text-foreground/80">
//                 <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
//                   <ThumbsUp size={12} className="text-accent" />
//                 </div>
//                 <span>Managed by Mr. Pasha - personally oversees every booking</span>
//               </div>
//               <div className="flex items-center gap-3 text-xs sm:text-sm text-foreground/80">
//                 <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
//                   <ThumbsUp size={12} className="text-accent" />
//                 </div>
//                 <span>AC & Non-AC fleet for every budget</span>
//               </div>
//             </div>
//           </motion.div>

//           {/* Right grid */}
//           <motion.div
//             variants={containerVariants}
//             initial="hidden"
//             animate="visible"
//             className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5"
//           >
//             {reasons.map((r, i) => {
//               const Icon = r.icon;
//               return (
//                 <motion.div
//                   key={i}
//                   variants={itemVariants}
//                   whileHover={{ 
//                     y: -5,
//                     boxShadow: "0 20px 40px -12px rgba(0,0,0,0.15)",
//                     transition: { duration: 0.2 }
//                   }}
//                   className={`group flex gap-3 sm:gap-4 bg-gradient-to-br ${r.color} border border-border/60 ${r.borderColor} rounded-2xl p-4 sm:p-5 transition-all duration-300 shadow-sm hover:shadow-lg cursor-default`}
//                 >
//                   <motion.div 
//                     whileHover={{ rotate: 15, scale: 1.15 }}
//                     className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br ${r.color} border border-accent/10 flex items-center justify-center flex-shrink-0 transition-all duration-300`}
//                   >
//                     <Icon size={18} className={`${r.iconColor} sm:text-[20px]`} />
//                   </motion.div>
//                   <div>
//                     <h3 className="text-foreground font-semibold text-sm sm:text-base mb-1 group-hover:text-accent transition-colors duration-300">
//                       {r.title}
//                     </h3>
//                     <p className="text-foreground/60 text-xs sm:text-sm leading-relaxed">
//                       {r.desc}
//                     </p>
//                   </div>
//                 </motion.div>
//               );
//             })}
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default WhyUs;














import { motion } from "framer-motion";
import { 
  ShieldCheck, Clock, Fuel, Users, MapPin, Headphones,
  Award, ThumbsUp
} from 'lucide-react';

const reasons = [
  {
    icon: ShieldCheck,
    title: 'Safety First',
    desc: 'Well-maintained vehicles with regular servicing. Experienced, verified drivers committed to your safety.',
    color: 'from-red-500',
    bgColor: 'bg-red-50',
    borderColor: 'hover:border-red-500/40',
    iconColor: 'text-red-500',
    cardBg: 'bg-white',
    delay: 0.1,
  },
  {
    icon: Clock,
    title: 'Always On Time',
    desc: 'We understand the value of your time. Punctual pickups and drop-offs for every booking, guaranteed.',
    color: 'from-blue-500',
    bgColor: 'bg-blue-50',
    borderColor: 'hover:border-blue-500/40',
    iconColor: 'text-blue-500',
    cardBg: 'bg-white',
    delay: 0.15,
  },
  {
    icon: Fuel,
    title: 'Fuel Inclusive',
    desc: 'No hidden fuel costs. All per-km pricing includes fuel - you only pay toll and parking separately.',
    color: 'from-green-500',
    bgColor: 'bg-green-50',
    borderColor: 'hover:border-green-500/40',
    iconColor: 'text-green-500',
    cardBg: 'bg-white',
    delay: 0.2,
  },
  {
    icon: Users,
    title: 'Any Group Size',
    desc: 'From 12-seater Tempo to 50-seater luxury bus, we have the perfect vehicle for your group size.',
    color: 'from-purple-500',
    bgColor: 'bg-purple-50',
    borderColor: 'hover:border-purple-500/40',
    iconColor: 'text-purple-500',
    cardBg: 'bg-white',
    delay: 0.25,
  },
  {
    icon: MapPin,
    title: 'Any Destination',
    desc: 'City rides, outstation trips, Hyderabad to Vijayawada, Tirupati and beyond - any route, any time.',
    color: 'from-orange-500',
    bgColor: 'bg-orange-50',
    borderColor: 'hover:border-orange-500/40',
    iconColor: 'text-orange-500',
    cardBg: 'bg-white',
    delay: 0.3,
  },
  {
    icon: Headphones,
    title: 'Responsive Support',
    desc: 'Call or WhatsApp any time. Our team responds fast and ensures your trip is planned perfectly.',
    color: 'from-teal-500',
    bgColor: 'bg-teal-50',
    borderColor: 'hover:border-teal-500/40',
    iconColor: 'text-teal-500',
    cardBg: 'bg-white',
    delay: 0.35,
  },
];

const WhyUs = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { 
        duration: 0.5,
      },
    },
  };

  const leftVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="why-us" className="py-10 sm:py-16 relative overflow-hidden bg-gradient-to-b from-background to-muted/20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Left text - No sticky on mobile */}
          <motion.div
            variants={leftVariants}
            initial="hidden"
            animate="visible"
            className="lg:w-80 flex-shrink-0 lg:sticky lg:top-24"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 rounded-full px-3 py-1 mb-4">
              <Award size={12} className="text-accent" />
              <span className="text-accent text-[10px] font-semibold tracking-wider uppercase">Trusted Since Years</span>
            </div>

            <p className="text-accent text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase mb-2 sm:mb-3">
              Why Choose Us
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl text-foreground font-bold mb-3 sm:mb-4">
              The Baba Tours <br />
              <span className="text-accent">
                Difference
              </span>
            </h2>
            
            <div className="w-16 h-1 bg-gradient-to-r from-accent to-accent/20 rounded-full mb-4" />
            
            <p className="text-foreground/80 text-sm sm:text-base leading-relaxed mb-5 sm:mb-6">
              Hyderabad locals have trusted us for years for school trips, weddings, corporate events and outstation travel. Here's why.
            </p>

            {/* Trust Badges */}
            <div className="space-y-3 bg-white border border-border/60 rounded-2xl p-4 sm:p-5 shadow-sm">
              <div className="flex items-center gap-3 text-xs sm:text-sm text-foreground/80">
                <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <ThumbsUp size={12} className="text-accent" />
                </div>
                <span>Based in Vanasthalipuram, Hyderabad</span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-foreground/80">
                <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <ThumbsUp size={12} className="text-accent" />
                </div>
                <span>Managed by Mr. Pasha - personally oversees every booking</span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-foreground/80">
                <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <ThumbsUp size={12} className="text-accent" />
                </div>
                <span>AC & Non-AC fleet for every budget</span>
              </div>
            </div>
          </motion.div>

          {/* Right grid - 6 cards with proper sizing */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5"
          >
            {reasons.map((r, i) => {
              const Icon = r.icon;
              return (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  whileHover={{ 
                    y: -5,
                    boxShadow: "0 20px 40px -12px rgba(0,0,0,0.15)",
                    transition: { duration: 0.2 }
                  }}
                  className={`group flex flex-col sm:flex-row gap-3 sm:gap-4 ${r.cardBg} border border-border/60 ${r.borderColor} rounded-2xl p-4 sm:p-5 transition-all duration-300 shadow-sm hover:shadow-lg cursor-default relative overflow-hidden h-full`}
                >
                  {/* Glow effect on hover */}
                  <div className={`absolute -right-20 -top-20 w-40 h-40 ${r.bgColor} rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  
                  {/* Top gradient line */}
                  <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${r.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                  <motion.div 
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br ${r.bgColor} border border-accent/10 flex items-center justify-center flex-shrink-0 transition-all duration-300 shadow-sm group-hover:shadow-md relative z-10 self-start sm:self-auto`}
                  >
                    <Icon size={18} className={`${r.iconColor} sm:text-[20px]`} />
                  </motion.div>
                  
                  <div className="relative z-10 flex-1 min-w-0">
                    <h3 className="text-foreground font-semibold text-sm sm:text-base mb-1 group-hover:text-accent transition-colors duration-300">
                      {r.title}
                    </h3>
                    <p className="text-foreground/60 text-xs sm:text-sm leading-relaxed break-words">
                      {r.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;