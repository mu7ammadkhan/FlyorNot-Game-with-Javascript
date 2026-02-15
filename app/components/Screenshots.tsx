import React from "react";
import Image from "next/image";

const Screenshots = () => {
  return (
    <section className="py-20 px-4 text-center bg-pink-100">
      
      {/* Heading */}
      <div className="mb-16">
        <h2 className="text-5xl font-extrabold text-indigo-600">
          Screenshots
        </h2>
        <p className="mt-3 text-lg text-gray-500">
          See the game in action
        </p>
      </div>

      {/* Cards */}
      <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        
        {/* Card 1 */}
        <div className="bg-slate-900 rounded-3xl 
                        shadow-xl transition-all duration-300
                        hover:-translate-y-3 
                        hover:shadow-indigo-500/40">
          <Image 
            height={600}
            width={600}
            src="/screenshot-1.webp"
            alt="Game Start Screen"
            className=" rounded-2xl"
          />
        </div>

        {/* Card 2 */}
        <div className="bg-slate-900 rounded-3xl
                        shadow-xl transition-all duration-300
                        hover:-translate-y-3 
                        hover:shadow-indigo-500/40">
          <Image
            height={600}
            width={600}
            src="/screenshot-2.webp"
            alt="Gameplay Screen"
            className="w-full rounded-2xl"
          />
        </div>

        {/* Card 3 */}
        <div className="bg-slate-900 rounded-3xl
                        shadow-xl transition-all duration-300
                        hover:-translate-y-3 
                        hover:shadow-indigo-500/40">
          <Image
            height={600}
            width={600}
            src="/screenshot-3.webp"
            alt="How To Play Screen"
            className="w-full rounded-2xl bg-amber-400"
          />
        </div>

      </div>
    </section>
  );
};

export default Screenshots;
