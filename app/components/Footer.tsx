import React from "react";

const Footer = () => {
  return (
    <footer className="py-16 px-4 bg-pink-100">
      <div
        className="
          max-w-6xl mx-auto
          bg-slate-700
          rounded-4xl
          py-12 px-6
          text-center
          shadow-[0_20px_50px_rgba(0,0,0,0.25)]
        "
      >
        {/* Copyright */}
        <p className="text-white text-lg font-semibold mb-4">
          © 2025 Fly or Not?
        </p>

        {/* Links */}
        <div className="flex justify-center items-center gap-4 mb-4">
          <a
            href="/privacy-policy"
            className="text-sky-400 hover:text-sky-300 underline underline-offset-4"
          >
            Privacy Policy
          </a>
          <span className="text-white/50">|</span>
          <a
            href="/contact"
            className="text-sky-400 hover:text-sky-300 underline underline-offset-4"
          >
            Contact Us
          </a>
        </div>

        {/* Email */}
        <p className="text-white/70 text-sm">
          Contact:{" "}
          <a
            href="mailto:info@thinkfeat.com"
            className="hover:text-white transition"
          >
            info@thinkfeat.com
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
