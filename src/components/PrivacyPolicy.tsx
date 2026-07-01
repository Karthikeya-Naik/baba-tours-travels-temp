import { motion } from "framer-motion";
import { 
  Shield, Lock, Eye, FileText, Users, 
  Mail, Phone, MapPin, ChevronRight, Sparkles,
  MessageCircle
} from 'lucide-react';

const PrivacyPolicy = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const sections = [
    {
      icon: Shield,
      title: 'Information We Collect',
      content: `We collect information you provide directly to us, such as when you:
        • Make a booking or enquiry
        • Contact us via phone, email, or WhatsApp
        • Subscribe to our services
        • Fill out forms on our website
        
        This may include your name, phone number, email address, travel details, and any other information you choose to provide.`
    },
    {
      icon: Lock,
      title: 'How We Use Your Information',
      content: `We use the information we collect to:
        • Process your bookings and enquiries
        • Communicate with you about your trips
        • Provide customer support
        • Improve our services
        • Send you important updates about your bookings
        
        We do not sell, trade, or rent your personal information to third parties.`
    },
    {
      icon: Eye,
      title: 'Information Security',
      content: `We take reasonable measures to protect your personal information from unauthorized access, disclosure, alteration, or destruction. We use:
        • Secure data storage systems
        • Access controls and authentication
        • Regular security reviews
        
        While we strive to protect your data, no method of transmission over the internet is 100% secure.`
    },
    {
      icon: Users,
      title: 'Sharing Your Information',
      content: `We may share your information:
        • With our drivers and operational staff to fulfill your booking
        • When required by law or to protect our rights
        • With your consent
        
        We do not share your information with third parties for marketing purposes.`
    },
    {
      icon: FileText,
      title: 'Your Rights',
      content: `You have the right to:
        • Access the personal information we hold about you
        • Request correction of inaccurate information
        • Request deletion of your information
        • Withdraw consent at any time
        
        To exercise these rights, please contact us at Pasha2266@gmail.com`
    },
    {
      icon: Mail,
      title: 'Contact Us',
      content: (
        <div className="space-y-2">
          <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">
            If you have any questions about this Privacy Policy or our data practices, please contact us:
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
      transition: { duration: 0.5},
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
            Privacy <span className="text-accent">Policy</span>
          </h1>
          <div className="w-16 h-1 bg-accent rounded-full mx-auto mb-4" />
          <p className="text-foreground/70 text-sm sm:text-base max-w-2xl mx-auto">
            Your privacy matters to us. Learn how we collect, use, and protect your information.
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
              At <span className="text-accent font-semibold">Baba Tours and Travels</span>, we are committed to protecting your privacy. 
              This Privacy Policy explains how we collect, use, and safeguard your personal information 
              when you use our services.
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
              Have Questions About Your Privacy?
            </h3>
            <p className="text-muted-foreground/70 text-sm mb-4">
              We're here to help. Contact us anytime for privacy-related concerns.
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

export default PrivacyPolicy;