"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="h-screen relative">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute w-full h-full object-cover"
        src="/videos/hero.mp4"
      />

      <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center px-4">
        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-bold"
        >
          Where The World Comes To Experience
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-4 text-lg md:text-xl text-gray-300"
        >
          100M+ Visitors. 1200+ Brands. Infinite Opportunity.
        </motion.p>
      </div>
    </section>
  );
}