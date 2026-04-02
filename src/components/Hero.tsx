"use client";
import { motion } from "framer-motion";

export default function Hero({ id, number }: { id: string, number: string }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.15, delayChildren: 0.1 } 
    }
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { ease: [0.76, 0, 0.24, 1], duration: 1.2 } }
  };

  return (
    <section id={id} className="w-full h-[100dvh] snap-start snap-always flex flex-col justify-between p-4 sm:p-6 md:p-8 pt-[120px] md:pt-[150px]">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
        className="w-full h-full flex flex-col justify-center"
      >
        <div className="overflow-hidden">
          <motion.h1 variants={itemVariants} className="font-sans text-[20vw] md:text-[14vw] leading-[0.8] tracking-[-0.04em] uppercase font-bold text-[var(--foreground)]">
            HOLA.
          </motion.h1>
        </div>
        <div className="overflow-hidden mt-1 sm:mt-2">
          <motion.h2 variants={itemVariants} className="font-sans text-[14vw] md:text-[10vw] leading-[0.85] tracking-tighter uppercase text-[var(--foreground)] opacity-90 font-medium">
            Soy Juan Beltrán
          </motion.h2>
        </div>
        <div className="overflow-hidden mt-8 sm:mt-12 md:mt-16">
          <motion.p variants={itemVariants} className="font-pixel text-lg sm:text-2xl md:text-3xl max-w-sm sm:max-w-xl md:max-w-2xl tracking-[0.1em] sm:tracking-[0.15em] opacity-80 leading-relaxed">
            Resuelvo problemas. Sí, soy Diseñador UX de interfaces y aplicaciones web.
          </motion.p>
        </div>
      </motion.div>

      {/* Progress / Scroll Indicator */}
      <div className="w-full flex justify-between items-end pb-2 sm:pb-4 font-pixel text-[10px] sm:text-xs tracking-widest uppercase opacity-40">
        <span>[ {number} ]</span>
        <span className="animate-pulse">Desliza o Haz Scroll ↓</span>
      </div>
    </section>
  );
}
