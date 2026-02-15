"use client";

import React from "react";

const Hero = () => {
  // 👉 Logic handlers (future use ready)
  const handlePlayClick = (): void => {
    console.log("Play button clicked");
  };

  const handleDownloadClick = (): void => {
    console.log("Download button clicked");
  };

  return (
    <section
      className="
        min-h-screen flex flex-col items-center justify-center
        bg-pink-100
        text-center px-4
      "
    >
      {/* Top badge */}
      <div className="mb-6 drop-shadow-xl/30">
        <button
          type="button"
          className="
            rounded-full text-transparent font-mono font-semibold px-5 py-2 inset-shadow-sm 
            bg-linear-to-r from-purple-700 to-pink-500
            shadow-md bg-clip-text
            text-sm sm:text-base
          "
        >
          Now Available on Google Play
        </button>
      </div>

      {/* Logo / Title */}
      <h1
        className="
          p-4 drop-shadow-xl/30
          text-4xl sm:text-6xl md:text-7xl lg:text-8xl
          font-extrabold
          bg-linear-to-r from-purple-600 to-pink-500
          bg-clip-text text-transparent
          mb-4
        "
      >
        Fly or Not ?
      </h1>

      {/* Subtitle */}
      <h2
        className="
          text-lg sm:text-xl md:text-2xl
          font-semibold text-gray-800
          mb-3
        "
      >
        A fun reflex game that challenges your speed and focus
      </h2>

      {/* Description */}
      <p
        className="
          text-gray-600
          text-sm sm:text-base
          max-w-md sm:max-w-lg
          mb-8
        "
      >
        Test your reaction time by deciding fast whether an object can fly or
        not. Simple rules, smooth gameplay and endless fun for kids and casual
        players.
      </p>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
        <button
          type="button"
          onClick={handlePlayClick}
          className="
            px-6 py-3 rounded-xl
            bg-linear-to-r from-blue-400 to-purple-400
            text-white font-bold
            shadow-lg hover:shadow-xl transition
            w-full sm:w-auto
          "
        >
          Tap if animal can fly
        </button>

        <button
          type="button"
          onClick={handleDownloadClick}
          className="
            px-6 py-3 rounded-xl
            bg-green-500 text-white font-bold
            shadow-lg hover:shadow-xl transition
            w-full sm:w-auto
          "
        >
          Download on Google Play
        </button>
      </div>
    </section>
  );
};

export default Hero;
