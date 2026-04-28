"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-black text-white border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6 py-16">

        {/* TOP SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10">

          {/* LEFT */}
          <div>
            <h2 className="text-2xl font-bold mb-3">Dubai Mall</h2>
            <p className="text-gray-400 max-w-sm">
              The world’s leading retail and entertainment destination.
            </p>
          </div>

          {/* RIGHT NAV */}
          <div className="flex gap-8 text-gray-300">
            <a href="#retail" className="hover:text-white transition">Retail</a>
            <a href="#luxury" className="hover:text-white transition">Luxury</a>
            <a href="#Dining" className="hover:text-white transition">Dine</a>
            <a href="#events" className="hover:text-white transition">Events</a>
          </div>

        </div>

        {/* MIDDLE LINE */}
        <div className="my-10 border-t border-white/10" />

        {/* CTA SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

        <p className="text-gray-400">
            Join the world’s most iconic retail and entertainment destination.
        </p>

        <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="border border-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-black transition"
        >
            Start a Partnership
        </motion.button>

        </div>

        {/* BOTTOM */}
        <div className="mt-10 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} Dubai Mall. All rights reserved.
        </div>

      </div>
    </footer>
  );
}