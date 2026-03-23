"use client";

import { motion } from "framer-motion";
import { PackageOpen, Map, Building2, Truck } from "lucide-react";

export default function Services() {
  const services = [
    {
      id: 1,
      title: "Local Transport",
      description: "Fast and reliable goods shifting within Kovilpatti and its surrounding towns.",
      icon: <Truck className="w-10 h-10 text-brand-black" strokeWidth={1.5} />,
    },
    {
      id: 2,
      title: "Long-Distance Transport",
      description: "Secure cross-district lorry booking across all major cities in Tamil Nadu.",
      icon: <Map className="w-10 h-10 text-brand-black" strokeWidth={1.5} />,
    },
    {
      id: 3,
      title: "Goods Shifting",
      description: "Safe handling of agricultural produce, wholesale products, and raw materials.",
      icon: <PackageOpen className="w-10 h-10 text-brand-black" strokeWidth={1.5} />,
    },
    {
      id: 4,
      title: "Business Logistics",
      description: "Dedicated transport partner for manufacturers and construction companies.",
      icon: <Building2 className="w-10 h-10 text-brand-black" strokeWidth={1.5} />,
    },
  ];

  return (
    <section className="py-20 bg-brand-gray" id="services">
      <div className="container mx-auto px-4">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-brand-yellow font-bold uppercase tracking-wider text-sm border border-brand-yellow rounded-full px-4 py-1">Services</span>
            <h2 className="text-4xl md:text-5xl font-outfit font-bold text-brand-black mt-4 mb-4">
              What We Transport
            </h2>
            <p className="text-gray-600 text-lg">
              Comprehensive lorry services designed to meet varied business and personal requirements.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((svc, idx) => (
            <motion.div
              key={svc.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-transparent hover:border-brand-yellow/30 group"
            >
              <div className="w-20 h-20 bg-brand-yellow/20 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-yellow transition-colors duration-300">
                {svc.icon}
              </div>
              <h3 className="text-2xl font-outfit font-bold text-brand-black mb-3 group-hover:text-brand-yellow transition-colors">
                {svc.title}
              </h3>
              <p className="text-gray-600 font-inter leading-relaxed">
                {svc.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
