import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Phone, MessageCircle, MapPin, CheckCircle, Clock } from "lucide-react";

const WA_URL = `https://wa.me/918125606446?text=Hi%20Baba%20Tours%2C%20I%20want%20to%20enquire%20about%20vehicle%20hire.`;

const ContactPage = () => {
  const [form, setForm] = useState({ 
    name: '', 
    phone: '', 
    passengers: '', 
    message: '' 
  });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleWhatsApp = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    
    const msg = encodeURIComponent(
      `Hi Baba Tours! I want to book a vehicle.\n\nName: ${form.name}\nPhone: ${form.phone}\nPassengers: ${form.passengers || 'Not specified'}\nMessage: ${form.message || 'Please contact me with available options.'}`
    );
    window.open(`https://wa.me/918125606446?text=${msg}`, '_blank');
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="pt-10 pb-16 sm:pt-12 sm:pb-16 bg-gradient-to-b from-background to-muted/20">
      {/* Success Popup */}
      <AnimatePresence>
        {sent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.5, opacity: 0, y: 50 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 25
              }}
              className="bg-background border border-border/60 rounded-2xl p-8 max-w-md w-full text-center shadow-2xl"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="mx-auto w-16 h-16 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center mb-4"
              >
                <CheckCircle className="w-8 h-8 text-green-600" />
              </motion.div>
              
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-2xl font-bold text-foreground mb-2"
              >
                WhatsApp Opened!
              </motion.h3>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-foreground mb-6"
              >
                Your message has been prepared. Send it in WhatsApp to connect with us.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <button
                  onClick={() => setSent(false)}
                  className="px-6 py-2.5 bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg"
                >
                  Continue
                </button>
              </motion.div>
              
              <motion.div
                className="mt-6 h-1 bg-gray-200 rounded-full overflow-hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <motion.div
                  className="h-full bg-accent rounded-full"
                  initial={{ width: "100%" }}
                  animate={{ width: "0%" }}
                  transition={{ duration: 4, ease: "linear" }}
                />
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <motion.p
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-accent text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase mb-3"
          >
            Get in Touch
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-3xl sm:text-4xl lg:text-5xl text-foreground font-bold mb-4"
          >
            Book Your <span className="text-accent">Trip</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "80px" }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="h-1 bg-accent rounded-full mx-auto mb-4"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-foreground text-sm sm:text-base max-w-2xl mx-auto px-4"
          >
            Tell us your route, date and group size - we'll get back to you with the best option and price instantly.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-10">
          {/* Left: Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2 space-y-4 sm:space-y-5"
          >
            {/* Call */}
            <motion.a
              whileHover={{ x: 10, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="tel:+919396484899"
              className="group flex items-start gap-3 sm:gap-4 bg-gradient-to-br from-muted/30 to-muted/50 border border-border/60 hover:border-accent/40 rounded-2xl p-4 sm:p-5 transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <Phone size={18} className="text-accent sm:text-[20px]" />
              </div>
              <div>
                <p className="text-foreground text-xs sm:text-sm mb-0.5 sm:mb-1">Call us directly</p>
                <p className="text-foreground font-bold text-base sm:text-lg">+91 93964 84899</p>
                <p className="text-foreground/70 text-[10px] sm:text-xs mt-0.5 sm:mt-1">Tap to call instantly</p>
              </div>
            </motion.a>

            {/* WhatsApp */}
            <motion.a
              whileHover={{ x: 10, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href={WA_URL} 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex items-start gap-3 sm:gap-4 bg-gradient-to-br from-muted/30 to-muted/50 border border-border/60 hover:border-green-500/40 rounded-2xl p-4 sm:p-5 transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-green-100 to-green-200 border border-green-200 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <MessageCircle size={18} className="text-green-600 sm:text-[20px]" />
              </div>
              <div>
                <p className="text-foreground text-xs sm:text-sm mb-0.5 sm:mb-1">WhatsApp</p>
                <p className="text-foreground font-bold text-base sm:text-lg">+91 81256 06446</p>
                <p className="text-foreground/70 text-[10px] sm:text-xs mt-0.5 sm:mt-1">Message us on WhatsApp</p>
              </div>
            </motion.a>

            {/* Location */}
            <motion.div
              whileHover={{ x: 10, scale: 1.02 }}
              className="flex items-start gap-3 sm:gap-4 bg-gradient-to-br from-muted/30 to-muted/50 border border-border/60 rounded-2xl p-4 sm:p-5 transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 flex items-center justify-center flex-shrink-0">
                <MapPin size={18} className="text-blue-600 sm:text-[20px]" />
              </div>
              <div>
                <p className="text-foreground text-xs sm:text-sm mb-0.5 sm:mb-1">Our Location</p>
                <p className="text-foreground font-semibold text-sm sm:text-base">Vanasthalipuram</p>
                <p className="text-foreground/70 text-xs sm:text-sm">Hyderabad, Telangana</p>
              </div>
            </motion.div>

            {/* Availability */}
            <motion.div
              whileHover={{ x: 10, scale: 1.02 }}
              className="bg-gradient-to-br from-muted/30 to-muted/50 border border-border/60 rounded-2xl p-4 sm:p-5 transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <div className="flex items-center gap-2 mb-3">
                <Clock size={16} className="text-accent" />
                <p className="text-foreground text-xs sm:text-sm font-medium">Availability</p>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs sm:text-sm">
                  <span className="text-foreground">Mon - Sun</span>
                  <span className="text-foreground font-medium">6:00 AM - 10:00 PM</span>
                </div>
                <div className="flex justify-between text-xs sm:text-sm">
                  <span className="text-foreground">WhatsApp</span>
                  <span className="text-green-600 font-medium">24/7 Messages</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-3 bg-gradient-to-br from-muted/20 to-muted/30 border border-border/60 rounded-2xl p-5 sm:p-6 md:p-8 shadow-lg backdrop-blur-sm"
          >
            <h3 className="text-foreground text-lg sm:text-xl font-semibold mb-4 sm:mb-6 flex items-center gap-2">
              <span className="w-1 h-6 bg-accent rounded-full"></span>
              Send Enquiry via WhatsApp
            </h3>

            {sent ? (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center justify-center py-8 sm:py-12 gap-3 sm:gap-4"
              >
                <CheckCircle size={40} className="text-green-600 sm:text-[48px]" />
                <p className="text-foreground font-semibold text-base sm:text-lg">WhatsApp opened!</p>
                <p className="text-foreground text-xs sm:text-sm text-center">Your message has been prepared. Send it in WhatsApp to connect with us.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleWhatsApp} className="space-y-3 sm:space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="block text-foreground/80 text-xs sm:text-sm mb-1 sm:mb-1.5 font-medium">Your Name *</label>
                    <input
                      type="text" 
                      name="name" 
                      value={form.name} 
                      onChange={handleChange} 
                      required
                      placeholder="Full name"
                      className="w-full bg-background/80 border border-input/60 rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-transparent transition-all duration-300 text-xs sm:text-sm shadow-sm hover:shadow-md"
                    />
                  </div>
                  <div>
                    <label className="block text-foreground/80 text-xs sm:text-sm mb-1 sm:mb-1.5 font-medium">Phone Number *</label>
                    <input
                      type="tel" 
                      name="phone" 
                      value={form.phone} 
                      onChange={handleChange} 
                      required
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full bg-background/80 border border-input/60 rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-transparent transition-all duration-300 text-xs sm:text-sm shadow-sm hover:shadow-md"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-foreground/80 text-xs sm:text-sm mb-1 sm:mb-1.5 font-medium">Number of Passengers</label>
                  <select 
                    name="passengers" 
                    value={form.passengers} 
                    onChange={handleChange}
                    className="w-full bg-background/80 border border-input/60 rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-transparent transition-all duration-300 text-xs sm:text-sm shadow-sm hover:shadow-md"
                  >
                    <option value="">Select passengers</option>
                    <option value="7-12">7 - 12 (Tempo Traveller)</option>
                    <option value="13-22">13 - 22 (Mini Bus)</option>
                    <option value="23-28">23 - 28 (Mini Bus)</option>
                    <option value="29-40">29 - 40 (Large Bus)</option>
                    <option value="41-50">41 - 50 (Large Bus)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-foreground/80 text-xs sm:text-sm mb-1 sm:mb-1.5 font-medium">Trip Details</label>
                  <textarea
                    name="message" 
                    value={form.message} 
                    onChange={handleChange} 
                    rows={4}
                    placeholder="Where from, where to, date, occasion..."
                    className="w-full bg-background/80 border border-input/60 rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-transparent transition-all duration-300 text-xs sm:text-sm resize-none shadow-sm hover:shadow-md"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3 sm:py-4 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 rounded-xl text-white font-semibold text-sm sm:text-base transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  <MessageCircle size={16} className="sm:text-[18px]" />
                  Send via WhatsApp
                </motion.button>
                <p className="text-center text-[10px] sm:text-xs text-foreground/80">
                  This opens WhatsApp with your details pre-filled. Just hit Send!
                </p>
              </form>
            )}
          </motion.div>
        </div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-8 sm:mt-10 rounded-2xl overflow-hidden border border-border/60 shadow-lg h-56 sm:h-72 hover:shadow-xl transition-all duration-300"
        >
          <iframe
            title="Baba Tours and Travels Location - Vanasthalipuram Hyderabad"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3808.0!2d78.5339!3d17.3616!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zVmFuYXN0aGFsaXB1cmFtLCBIeWRlcmFiYWQ!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
            className="w-full h-full border-0 grayscale invert opacity-80"
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default ContactPage;