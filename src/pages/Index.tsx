import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import ServicesSection from "../components/ServicesSection";
import Fleet from "../components/Fleet";
import PricingSection from "../components/PricingSection";
import GallerySection from "../components/GallerySection";
import TestimonialsSection from "../components/TestimonialsSection";
import WhyUs from "../components/WhyUs";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

import { FaWhatsapp } from "react-icons/fa";


const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      {/* <AboutSection /> */}
      <ServicesSection />
      <Fleet />
      <PricingSection />
      <GallerySection />
      <TestimonialsSection />
      <WhyUs />
      <ContactSection />
      <Footer />
       {/* <a
        href="https://wa.me/918125606446"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all duration-300"
      >
        <FaWhatsapp size={32} />
      </a> */}
    </div>
  );
};

export default Index;
