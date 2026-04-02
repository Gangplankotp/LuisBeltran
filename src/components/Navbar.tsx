"use client";

import { useState, useEffect } from "react";
import MenuOverlay from "./MenuOverlay";
import Link from "next/link";

export default function Navbar() {
  const [theme, setTheme] = useState("light");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <>
      {/* 
        Using mix-blend-difference with text-white creates that magical inverse color effect
        when scrolling over light/dark sections.
      */}
      <nav className="fixed top-0 left-0 w-full p-4 sm:p-6 md:p-8 flex justify-between items-start z-50 pointer-events-none">
        
        {/* Left Side: Logo */}
        <div className="pointer-events-auto mix-blend-difference text-white">
          <Link href="/" className="font-pixel text-[16px] sm:text-[18px] md:text-xl tracking-widest uppercase hover:opacity-70 transition-opacity">
            J.Beltrán
          </Link>
        </div>
        
        {/* Right Side: Controls */}
        <div className="flex flex-col items-end gap-1 md:gap-2 font-pixel text-[10px] sm:text-xs tracking-widest uppercase pointer-events-auto mix-blend-difference text-white">
          <button 
            onClick={toggleTheme}
            className="hover:opacity-70 transition-opacity text-right"
          >
            {theme === "light" ? "[ Theme : Blanco ]" : "[ Theme : Negro ]"}
          </button>
          
          <button 
            onClick={() => setIsMenuOpen(true)}
            className="hover:opacity-70 transition-opacity text-right mt-2 md:mt-1"
          >
            [ Menú ]
          </button>
        </div>
      </nav>

      <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}
