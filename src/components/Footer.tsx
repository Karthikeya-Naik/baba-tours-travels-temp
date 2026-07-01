import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, MessageCircle } from "lucide-react";
import logo from '../assets/baba.png';
import { Link } from "react-router-dom";

const WA_URL = `https://wa.me/918125606446?text=Hi%20Baba%20Tours%2C%20I%20want%20to%20enquire%20about%20vehicle%20hire.`;

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#fleet", label: "Fleet" },
  { href: "#pricing", label: "Pricing" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

const services = [
  "City Sightseeing",
  "School Field Trips",
  "Wedding & Events",
  "Corporate Travel",
  "Outstation Trips",
  "Airport Transfers",
];

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
];

const navClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
  e.preventDefault();
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-primary-foreground relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-accent rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-secondary rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <div className="mb-4">
                <img src={logo} alt="Baba Tours Logo" className="h-10 sm:h-12 md:h-14 w-auto object-contain" />
              </div>
              <p className="text-primary-foreground/80 mb-6 leading-relaxed text-sm">
                Hyderabad's trusted bus, tempo hire service. From 12 to 50 seats - for every journey, every occasion.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-primary-foreground/90 text-sm">
                    Vanasthalipuram, Hyderabad, Telangana
                  </span>
                </div>
                <a href="tel:+919396484899" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
                  <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-primary-foreground/90 text-sm">+91 93964 84899</span>
                </a>
                <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
                  <MessageCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-primary-foreground/90 text-sm">+91 81256 06446 (WhatsApp)</span>
                </a>
                <a href="mailto:Pasha2266@gmail.com" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
                  <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-primary-foreground/90 text-sm">Pasha2266@gmail.com</span>
                </a>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="text-xl font-semibold mb-6 text-accent">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => navClick(e, link.href)}
                      className="text-primary-foreground/80 hover:text-accent transition-colors duration-300 hover:translate-x-1 inline-block text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="text-xl font-semibold mb-6 text-accent">
                Our Services
              </h4>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <li key={index}>
                    <span className="text-primary-foreground/80 text-sm">
                      {service}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h4 className="text-xl font-semibold mb-6 text-accent">
                Book Now
              </h4>
              <p className="text-primary-foreground/80 text-sm mb-6">
                Ready to travel? Contact us for an instant quote and availability.
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href="tel:+919396484899"
                  className="flex items-center justify-center gap-2 py-3 bg-accent hover:bg-accent/90 rounded-xl text-white font-semibold text-sm transition-all duration-300 hover:scale-105"
                >
                  <Phone size={18} />
                  Call - 93964 84899
                </a>
                <a
                  href={WA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 bg-[#1EAB5E] hover:bg-[#1DA851] rounded-xl text-white font-semibold text-sm transition-all duration-300 hover:scale-105"
                >
                  <MessageCircle size={18} />
                  WhatsApp Us
                </a>
              </div>
            </motion.div>
          </div>

          {/* Social Media Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-12 pt-8 border-t border-primary-foreground/20"
          >
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div>
                <h4 className="text-lg font-semibold mb-2 text-accent">
                  Follow Us
                </h4>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      aria-label={social.label}
                      className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300 group"
                    >
                      <social.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="text-center md:text-right">
                <p className="text-primary-foreground/80">
                  Managed by{" "}
                  <span className="text-accent font-semibold">Mr. Pasha</span>
                </p>
                <p className="text-primary-foreground/60 text-sm mt-1">
                  Professional travel services since years
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 bg-primary/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
              <p className="text-primary-foreground/70 text-sm">
                © 2024-{new Date().getFullYear()} Baba Tours and Travels. All rights reserved.
              </p>
              <div className="flex space-x-6 text-sm">
                <Link
                  to="/privacy-policy"
                  className="text-primary-foreground/70 hover:text-accent transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link
                  to="/terms-of-service"
                  className="text-primary-foreground/70 hover:text-accent transition-colors"
                >
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;