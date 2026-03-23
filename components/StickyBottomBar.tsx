"use client";

import { Phone, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";

export default function StickyBottomBar() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show only when scrolled past the hero section a bit
      setIsVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full z-50 md:hidden bg-white shadow-[0_-4px_10px_rgba(0,0,0,0.1)] border-t border-gray-100 flex items-center animate-in slide-in-from-bottom-full duration-300">
      
      <a 
        href="tel:+910000000000" 
        className="flex-1 py-4 flex flex-col items-center justify-center gap-1 text-gray-700 hover:text-brand-black hover:bg-gray-50 transition-colors"
      >
        <Phone className="w-5 h-5 text-gray-900" />
        <span className="text-xs font-semibold">Call Now</span>
      </a>

      <div className="w-[1px] h-10 bg-gray-200"></div>

      <a 
        href="https://wa.me/910000000000?text=Hi,%20I%20need%20a%20lorry%20from%20Kovilpatti." 
        target="_blank"
        className="flex-1 py-4 flex flex-col items-center justify-center gap-1 text-[#25D366] hover:bg-[#25D366]/10 transition-colors"
      >
        <MessageCircle className="w-5 h-5 fill-current" />
        <span className="text-xs font-semibold">WhatsApp</span>
      </a>

      <div className="w-[1px] h-10 bg-gray-200"></div>

      <a 
        href="#booking" 
        className="flex-1 py-4 flex flex-col items-center justify-center gap-1 bg-brand-yellow text-brand-black hover:bg-yellow-400 transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-truck"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>
        <span className="text-xs font-semibold">Book</span>
      </a>
      
    </div>
  );
}
