"use client";

import { motion } from "framer-motion";

export default function Events() {
  return (
    <section
      id="events"
      className="bg-black text-white py-32 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6">
        
        {/* TOP ROW — Split Layout */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          
          {/* LEFT — BIG VIDEO CARD */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="relative rounded-2xl overflow-hidden"
          >
            <video
              autoPlay
              muted
              loop
              className="w-full h-[400px] object-cover"
              src="/videos/concert.mp4"
            />

            {/* Overlay Text */}
            <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-6">
              <h3 className="text-2xl font-semibold mb-2">
                Live Global Events
              </h3>
              <p className="text-gray-300 text-sm">
                From concerts to international showcases, host unforgettable experiences.
              </p>
            </div>
          </motion.div>

          {/* RIGHT — TEXT BLOCK */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              A Stage For The World
            </h2>

            <p className="text-gray-400 mb-8">
              Dubai Mall is more than retail — it’s a global platform where brands,
              artists, and audiences connect through high-impact experiences.
            </p>

            {/* CTA HERE (not bottom) */}
            <motion.button
             whileHover={{ scale: 1.1 }}
             whileTap={{ scale: 0.95 }}
             className="bg-white text-black px-8 py-4 rounded-full font-semibold transition shadow-lg hover:shadow-white/20"
            >
            Book Your Event
          </motion.button>
          </motion.div>
        </div>

        {/* SECOND ROW — STAGGERED CARDS */}
        <div className="mt-20 grid md:grid-cols-3 gap-10">
          
          {/* Card 1 */}
          <motion.div
            whileHover={{ scale: 1.05, y: -10 }}
            className="relative rounded-2xl overflow-hidden"
          >
            <motion.video
              autoPlay
              muted
              loop
              className="w-full h-64 object-cover"
              src="/videos/activation.mp4"
            />
            <div className="absolute inset-0 bg-black/50 flex items-end p-5">
              <div>
                <h3 className="text-lg font-semibold">Brand Activations</h3>
                <p className="text-sm text-gray-300">
                  Create immersive brand moments.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Card 2 (Taller for variation) */}
          <motion.div
            whileHover={{ scale: 1.05, y: -10 }}
            className="relative rounded-2xl overflow-hidden md:mt-10"
          >
            <video
              autoPlay
              muted
              loop
              className="w-full h-80 object-cover"
              src="/videos/crowd.mp4"
            />
            <div className="absolute inset-0 bg-black/50 flex items-end p-5">
              <div>
                <h3 className="text-lg font-semibold">Massive Reach</h3>
                <p className="text-sm text-gray-300">
                  Engage millions of visitors.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            whileHover={{ scale: 1.05, y: -10 }}
            className="relative rounded-2xl overflow-hidden"
          >
            <video
              autoPlay
              muted
              loop
              className="w-full h-64 object-cover"
              src="/videos/audience.mp4"
            />
            <div className="absolute inset-0 bg-black/50 flex items-end p-5">
              <div>
                <h3 className="text-lg font-semibold">Global Audience</h3>
                <p className="text-sm text-gray-300">
                  A truly international platform.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}