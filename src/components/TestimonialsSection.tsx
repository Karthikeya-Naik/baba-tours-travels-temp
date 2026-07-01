import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: 'Rajesh Kumar',
    role: 'Corporate Manager',
    text: 'Excellent service for our company outings. The buses were clean, comfortable, and the drivers were very professional. Highly recommended!',
    stars: 5,
    initial: 'RK',
  },
  {
    name: 'Priya Sharma',
    role: 'Wedding Planner',
    text: 'Baba Tours made our wedding transportation seamless. All guests reached venues on time with comfortable AC buses. Outstanding coordination!',
    stars: 4.5,
    initial: 'PS',
  },
  {
    name: 'Dr. Venkatesh',
    role: 'School Principal',
    text: 'Safe and reliable service for our school trips. Parents trust us because we trust Baba Tours. Their safety standards are exceptional.',
    stars: 5,
    initial: 'DV',
  },
  {
    name: 'Anita Reddy',
    role: 'Tourist',
    text: 'Wonderful city tour experience! The driver was knowledgeable about all tourist spots and the vehicle was spotlessly clean. Great value for money.',
    stars: 4.5,
    initial: 'AR',
  },
  {
    name: 'Vikram Singh',
    role: 'Event Organizer',
    text: 'From small sedans to large buses, they have everything! Professional service and competitive pricing. Our go-to partner for all events.',
    stars: 5,
    initial: 'VS',
  },
  {
    name: 'Meera Patel',
    role: 'HR Manager',
    text: 'Punctual, professional, and pleasant experience every time. Their customer service is top-notch and drivers are courteous and helpful.',
    stars: 5,
    initial: 'MP',
  },
  {
    name: 'Suresh Reddy',
    role: 'Business Owner',
    text: 'Hired a 28 seater for our staff picnic. Bus was on time, clean, and driver was very professional. Will definitely book again.',
    stars: 5,
    initial: 'SR',
  },
  {
    name: 'Lakshmi Priya',
    role: 'Family Traveler',
    text: 'Took a tempo traveller for our family trip to Tirupati. Comfortable ride, good AC, and reasonable price. Highly recommend!',
    stars: 4.5,
    initial: 'LP',
  },
  {
    name: 'Ravi Teja',
    role: 'Event Coordinator',
    text: 'Good fleet of vehicles. Booked 2 buses for a wedding. Everything went smoothly. Keep up the good work.',
    stars: 4,
    initial: 'RT',
  },
];

const initColors = [
  'bg-red-100 text-red-600',
  'bg-blue-100 text-blue-600',
  'bg-green-100 text-green-600',
  'bg-purple-100 text-purple-600',
  'bg-amber-100 text-amber-600',
  'bg-pink-100 text-pink-600',
  'bg-indigo-100 text-indigo-600',
  'bg-teal-100 text-teal-600',
  'bg-orange-100 text-orange-600',
];

// Helper component to render stars with half-star support
const StarRating = ({ rating }: { rating: number }) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  const emptyStars = 5 - Math.ceil(rating);

  return (
    <div className="flex gap-0.5 sm:gap-1">
      {/* Full stars */}
      {Array.from({ length: fullStars }).map((_, i) => (
        <Star key={`full-${i}`} size={14} className="text-amber-400 fill-amber-400" />
      ))}
      
      {/* Half star */}
      {hasHalfStar && (
        <div className="relative">
          <Star size={14} className="text-amber-400" />
          <div className="absolute inset-0 overflow-hidden w-1/2">
            <Star size={14} className="text-amber-400 fill-amber-400" />
          </div>
        </div>
      )}
      
      {/* Empty stars */}
      {Array.from({ length: emptyStars }).map((_, i) => (
        <Star key={`empty-${i}`} size={14} className="text-gray-200" />
      ))}
    </div>
  );
};

const Testimonials = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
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
    <section id="testimonials" className="py-10 sm:py-16 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <p className="text-accent text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase mb-2 sm:mb-3">
            Client Stories
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl text-foreground font-bold mb-3 sm:mb-4">
            What Our <span className="text-accent">Clients Say</span>
          </h2>
          <div className="w-16 h-1 bg-accent rounded-full mx-auto mb-4" />
          <p className="text-foreground/80 text-sm sm:text-base max-w-lg mx-auto px-4">
            Trusted by thousands of happy travellers across Hyderabad and beyond.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                y: -5,
                boxShadow: "0 20px 40px -12px rgba(0,0,0,0.1)",
                transition: { duration: 0.2 }
              }}
              className="group bg-white border border-border/60 hover:border-accent/40 rounded-2xl p-5 sm:p-6 flex flex-col h-full transition-all duration-300 shadow-sm hover:shadow-lg relative overflow-hidden"
            >
              {/* Top gradient line */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-accent to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Decorative quote in background */}
              <div className="absolute -right-4 -top-4 text-7xl text-accent/5 group-hover:text-accent/10 transition-colors duration-300 font-serif">
                "
              </div>

              {/* Quote icon */}
              <div className="mb-3 relative z-10">
                <Quote size={20} className="text-accent/20 group-hover:text-accent/40 transition-colors duration-300" />
              </div>

              {/* Stars */}
              <div className="mb-3 sm:mb-4 relative z-10">
                <StarRating rating={review.stars} />
              </div>

              {/* Review text */}
              <p className="text-foreground/70 text-xs sm:text-sm leading-relaxed flex-1 mb-5 sm:mb-6 italic relative z-10">
                "{review.text}"
              </p>

              {/* User info */}
              <div className="flex items-center gap-3 pt-3 border-t border-border/40 relative z-10">
                <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold flex-shrink-0 ${initColors[index % initColors.length]}`}>
                  {review.initial}
                </div>
                <div>
                  <p className="text-foreground text-sm sm:text-base font-semibold group-hover:text-accent transition-colors duration-300">
                    {review.name}
                  </p>
                  <p className="text-muted-foreground/70 text-[10px] sm:text-xs">
                    {review.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Simple CTA - Like initial version */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 sm:mt-12 text-center"
        >
          <p className="text-foreground/70 text-xs sm:text-sm">Had a great experience?</p>
          <a
            href="tel:+919396484899"
            className="inline-flex items-center gap-2 mt-2 sm:mt-3 text-accent hover:text-accent/80 font-medium text-xs sm:text-sm transition-colors group"
          >
            Tell your friends or call us for your next trip
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;