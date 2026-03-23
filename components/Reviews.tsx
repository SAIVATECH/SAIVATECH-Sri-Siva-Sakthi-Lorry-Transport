"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export default function Reviews() {
  const reviews = [
    {
      id: 1,
      name: "Ramesh K.",
      role: "Wholesale Trader",
      content: "Sri Siva Sakthi Transport has been our go-to logistics partner for over two years now. Their team in Kovilpatti is highly professional, and our goods always reach Chennai on time seamlessly.",
      rating: 5,
    },
    {
      id: 2,
      name: "Suresh M.",
      role: "Manufacturing Unit Owner",
      content: "Finding reliable lorries during peak seasons used to be a headache. Since we started booking with them, we've had a 100% success rate in getting our industrial equipment delivered safely across TN.",
      rating: 5,
    },
    {
      id: 3,
      name: "Karthik N.",
      role: "Distributor",
      content: "Very affordable pricing compared to other services in the Thoothukudi district. Their WhatsApp booking is incredibly simple. Just one message and the truck arrives at the godown.",
      rating: 4.5,
    },
  ];

  return (
    <section className="py-24 bg-brand-black text-white relative overflow-hidden" id="reviews">
      {/* Decorative background circle */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-yellow/10 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <span className="text-brand-yellow font-bold uppercase tracking-wider text-sm mb-2 block">Client Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-outfit font-bold mt-2">
              What Our Clients Say
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white/10 p-6 rounded-2xl border border-white/20 backdrop-blur-sm self-start md:self-auto"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-3xl font-outfit font-black text-brand-yellow">4.8</span>
              <div className="flex text-brand-yellow">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
              </div>
            </div>
            <p className="text-gray-300 font-medium font-inter text-sm">
              Based on 150+ genuine reviews.
              <br />
              <span className="text-brand-yellow">We are improving our service every day.</span>
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="bg-white p-8 rounded-2xl relative group"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-brand-gray group-hover:text-brand-yellow/20 transition-colors pointer-events-none" strokeWidth={1} />
              
              <div className="flex gap-1 mb-6 text-brand-yellow">
                {Array.from({ length: Math.floor(review.rating) }).map((_, i) => (
                   <Star key={i} className="w-5 h-5 fill-current" />
                ))}
                {review.rating % 1 !== 0 && (
                   <div className="relative w-5 h-5">
                     <Star className="w-5 h-5 absolute text-gray-300" />
                     <div className="absolute overflow-hidden w-[50%] h-full">
                       <Star className="w-5 h-5 fill-current" />
                     </div>
                   </div>
                )}
              </div>

              <p className="text-brand-black text-lg font-inter mb-8 italic relative z-10">
                "{review.content}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-brand-yellow text-brand-black rounded-full flex items-center justify-center font-outfit font-bold text-xl">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-brand-black">{review.name}</h4>
                  <p className="text-sm text-gray-600">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
