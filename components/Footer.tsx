import { Truck, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-black text-brand-white pt-16 pb-24 md:pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-6">
              <Truck className="w-8 h-8 text-brand-yellow" strokeWidth={2.5} />
              <div className="flex flex-col">
                <span className="font-outfit font-bold text-xl leading-none text-white">Sri Siva Sakthi</span>
                <span className="font-inter font-semibold text-sm leading-none tracking-wide text-gray-400 uppercase">Transport Lorry KVP</span>
              </div>
            </a>
            <p className="text-gray-400 max-w-sm mb-6">
              Fast, reliable, and affordable lorry transport services bridging Kovilpatti to the rest of Tamil Nadu.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-outfit font-bold text-white mb-4">Quick Links</h3>
            <ul className="flex flex-col gap-3 text-gray-400">
              <li><a href="#home" className="hover:text-brand-yellow transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-brand-yellow transition-colors">Services</a></li>
              <li><a href="#booking" className="hover:text-brand-yellow transition-colors">Book a Lorry</a></li>
              <li><a href="#reviews" className="hover:text-brand-yellow transition-colors">Testimonials</a></li>
              <li><a href="#contact" className="hover:text-brand-yellow transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-outfit font-bold text-white mb-4">Contact</h3>
            <ul className="flex flex-col gap-4 text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-yellow shrink-0 mt-0.5" />
                <span>39, Market Rd, Iluppaiyurani, Kovilpatti, Tamil Nadu 628502</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-yellow shrink-0" />
                <span><a href="tel:+910000000000" className="hover:text-white transition-colors">+91 00000 00000</a></span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-yellow shrink-0" />
                <span><a href="mailto:info@srisivasakthitransport.com" className="hover:text-white transition-colors">info@srisivasakthitransport.com</a></span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Sri Siva Sakthi Transport. All Rights Reserved.</p>
          <p>Designed for High Conversions in Tamil Nadu</p>
        </div>
      </div>
    </footer>
  );
}
