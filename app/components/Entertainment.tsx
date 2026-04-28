"use client";

import { motion } from "framer-motion";

export default function Entertainment() {
  return (
    <section
      id="entertainment"
      className="relative bg-black text-white py-24 overflow-hidden"
    >
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-30"
        src="/videos/entertainment2.mp4"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-bold text-center mb-16"
        >
          More Than Shopping — A Global Destination
        </motion.h2>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-10">
          
          {/* Card 1 */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/5 backdrop-blur-lg rounded-2xl overflow-hidden"
          >
            <video
              autoPlay
              muted
              loop
              className="w-full h-48 object-cover"
              src="/videos/aquarium1.mp4"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">
                Dubai Aquarium
              </h3>
              <p className="text-gray-400 text-sm">
                One of the largest suspended aquariums in the world.
              </p>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/5 backdrop-blur-lg rounded-2xl overflow-hidden"
          >
            <video
              autoPlay
              muted
              loop
              className="w-full h-48 object-cover"
              src="/videos/icerink.mp4"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">
                Olympic Ice Rink
              </h3>
              <p className="text-gray-400 text-sm">
                A world-class skating experience inside the mall.
              </p>
            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white/5 backdrop-blur-lg rounded-2xl overflow-hidden"
          >
            <video
              autoPlay
              muted
              loop
              className="w-full h-48 object-cover"
              src="/videos/vrpark.mp4"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">
                VR Park
              </h3>
              <p className="text-gray-400 text-sm">
                Immersive virtual reality experiences for all ages.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}