"use client";
import CountUp from "react-countup";

export default function Stats() {
  return (
    <section className="py-20 text-center">
      <h2 className="text-4xl font-bold mb-10">Why Dubai Mall</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h3 className="text-5xl font-bold">
            <CountUp end={100} duration={3} />M+
          </h3>
          <p className="text-gray-400 mt-2">Annual Visitors</p>
        </div>

        <div>
          <h3 className="text-5xl font-bold">
            <CountUp end={1200} duration={3} />+
          </h3>
          <p className="text-gray-400 mt-2">Retail Stores</p>
        </div>

        <div>
          <h3 className="text-5xl font-bold">
            <CountUp end={5.9} duration={3} decimals={1} />M sq ft
          </h3>
          <p className="text-gray-400 mt-2">Retail Space</p>
        </div>
      </div>
    </section>
  );
}