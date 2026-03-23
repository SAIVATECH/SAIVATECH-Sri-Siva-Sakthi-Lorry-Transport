"use client";

import { useState, useEffect } from 'react';
import { Truck, Menu, X, Phone } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2 group">
          <Truck className={`w-8 h-8 ${isScrolled ? 'text-brand-yellow' : 'text-brand-yellow'}`} strokeWidth={2.5} />
          <div className="flex flex-col">
            <span className={`font-outfit font-bold text-xl leading-none ${isScrolled ? 'text-brand-black' : 'text-brand-black'}`}>Sri Siva Sakthi</span>
            <span className={`font-inter font-semibold text-sm leading-none tracking-wide uppercase ${isScrolled ? 'text-gray-600' : 'text-gray-600'}`}>Transport</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#services" className="font-inter font-medium text-brand-black hover:text-brand-yellow transition-colors">Services</a>
          <a href="#booking" className="font-inter font-medium text-brand-black hover:text-brand-yellow transition-colors">Book Now</a>
          <a href="#reviews" className="font-inter font-medium text-brand-black hover:text-brand-yellow transition-colors">Reviews</a>
          <a href="#contact" className="font-inter font-medium text-brand-black hover:text-brand-yellow transition-colors">Contact</a>
          <a href="tel:+910000000000" className="flex items-center gap-2 bg-brand-yellow text-brand-black px-5 py-2.5 rounded-full font-semibold hover:bg-yellow-400 transition-colors">
            <Phone className="w-4 h-4" />
            +91 00000 00000
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button className="md:hidden text-brand-black p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg py-4 px-4 flex flex-col gap-4 border-t border-gray-100">
          <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="block font-medium text-brand-black py-2">Services</a>
          <a href="#booking" onClick={() => setIsMobileMenuOpen(false)} className="block font-medium text-brand-black py-2">Book Now</a>
          <a href="#reviews" onClick={() => setIsMobileMenuOpen(false)} className="block font-medium text-brand-black py-2">Reviews</a>
          <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="block font-medium text-brand-black py-2">Contact</a>
        </div>
      )}
    </header>
  );
}
