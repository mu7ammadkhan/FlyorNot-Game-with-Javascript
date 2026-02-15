"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";

// Define the route paths
const NAV_ITEMS = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Features", path: "/features" },
  { name: "Game", path: "/game" },
  { name: "Perfect for", path: "/perfect-for" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => setOpen((prev) => !prev);
  const closeMenu = () => setOpen(false);

  return (
    <nav className="sticky top-0 z-40 flex items-center w-full px-4 sm:px-6 lg:px-10 py-3 bg-linear-to-br from-pink-50 via-purple-100 to-blue-50 shadow-md">
      {/* Logo */}
      <h1 className="p-2 text-xl sm:text-2xl lg:text-3xl font-extrabold bg-linear-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
        Fly or not ?
      </h1>

      {/* Desktop Links */}
      <div className="mx-auto">
        <ul className="hidden md:flex gap-8 font-mono font-bold text-gray-800">
          {NAV_ITEMS.map((item) => (
            <li key={item.name}>
              <Link href={item.path} className="hover:text-purple-600 transition">
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Hamburger */}
      <button type="button" onClick={toggleMenu} className="md:hidden text-2xl">
        {open ? <FaTimes /> : <FaBars />}
      </button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="absolute top-full left-0 w-full overflow-hidden bg-linear-to-br from-pink-50 via-purple-100 to-blue-200 shadow-lg"
          >
            <ul className="flex flex-col px-6 items-start gap-4 py-6 font-mono font-bold">
              {NAV_ITEMS.map((item) => (
                <motion.li
                  key={item.name}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.25 }}
                >
                  <Link
                    href={item.path}
                    onClick={closeMenu}
                    className="hover:text-purple-600 transition"
                  >
                    {item.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
