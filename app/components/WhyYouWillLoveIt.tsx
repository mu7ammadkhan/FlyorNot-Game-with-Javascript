type Feature = {
  id: number;
  text: string;
};

const features: Feature[] = [
  { id: 1, text: "Easy to learn, hard to master" },
  { id: 2, text: "Improves focus and reaction speed" },
  { id: 3, text: "Kid-friendly and safe" },
  { id: 4, text: "Offline gameplay" },
  { id: 5, text: "Clean & smooth design" },
  { id: 6, text: "No complicated controls" },
];

export default function WhyYouWillLoveIt() {
  return (
    <section className="w-full py-20 bg-pink-100">
      <div className="max-w-6xl mx-auto px-6 text-center">

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold bg-linear-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
          Why You&apos;ll Love It
        </h2>

        <p className="mt-4 text-gray-600 text-lg">
          Designed for maximum fun and engagement
        </p>

        {/* Feature Cards */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
  {features.map((feature) => (
    <div
      key={feature.id}
      className="
        group relative rounded-2xl p-6
        bg-white shadow-lg
        transition-all duration-300
        hover:-translate-y-3 hover:shadow-2xl
      "
    >
      {/* 🔥 GLOW BACKGROUND */}
      <div
        className="
          absolute inset-0 rounded-2xl
          bg-linear-to-br from-purple-300/40 to-pink-500/40
          blur-2xl opacity-40
          transition-opacity duration-300
          group-hover:opacity-80
        "
      />

      {/* CONTENT */}
      <div className="relative z-10 flex items-center gap-4">
        <span className="text-2xl">✔</span>
        <p className="text-gray-800 font-medium text-left">
          {feature.text}
        </p>
      </div>
    </div>
  ))}
</div>


      </div>
    </section>
  );
}
