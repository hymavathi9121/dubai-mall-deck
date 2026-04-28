"use client";

import { motion } from "framer-motion";

export default function Luxury() {
  return (
    <section
      id="luxury"
      className="relative bg-black text-white py-32 overflow-hidden"
    >
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-40"
        src="/videos/luxury.mp4"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-bold text-center mb-6"
        >
          The Pinnacle of Luxury Retail
        </motion.h2>

        {/* Subtext */}
        <p className="text-center text-gray-400 max-w-2xl mx-auto mb-16">
          A curated destination for the world’s most prestigious brands,
          offering an unmatched luxury shopping experience.
        </p>

        {/* Grid Layout */}
        <div className="grid md:grid-cols-2 gap-10">
          
          {/* Left Big Image */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="relative overflow-hidden rounded-2xl"
          >
            <img
              src="/images/luxury1.png"
              alt="Luxury"
              className="w-full h-full object-cover hover:scale-105 transition duration-700"
            />
          </motion.div>

          {/* Right Column */}
          <div className="flex flex-col gap-10">
            
            {/* Top Image */}
            <motion.div
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              className="relative overflow-hidden rounded-2xl"
            >
              <img
                src="/images/luxury2.png"
                alt="Luxury"
                className="w-full h-64 object-cover hover:scale-105 transition duration-700"
              />
            </motion.div>

            {/* Bottom Text Block */}
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl p-8"
            >
              <h3 className="text-2xl font-semibold mb-4">
                Global Luxury Hub
              </h3>
              <p className="text-gray-400">
                Featuring flagship stores from the world’s most prestigious
                fashion houses, Dubai Mall is a gateway to elite consumers and
                high-spending audiences.
              </p>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}