"use client";

import { motion } from "framer-motion";
import { BadgeCheck, CalendarDays, TrendingUp, Clock } from "lucide-react";

export default function TrustBuilding() {
  const stats = [
    { id: 1, name: "Years Experience", value: "10+", icon: <CalendarDays className="w-8 h-8 text-brand-yellow" /> },
    { id: 2, name: "Trips Completed", value: "5,000+", icon: <TrendingUp className="w-8 h-8 text-brand-yellow" /> },
    { id: 3, name: "On-Time Delivery", value: "99%", icon: <Clock className="w-8 h-8 text-brand-yellow" /> },
    { id: 4, name: "Happy Clients", value: "500+", icon: <BadgeCheck className="w-8 h-8 text-brand-yellow" /> },
  ];

  return (
    <section className="py-20 bg-white" id="trust">
      <div className="container mx-auto px-4">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-brand-yellow font-bold uppercase tracking-wider text-sm">Why Choose Us</span>
            <h2 className="text-4xl md:text-5xl font-outfit font-bold text-brand-black mt-2 mb-4">
              Your <span className="text-brand-yellow">Local & Reliable</span> Transport Partner
            </h2>
            <p className="text-gray-600 text-lg">
              Proudly serving Kovilpatti and connecting businesses across the entire state of Tamil Nadu with unmatched dedication and speed.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-10">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-brand-gray p-8 rounded-2xl flex flex-col items-center justify-center text-center border hover:border-brand-yellow transition-colors group"
            >
              <div className="mb-4 bg-white p-4 rounded-full shadow-sm group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
              <h4 className="text-4xl font-outfit font-black text-brand-black mb-2">{stat.value}</h4>
              <p className="text-gray-600 font-medium font-inter">{stat.name}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
