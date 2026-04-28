"use client";

import { motion } from "framer-motion";

const brands = [
  "/brands/zara.png",
  "/brands/hm.png",
  "/brands/nike.png",
  "/brands/adidas.png",
  "/brands/gucci.png",
  "/brands/lv.png",
  "/brands/apple2.png",
  "/brands/chanel.png",
];

export default function Retail() {
  return (
    <section
      id="retail"
      className="bg-black text-white py-24 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-bold text-center mb-6"
        >
          A Global Retail Powerhouse
        </motion.h2>

        {/* Subtext */}
        <p className="text-center text-gray-400 max-w-2xl mx-auto mb-16">
          Home to the world’s most iconic brands, Dubai Mall offers unmatched
          visibility and access to millions of global consumers.
        </p>
        <div className="flex justify-center gap-6 mb-10 text-gray-400 text-sm md:text-base">
          <span className="hover:text-white transition cursor-pointer">Luxury</span>
          <span className="hover:text-white transition cursor-pointer">Fashion</span>
          <span className="hover:text-white transition cursor-pointer">Sports</span>
          <span className="hover:text-white transition cursor-pointer">Technology</span>
        </div>

        {/* Horizontal Scroll Container */}
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex items-center gap-16 w-max px-6 py-6">

            {brands.map((brand, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.1 }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className="flex items-center justify-center min-w-[120px]"
              >
                <img
                  src={brand}
                  alt="brand"
                  className="h-10 md:h-12 object-contain opacity-80 hover:opacity-100 transition"
                />
              </motion.div>
            ))}
          </div>
        </div>       
      </div>
    </section>
  );
}