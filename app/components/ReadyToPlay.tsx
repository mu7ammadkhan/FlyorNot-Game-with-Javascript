import React from "react";
import { FaRocket, FaGooglePlay } from "react-icons/fa";

const ReadyToPlay = () => {
  return (
    <section className="py-30 px-4 bg-pink-100">
      <div
        className="
          max-w-6xl mx-auto
          rounded-[48px]
          px-8 py-20
          text-center
          bg-linear-to-r from-blue-500 via-purple-500 to-pink-500
          shadow-[0_30px_80px_rgba(0,0,0,0.25)]
        "
      >
        {/* Title */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <FaRocket className="text-white text-5xl md:text-6xl" />
          <h2 className="text-5xl md:text-6xl font-extrabold text-white">
            Ready to Play?
          </h2>
        </div>

        {/* Subtitle */}
        <p className="text-white/90 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-bold">
          Sharpen your reflexes and challenge yourself.
        </p>

        {/* Button */}
        <a
          href="#"
          className="
            inline-flex items-center gap-4
            bg-white text-purple-600
            px-10 py-5
            rounded-2xl
            text-lg font-bold
            shadow-xl
            transition-all duration-300
            hover:-translate-y-2
            hover:shadow-2xl
          "
        >
          <FaGooglePlay className="text-2xl" />
          Download Fly or Not? on Google Play
        </a>
      </div>
    </section>
  );
};

export default ReadyToPlay;
