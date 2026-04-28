"use client";
import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="py-32 text-center relative overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-gray-900 to-black opacity-80" />

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 max-w-3xl mx-auto px-4"
      >
        <h2 className="text-4xl md:text-6xl font-bold mb-6">
          Be Part of Something Global
        </h2>

        <p className="text-gray-400 mb-10 text-lg">
          Join the world’s most iconic retail and entertainment destination.
        </p>

        <button onClick={() => alert("Contact form coming soon!")}
          className="bg-white text-black px-8 py-4 rounded-full text-lg font-semibold hover:scale-105 transition"
        >
          Partner With Us
        </button>
      </motion.div>
    </section>
  );
}