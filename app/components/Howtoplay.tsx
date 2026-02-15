// FILE: src/components/common/HowToPlay.tsx

import React, { FC, ReactNode } from "react";
import { FaBullseye, FaGamepad, FaClock, FaTrophy, FaVolumeUp, FaLightbulb } from "react-icons/fa";
import { IconType } from "react-icons";

interface Step {
  id: number;
  title: string;
  icon: IconType;
  bg: string;
  text: string | ReactNode[];
}

const steps: Step[] = [
  {
    id: 1,
    title: "Game Objective",
    icon: FaBullseye,
    bg: "from-blue-300/40 to-blue-500/40",
    text: "Test your knowledge! For each object shown, decide if it can fly or not within the time limit.",
  },
  {
    id: 2,
    title: "How to Play",
    icon: FaGamepad,
    bg: "from-purple-300/40 to-pink-500/40",
    text: [
      "Flying Objects (e.g., Bird, Airplane):",
      <br key="1" />,
      "• Look for the green 'TAP NOW!'",
      <br key="2" />,
      "• Tap anywhere on the screen",
      <br key="3" />,
      "• Tap before the timer runs out to score!",
      <br key="4" />,
      "",
      "Non-Flying Objects (e.g., Cat, Car):",
      <br key="5" />,
      "• Look for the red DON'T TAP! prompt",
      <br key="6" />,
      "• Don't tap the screen",
      <br key="7" />,
      "• Wait for the timer to expire to score",
    ],
  },
  {
    id: 3,
    title: "Time Limits",
    icon: FaClock,
    bg: "from-pink-300/40 to-red-500/40",
    text: "You have only 2.2 seconds to respond. The timer is shown at the bottom of the screen.",
  },
  {
    id: 4,
    title: "Scoring",
    icon: FaTrophy,
    bg: "from-yellow-300/40 to-yellow-500/40",
    text: "Correct answers give +1 point. One wrong answer ends the game. Beat your high score!",
  },
  {
    id: 5,
    title: "Audio",
    icon: FaVolumeUp,
    bg: "from-green-300/40 to-green-400/40",
    text: "The game announces each object. Make sure your device volume is up!",
  },
  {
    id: 6,
    title: "Pro Tips",
    icon: FaLightbulb,
    bg: "from-orange-500/40 to-orange-900/40",
    text: [
      "• Stay focused and react quickly",
      <br key="1" />,
      "• Some objects might surprise you!",
      <br key="2" />,
      "• Practice makes perfect",
    ],
  },
];

const HowToPlay: FC = () => {
  return (
    <section className="py-20 bg-pink-100">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-extrabold text-violet-600">How to Play</h2>
          <p className="text-gray-500 mt-3">Master the game in 4 simple steps</p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => {
            const Icon = step.icon; // dynamic icon
            return (
              <div
                key={step.id}
                className="group relative rounded-3xl p-6 bg-white shadow-xl transition-all duration-300 hover:-translate-y-4 hover:shadow-2xl"
              >
                {/* UNIQUE GLOW */}
                <div
                  className={`absolute inset-0 rounded-3xl bg-linear-to-br ${step.bg} blur-2xl opacity-40 transition-opacity duration-300 group-hover:opacity-80`}
                />

                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-4xl">
                      <Icon />
                    </span>
                    <span className="text-3xl font-bold text-gray-300">{step.id}</span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-800 mb-3">{step.title}</h3>

                  <p className="text-gray-600 leading-relaxed text-sm">
                    {Array.isArray(step.text) ? step.text.map((line, idx) => <React.Fragment key={idx}>{line}</React.Fragment>) : step.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowToPlay;
