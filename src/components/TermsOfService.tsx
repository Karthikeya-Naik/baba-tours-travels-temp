import { motion } from "framer-motion";
import { 
  FileText, CheckCircle, AlertCircle, Clock, 
  Users, Phone, Mail, MapPin, ChevronRight, 
  Shield, DollarSign, Truck, Calendar, MessageCircle,
  BookOpen, Scale, Lock
} from 'lucide-react';

const TermsOfService = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const sections = [
    {
      icon: BookOpen,
      title: 'Acceptance of Terms',
      content: `By using the services of Baba Tours and Travels, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.

        We reserve the right to update or modify these terms at any time without prior notice. Your continued use of our services constitutes acceptance of the updated terms.`
    },
    {
      icon: Truck,
      title: 'Booking & Reservations',
      content: `• All bookings are subject to vehicle availability
        • Bookings can be made via phone, WhatsApp, email, or through our website
        • A booking is confirmed only after we have received all necessary details and confirmation
        • We reserve the right to refuse or cancel any booking at our discretion
        • Special requests (AC/Non-AC, specific vehicle type) are subject to availability`
    },
    {
      icon: DollarSign,
      title: 'Pricing & Payments',
      content: `• Pricing is calculated per kilometer based on the route and vehicle type
        • Fuel charges are included in the per-km rate
        • Toll charges, parking fees, and state border taxes are not included and must be borne by the customer
        • For outstation trips, maximum 300 km per day is included (12 AM to 11:59 AM)
        • Extra kilometers beyond the daily limit are charged additionally
        • Payment must be made as agreed upon at the time of booking`
    },
    {
      icon: Clock,
      title: 'Cancellation & Refund Policy',
      content: `• Cancellations must be communicated at least 24 hours before the scheduled pickup time
        • Cancellations made within 24 hours of pickup may be subject to a cancellation fee
        • No-shows will be charged the full booking amount
        • Refunds, if applicable, will be processed within 7-10 business days
        • In case of vehicle breakdown or unforeseen circumstances, we will provide an alternative vehicle if available`
    },
    {
      icon: Shield,
      title: 'Customer Responsibilities',
      content: `• Customers must provide accurate information while making a booking
        • Customers are responsible for the behavior of all passengers
        • Any damage to the vehicle caused by passengers will be charged to the customer
        • Customers must ensure they have valid identification when required
        • Smoking, alcohol, or any illegal substances are strictly prohibited inside the vehicle`
    },
    {
      icon: Users,
      title: 'Passenger Safety',
      content: `• All our drivers are experienced and verified
        • Vehicles are regularly serviced and maintained
        • Seatbelts must be worn by all passengers at all times
        • Maximum seating capacity must not be exceeded
        • Children must be accompanied by adults
        • In case of emergency, follow the driver's instructions`
    },
    {
      icon: Scale,
      title: 'Liability & Disclaimer',
      content: `• Baba Tours and Travels is not liable for any loss, damage, or injury caused during the journey
        • We are not responsible for any delays caused by traffic, weather, or other unforeseen circumstances
        • We reserve the right to change routes or vehicles if necessary
        • Customers are advised to carry their own insurance for personal belongings
        • We are not responsible for items left behind in the vehicle`
    },
    {
      icon: Lock,
      title: 'Privacy & Data Protection',
      content: `• Your personal information is collected and used in accordance with our Privacy Policy
        • We do not share your information with third parties without your consent
        • You have the right to access, modify, or delete your personal data
        • For more details, please refer to our Privacy Policy page`
    },
    {
      icon: Mail,
      title: 'Contact Us',
      content: (
        <div className="space-y-2">
          <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">
            If you have any questions about these Terms of Service, please contact us:
          </p>
          <div className="space-y-2 mt-3">
            <div className="flex items-center gap-3 text-foreground/70 text-sm">
              <Mail size={16} className="text-accent flex-shrink-0" />
              <span>Email: <a href="mailto:Pasha2266@gmail.com" className="text-accent">Pasha2266@gmail.com</a></span>
            </div>
            <div className="flex items-center gap-3 text-foreground/70 text-sm">
              <Phone size={16} className="text-accent flex-shrink-0" />
              <span>Phone: <a href="tel:+919396484899" className="text-accent">+91 93964 84899</a></span>
            </div>
            <div className="flex items-center gap-3 text-foreground/70 text-sm">
              <MessageCircle size={16} className="text-green-500 flex-shrink-0" />
              <span>WhatsApp: <a href="https://wa.me/918125606446" target="_blank" rel="noopener noreferrer" className="text-green-500">+91 81256 06446</a></span>
            </div>
            <div className="flex items-center gap-3 text-foreground/70 text-sm">
              <MapPin size={16} className="text-accent flex-shrink-0" />
              <span>Address: Vanasthalipuram, Hyderabad, Telangana</span>
            </div>
          </div>
          <p className="text-foreground/70 text-sm sm:text-base leading-relaxed mt-3">
            We will respond to your inquiry as soon as possible.
          </p>
        </div>
      )
    }
  ];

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
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="min-h-screen py-16 sm:py-24 bg-gradient-to-b from-background to-muted/20 relative overflow-hidden pt-28 sm:pt-32">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h1 className="text-3xl sm:text-4xl lg:text-5xl text-foreground font-bold mb-3">
            Terms of <span className="text-accent">Service</span>
          </h1>
          <div className="w-16 h-1 bg-accent rounded-full mx-auto mb-4" />
          <p className="text-foreground/70 text-sm sm:text-base max-w-2xl mx-auto">
            Please read these terms carefully before using our services.
          </p>
          <p className="text-foreground/50 text-xs mt-2">
            Last updated: {new Date().toLocaleDateString('en-US', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </motion.div>

        {/* Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {/* Introduction */}
          <motion.div
            variants={itemVariants}
            className="bg-white border border-border/60 rounded-2xl p-6 sm:p-8 shadow-sm"
          >
            <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">
              Welcome to <span className="text-accent font-semibold">Baba Tours and Travels</span>. 
              By using our services, you agree to comply with and be bound by the following terms and conditions. 
              Please read these Terms of Service carefully before booking our services.
            </p>
          </motion.div>

          {/* Sections */}
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ 
                  boxShadow: "0 10px 30px -10px rgba(0,0,0,0.08)",
                  transition: { duration: 0.2 }
                }}
                className="bg-white border border-border/60 rounded-2xl p-6 sm:p-8 shadow-sm transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon size={20} className="text-accent" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="text-foreground font-semibold text-lg sm:text-xl mb-3">
                      {section.title}
                    </h2>
                    <div className="text-foreground/70 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                      {section.content}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}

          {/* Bottom CTA */}
          <motion.div
            variants={itemVariants}
            className="bg-accent/5 border border-accent/20 rounded-2xl p-6 sm:p-8 text-center"
          >
            <h3 className="text-foreground font-semibold text-lg mb-2">
              Need Clarification?
            </h3>
            <p className="text-muted-foreground/70 text-sm mb-4">
              If you have any questions about our Terms of Service, we're here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="tel:+919396484899"
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-accent hover:bg-accent/90 rounded-xl text-accent-foreground font-semibold text-sm transition-all duration-300 hover:scale-105"
              >
                <Phone size={16} />
                Call Us
              </a>
              <a
                href="mailto:Pasha2266@gmail.com"
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-white border border-border/60 hover:border-accent/40 rounded-xl text-foreground font-semibold text-sm transition-all duration-300 hover:scale-105"
              >
                <Mail size={16} />
                Email Us
              </a>
              <a
                href="/"
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-white border border-border/60 hover:border-accent/40 rounded-xl text-foreground font-semibold text-sm transition-all duration-300 hover:scale-105"
              >
                Back to Home
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Back to Top */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 w-12 h-12 bg-accent hover:bg-accent/90 rounded-full shadow-lg flex items-center justify-center text-accent-foreground transition-all duration-300 hover:scale-110 hover:shadow-xl"
        >
          <ChevronRight size={20} className="rotate-[-90deg]" />
        </motion.button>
      </div>
    </section>
  );
};

export default TermsOfService;