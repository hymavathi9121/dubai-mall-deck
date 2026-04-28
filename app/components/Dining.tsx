"use client";

import { motion } from "framer-motion";
import { Search } from "lucide-react";

export default function Dining() {
  return (
    <section id="Dining" className="bg-black text-white">

      {/* HERO IMAGE */}
      <div className="relative h-[70vh]">
        <img
          src="/images/dine-hero2.png"
          className="w-full h-full object-cover"
          alt="Dining"
        />

        <div className="absolute inset-0 bg-black/50 flex flex-col justify-center px-10">
          <h2 className="text-5xl md:text-7xl font-bold mb-4">
            Dining Experiences
          </h2>

          <p className="text-gray-300 max-w-xl mb-6">
            Discover world-class restaurants, cafés, and culinary experiences.
          </p>

          <button className="border border-white px-6 py-3 w-fit hover:bg-white hover:text-black transition">
            Explore Dining
          </button>
        </div>
      </div>

      {/* 🔍 SEARCH BAR SECTION */}
      <div className="bg-white text-black py-6 px-6 flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Search Input */}
        <div className="flex items-center w-full md:w-2/3 border-b border-gray-400 pb-2">
          <input
            type="text"
            placeholder="Search our Restaurants"
            className="w-full outline-none bg-transparent text-lg placeholder-gray-500"
          />
          <Search className="ml-2 text-gray-600" size={20} />
        </div>

        {/* CTA Button */}
        <button className="border border-black px-6 py-2 hover:bg-black hover:text-white transition">
          VIEW ALL RESTAURANTS
        </button>
      </div>

      {/* GRID SECTION */}
      <div className="w-full grid md:grid-cols-2">

        {/* LEFT IMAGE */}
        <div className="relative h-[500px]">
          <img
            src="/images/food1.png"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-8">
            <p className="text-sm tracking-wide text-gray-300 mb-2">
              HAVE YOU TRIED
            </p>

            <h3 className="text-3xl md:text-4xl font-semibold mb-4">
              Fresh & Berry Waffles & More
            </h3>

            <button className="border border-white px-5 py-2 w-fit text-sm hover:bg-white hover:text-black transition">
              FIND OUT MORE
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative h-[500px]">
          <img
            src="/images/food2.png"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-8">
            <p className="text-sm tracking-wide text-gray-300 mb-2">
              YOUR NEXT CULINARY OBSESSION
            </p>

            <h3 className="text-3xl md:text-4xl font-semibold mb-4">
              KFC
            </h3>

            <button className="border border-white px-5 py-2 w-fit text-sm hover:bg-white hover:text-black transition">
              FIND OUT MORE
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}