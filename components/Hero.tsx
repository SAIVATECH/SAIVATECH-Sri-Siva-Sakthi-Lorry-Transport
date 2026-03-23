"use client";

import { motion } from "framer-motion";
import QuickBookingForm from "./QuickBookingForm";
import { Canvas, useFrame } from "@react-three/fiber";
import { Box } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function AbstractLogistics3D() {
  const groupRef = useRef<THREE.Group>(null);
  const boxes = useRef<THREE.Mesh[]>([]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      <Box args={[1.5, 1.5, 1.5]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#FFD700" wireframe opacity={0.3} transparent />
      </Box>
      <Box args={[1.4, 1.4, 1.4]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#FFD700" opacity={0.1} transparent />
      </Box>

      {Array.from({ length: 8 }).map((_, i) => (
        <Box 
          key={i} 
          args={[0.3, 0.3, 0.3]} 
          position={[
            Math.sin((i / 8) * Math.PI * 2) * 2.5, 
            Math.cos(i) * 1.5, 
            Math.cos((i / 8) * Math.PI * 2) * 2.5
          ]}
        >
          <meshStandardMaterial color="#111111" wireframe opacity={0.2} transparent />
        </Box>
      ))}
    </group>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-[95vh] flex items-center pt-28 pb-16 overflow-hidden bg-brand-gray" id="home">
      
      {/* 3D Background - Lightweight */}
      <div className="absolute top-0 right-0 w-full lg:w-1/2 h-full z-0 pointer-events-none opacity-40">
         <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
           <ambientLight intensity={0.5} />
           <directionalLight position={[10, 10, 5]} intensity={1} />
           <AbstractLogistics3D />
         </Canvas>
      </div>

      <div className="container mx-auto px-4 z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="inline-block px-4 py-2 bg-brand-yellow/20 text-brand-black rounded-full font-semibold text-sm mb-6 border border-brand-yellow/50">
              #1 Transport Service in Kovilpatti
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-outfit font-black text-brand-black leading-[1.1] mb-6">
              Fast & Reliable <br />
              <span className="text-brand-yellow">Lorry Transport</span> <br />
              in Kovilpatti
            </h1>
            
            <p className="text-lg md:text-xl text-gray-700 font-inter mb-10 max-w-xl leading-relaxed">
              Affordable rates. On-time delivery. Trusted local service moving your goods safely across Tamil Nadu.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#booking" className="bg-brand-black text-white hover:bg-gray-800 px-8 py-4 rounded-lg font-outfit font-bold text-lg text-center transition-all hover:scale-105 shadow-lg">
                 Book Now
              </a>
              <a href="https://wa.me/910000000000?text=Hi,%20I%20need%20a%20lorry%20quote." target="_blank" className="bg-brand-yellow text-brand-black hover:bg-yellow-400 px-8 py-4 rounded-lg font-outfit font-bold text-lg text-center transition-all hover:scale-105 shadow-lg">
                 Get Instant Quote
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            {/* Soft glow behind form */}
            <div className="absolute -inset-4 bg-brand-yellow/20 blur-3xl rounded-full z-0 opacity-50"></div>
            <QuickBookingForm />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
