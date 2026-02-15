// FILE: src/components/common/Features.tsx

import React, { FC } from "react";
import { FaBullseye, FaVolumeUp, FaPuzzlePiece, FaArrowUp, FaMedal, FaPalette } from "react-icons/fa";
import { IconType } from "react-icons";

interface Feature {
  icon: IconType; // <- JSX.Element ka replace
  title: string;
  desc?: string;
  color: string;
  shadow: string;
}

const features: Feature[] = [
  { icon: FaBullseye, title: "Reflex-based gameplay", color: "bg-red-50", shadow: "shadow-red-200" },
  { icon: FaVolumeUp, title: "Voice instructions", desc: "(Text-to-Speech)", color: "bg-blue-50", shadow: "shadow-blue-200" },
  { icon: FaPuzzlePiece, title: "Smart object logic", desc: "(not just animals vs birds)", color: "bg-pink-50", shadow: "shadow-pink-200" },
  { icon: FaArrowUp, title: "Increasing difficulty", color: "bg-green-50", shadow: "shadow-green-200" },
  { icon: FaMedal, title: "High score tracking", color: "bg-yellow-50", shadow: "shadow-yellow-200" },
  { icon: FaPalette, title: "Minimal & colorful UI", color: "bg-purple-50", shadow: "shadow-purple-200" },
];

const Features: FC = () => {
  return (
    <section className="py-20 bg-pink-100 text-center">
      <h2 className="text-4xl font-extrabold text-blue-600 mb-2">Features</h2>
      <p className="text-gray-600 mb-12">Everything you need for an amazing experience</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {features.map((feature, idx) => {
          const Icon = feature.icon; // <- call the component here
          return (
            <div
              key={idx}
              className={`p-8 rounded-2xl ${feature.color} ${feature.shadow} shadow-lg flex flex-col items-center transition-transform hover:scale-105`}
            >
              <div className="mb-4 text-gray-700">
                <Icon size={28} /> {/* <- render dynamically */}
              </div>
              <h3 className="text-xl font-bold mb-1">{feature.title}</h3>
              {feature.desc && <p className="text-gray-500 text-sm">{feature.desc}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Features;
