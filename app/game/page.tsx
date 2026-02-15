"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

type Animal = {
  name: string;
  image: string;
  canFly: boolean;
};

const animals: Animal[] = [
  { name: "Bird", image: "/bird.png", canFly: true },
  { name: "Butterfly", image: "/butterfly.png", canFly: true },
  { name: "Airplane", image: "/plane.png", canFly: true },
  { name: "Cat", image: "/cat.png", canFly: false },
  { name: "Dog", image: "/dog.png", canFly: false },
  { name: "Elephant", image: "/elephant.png", canFly: false },
];

export default function GamePage() {
  const [currentAnimal, setCurrentAnimal] = useState<Animal | null>(null);
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(3);
  const [speed, setSpeed] = useState(120);
  const [gameOver, setGameOver] = useState(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Pick a random animal
  const nextAnimal = () => {
    const random = animals[Math.floor(Math.random() * animals.length)];
    setCurrentAnimal(random);
    setTime(3);
  };

  // Start game
  useEffect(() => {
    nextAnimal();
  }, []);

  // Timer logic
  useEffect(() => {
    if (gameOver || !currentAnimal) return;

    timerRef.current = setInterval(() => {
      setTime((prev) => {
        if (prev <= 0.1) {
          clearInterval(timerRef.current!);
          setGameOver(true);
          return 0;
        }
        return +(prev - 0.1).toFixed(1);
      });
    }, speed);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentAnimal, gameOver, speed]);

  const handleAnswer = (answer: boolean) => {
    if (!currentAnimal) return;

    if (answer === currentAnimal.canFly) {
      setScore((prev) => prev + 5);
      setSpeed((prev) => Math.max(prev - 10, 50));
      nextAnimal();
    } else {
      setGameOver(true);
    }
  };

  const restartGame = () => {
    setScore(0);
    setSpeed(120);
    setGameOver(false);
    nextAnimal();
  };

  // GAME OVER SCREEN
  if (gameOver) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-amber-500 text-center">
        <motion.h1
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-4xl font-bold mb-4"
        >
          Game Over
        </motion.h1>

        <p className="text-2xl mb-6">Final Score: {score}</p>

        <button
          onClick={restartGame}
          className="px-10 py-3 bg-black text-white rounded-full"
        >
          Restart
        </button>
      </div>
    );
  }

  // GAME SCREEN
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6 bg-slate-100">
      <h1 className="text-3xl font-bold">Fly or Not?</h1>

      <div className="flex gap-8 text-lg">
        <span>Score: {score}</span>
        <span className="text-red-500">⏱ {time}s</span>
      </div>

      <AnimatePresence mode="wait">
        {currentAnimal && (
          <motion.div
            key={score}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.25 }}
            className="w-64 h-64 rounded-full bg-white shadow-xl flex items-center justify-center overflow-hidden"
          >
            {/* IMAGE — FIXED ROUND */}
            <Image
  src={currentAnimal.image}
  alt={currentAnimal.name}
  width={200}
  height={200}
  className="object-contain w-full h-full"
  loading="eager"
  unoptimized
/>

          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex gap-10">
        <button
          onClick={() => handleAnswer(true)}
          className="px-10 py-3 bg-green-500 rounded-full text-lg font-semibold"
        >
          Yes
        </button>

        <button
          onClick={() => handleAnswer(false)}
          className="px-10 py-3 bg-red-500 rounded-full text-lg font-semibold"
        >
          No
        </button>
      </div>
    </div>
  );
}
