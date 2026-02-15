// FILE: src/components/common/PerfectFor.tsx

import React, { FC } from "react";

const targets = [
  { id: 1, label: "Kids", bg: "bg-blue-100", glow: "shadow-blue-300" },
  { id: 2, label: "Families", bg: "bg-pink-100", glow: "shadow-pink-300" },
  { id: 3, label: "Casual gamers", bg: "bg-orange-100", glow: "shadow-orange-300" },
  { id: 4, label: "Brain training lovers", bg: "bg-green-100", glow: "shadow-green-300" },
];

const PerfectFor: FC = () => {
  return (
    <section className="py-20 bg-pink-100 text-center">
      {/* Heading */}
      <h2 className="text-5xl font-extrabold text-purple-600 mb-4">Perfect For</h2>
      <p className="text-gray-500 mb-12">Join millions of happy players</p>

      {/* Buttons */}
      <div className="flex flex-wrap justify-center gap-6">
        {targets.map((target) => (
          <button
            key={target.id}
            className={`
              px-8 py-4 rounded-full font-semibold
              ${target.bg} text-gray-800
              shadow-lg ${target.glow}/50
              transition-transform duration-300
              hover:scale-105 hover:shadow-2xl
            `}
          >
            {target.label}
          </button>
        ))}
      </div>
    </section>
  );
};

export default PerfectFor;
