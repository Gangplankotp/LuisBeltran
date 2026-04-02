"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function MenuOverlay({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const menuVariants = {
    closed: { y: "-100%", transition: { ease: [0.76, 0, 0.24, 1], duration: 0.8 } },
    open: { y: "0%", transition: { ease: [0.76, 0, 0.24, 1], duration: 0.8 } }
  };

  const navLinks = [
    { name: "Inicio", href: "#hero" },
    { name: "Servicios UX", href: "#services" },
    { name: "Sobre Mí", href: "#about" },
    { name: "Contacto", href: "#footer" }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial="closed"
          animate="open"
          exit="closed"
          variants={menuVariants}
          className="fixed inset-0 z-[60] bg-[var(--foreground)] text-[var(--background)] flex items-center justify-center"
        >
          {/* Close button */}
          <button 
            onClick={onClose}
            className="absolute top-4 sm:top-6 md:top-8 right-4 sm:right-6 md:right-8 font-pixel text-xs sm:text-sm tracking-widest uppercase hover:opacity-70 transition-opacity"
          >
            [ Cerrar ]
          </button>

          <div className="flex flex-col items-center justify-center text-center space-y-6 sm:space-y-10">
            {navLinks.map((link, i) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: 0.4 + (i * 0.1), ease: "easeOut" }}
              >
                <Link 
                  href={link.href} 
                  onClick={onClose}
                  className="font-sans text-4xl sm:text-6xl md:text-8xl font-medium tracking-tighter hover:italic transition-all duration-300 transform"
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="absolute bottom-6 md:bottom-12 w-full flex justify-center text-center">
            <span className="font-pixel text-[10px] md:text-xs tracking-[0.2em] uppercase opacity-50">
              Diseñador UX Web y App - Armenia
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
