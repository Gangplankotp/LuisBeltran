"use client";
import { motion } from "framer-motion";

export default function About({ id, number }: { id: string, number: string }) {
  return (
    <section id={id} className="w-full h-[100dvh] snap-start snap-always flex flex-col justify-between p-4 sm:p-6 md:p-8 pt-[120px] md:pt-[150px] relative bg-[var(--foreground)] text-[var(--background)]">
      {/* Background Marquee */}
      <div className="absolute top-1/4 left-0 w-full overflow-hidden whitespace-nowrap opacity-5 pointer-events-none select-none">
        <motion.div 
          animate={{ x: [0, -2000] }}
          transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
          className="font-sans text-[30vw] font-bold tracking-tighter uppercase leading-none"
        >
          ARMENIA COLOMBIA UX DESIGN ARMENIA COLOMBIA
        </motion.div>
      </div>

      <div className="w-full max-w-7xl mx-auto h-full flex flex-col justify-center relative z-10">
        <div className="mb-4 sm:mb-8 font-pixel text-xs sm:text-sm tracking-widest uppercase opacity-50">
          [ Sobre Mí ]
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center"
        >
          <div>
            <h2 className="font-sans text-[10vw] md:text-[6vw] font-bold tracking-tighter uppercase leading-[0.9] mb-4 sm:mb-8">
              Diseño con <br/><span className="text-gray-400">Propósito.</span>
            </h2>
            <p className="font-pixel text-base sm:text-lg md:text-xl md:max-w-md tracking-widest opacity-80 leading-relaxed">
              Basado en Armenia, Colombia. Transformo ideas complejas en experiencias digitales intuitivas y atractivas. Mi enfoque fusiona estética minimalista con funcionalidad probada con usuarios.
            </p>
          </div>
          
          <div className="hidden sm:flex justify-center md:justify-end">
            {/* Simple geometric shape or placeholder for a portrait */}
            <div className="w-[40vw] h-[40vw] md:w-[25vw] md:h-[30vw] max-w-[300px] border border-[var(--background)] p-2">
              <div className="w-full h-full bg-[var(--background)] opacity-20 relative overflow-hidden flex items-center justify-center">
                 <span className="font-pixel text-xs tracking-widest opacity-50">[ INSERTE FOTO ]</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="w-full flex justify-between items-end pb-2 sm:pb-4 font-pixel text-[10px] sm:text-xs tracking-widest uppercase opacity-40">
        <span>[ {number} ]</span>
        <span>Contacto ↓</span>
      </div>
    </section>
  );
}
