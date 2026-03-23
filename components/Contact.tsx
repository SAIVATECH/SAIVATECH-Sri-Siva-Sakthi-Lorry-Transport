"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <section className="py-24 bg-white" id="contact">
      <div className="container mx-auto px-4">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-5xl font-outfit font-bold text-brand-black mb-4">
              Get In Touch
            </h2>
            <p className="text-gray-600 text-lg">
              Have a question or need a bulk booking quote? Reach out to us, and our team will be happy to assist you immediately.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-brand-gray p-8 md:p-12 rounded-3xl"
          >
            <h3 className="text-3xl font-outfit font-bold text-brand-black mb-8">Contact Information</h3>
            
            <div className="flex flex-col gap-8">
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 bg-brand-yellow rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-brand-black" />
                </div>
                <div>
                  <h4 className="text-xl font-bold font-outfit text-brand-black mb-1">Our Office</h4>
                  <p className="text-gray-600 font-inter leading-relaxed">
                    39, Market Rd, Iluppaiyurani,<br />
                    Kovilpatti, Tamil Nadu 628502
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-14 h-14 bg-brand-yellow rounded-full flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-brand-black" />
                </div>
                <div>
                  <h4 className="text-xl font-bold font-outfit text-brand-black mb-1">Call Us Now</h4>
                  <p className="text-gray-600 font-inter leading-relaxed">
                    <a href="tel:+910000000000" className="hover:text-brand-yellow transition-colors font-semibold">+91 00000 00000</a><br/>
                    (Available 24/7 for Bookings)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-14 h-14 bg-brand-yellow rounded-full flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-brand-black" />
                </div>
                <div>
                  <h4 className="text-xl font-bold font-outfit text-brand-black mb-1">Email Us</h4>
                  <p className="text-gray-600 font-inter leading-relaxed">
                    <a href="mailto:info@srisivasakthitransport.com" className="hover:text-brand-yellow transition-colors">info@srisivasakthitransport.com</a>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-10 border-t border-gray-300">
              <h4 className="text-xl font-bold font-outfit text-brand-black mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-brand-yellow" /> Working Hours
              </h4>
              <p className="text-gray-600">
                <strong>Transport Operations:</strong> 24/7<br/>
                <strong>Office Hours:</strong> Monday - Saturday (9:00 AM - 8:00 PM)
              </p>
            </div>
          </motion.div>

          {/* Google Maps Wrapper */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full h-full min-h-[500px] rounded-3xl overflow-hidden shadow-xl"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3936.8837119106093!2d77.8687704!3d9.1729007!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b06b3a0c4fb3b9f%3A0xe74ce1cf4a0fa841!2sKovilpatti!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale-[30%] hover:grayscale-0 transition-all duration-500"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
