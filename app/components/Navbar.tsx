"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const navItems = [
  { name: "Retail", id: "#retail" },
  { name: "Luxury", id: "#luxury" },
  { name: "Events", id: "#events" },
  { name: "Dine", id: "#Dining" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500
      ${scrolled
        ? "bg-black/90 backdrop-blur-md border-b border-white/10 shadow-lg"
        : "bg-black/70 backdrop-blur-md"
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">

        {/* LOGO / BRAND */}
        <h1 className="text-lg md:text-xl font-semibold tracking-wide">
          Dubai Mall
        </h1>

        {/* NAV LINKS */}
        <div className="flex gap-8">
          {navItems.map((item, index) => (
            <motion.a
              key={index}
              href={item.id}
              whileHover={{ y: -2 }}
              className="relative group text-gray-300 hover:text-white transition text-sm md:text-base"
            >
              {item.name}

              {/* Underline animation */}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-white transition-all duration-300 group-hover:w-full"></span>
            </motion.a>
          ))}
        </div>
      </div>
    </nav>
  );
}