import { useState } from 'react';
import { motion } from "framer-motion";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import logo from '../assets/baba-tours-logo.png';

const CALL = '+919396484899';
const WA = '+918125606446';
const WA_URL = `https://wa.me/${WA}?text=Hi%20Baba%20Tours%2C%20I%20want%20to%20enquire%20about%20vehicle%20hire.`;

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#fleet", label: "Fleet" },
  { href: "#pricing", label: "Pricing" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md"
      >
        {/* Top Bar - BLUE */}
        <div className="hidden sm:block bg-primary py-2 px-4 text-center text-xs sm:text-sm font-medium">
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <a
              href={`tel:${CALL}`}
              className="flex items-center gap-1.5 text-white transition-colors duration-200 hover:brightness-110"
            >
              <Phone size={13} className="text-white" />
              <span>+91 9396484899</span>
            </a>
            <span className="text-white/50">|</span>
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-white transition-colors duration-200 hover:brightness-110"
            >
              <MessageCircle size={13} className="text-white" />
              <span>WhatsApp +91 8125606446</span>
            </a>
          </div>
        </div>

        {/* Main Navbar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center flex-shrink-0"
            >
              <a
                href="#home"
                onClick={(e) => navClick(e, '#home')}
                className="flex items-center"
              >
                <img
                  src={logo}
                  alt="Baba Tours & Travels"
                  className="h-8 sm:h-10 md:h-12 lg:h-14 w-auto"
                />
              </a>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-6 xl:gap-7">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => navClick(e, link.href)}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="text-gray-700 hover:text-accent transition-colors duration-300 font-medium relative group text-sm"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
                </motion.a>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href={`tel:${CALL}`}
                className="flex items-center px-3 xl:px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium text-gray-700 transition-all duration-200 hover:scale-105"
              >
                <Phone size={14} className="text-accent mr-1.5 xl:mr-2" />
                Call Now
              </a>

              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 xl:gap-2 px-3 xl:px-4 py-2 bg-[#1EAB5E] hover:bg-[#1DA851] rounded-lg text-sm font-medium text-white transition-all duration-200 hover:scale-105"
              >
                <MessageCircle size={14} />
                WhatsApp
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 text-gray-700 hover:text-accent transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="lg:hidden overflow-hidden bg-white border-t border-gray-200"
        >
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => navClick(e, link.href)}
                className="block py-3 px-3 rounded-lg text-gray-700 hover:bg-gray-100 hover:text-accent font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}

            <div className="mt-4 pt-4 border-t border-gray-200 flex flex-col gap-2">
              <a
                href={`tel:${CALL}`}
                className="w-full flex items-center justify-center gap-2 py-3 bg-gray-100 hover:bg-accent hover:text-white rounded-lg text-sm font-medium text-gray-700 transition-all duration-200"
              >
                <Phone size={15} className="text-accent" />
                Call Now
              </a>

              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 bg-[#1EAB5E] hover:bg-[#1DA851] rounded-lg text-sm font-medium text-white transition-all duration-200"
              >
                <MessageCircle size={15} />
                WhatsApp Us
              </a>
            </div>
          </div>
        </motion.div>
      </motion.nav>

      {/* Floating WhatsApp - WhatsApp Green */}
      <motion.a
        href={WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#1EAB5E] hover:bg-[#1DA851] text-white px-3 sm:px-4 py-2.5 sm:py-3 rounded-full shadow-lg shadow-[#25D366]/40 transition-all duration-200 hover:scale-105"
      >
        <MessageCircle size={18} className="sm:text-[20px]" />
        <span className="hidden sm:inline text-xs sm:text-sm font-semibold">
          WhatsApp Us
        </span>
      </motion.a>
    </>
  );
};

export default Navbar;