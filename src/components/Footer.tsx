"use client";
import { motion } from "framer-motion";

export default function Footer({ id, number }: { id: string, number: string }) {
  return (
    <section id={id} className="w-full h-[100dvh] snap-start snap-always flex flex-col justify-between p-4 sm:p-6 md:p-8 pt-[120px] md:pt-[150px] relative">
      <div className="w-full flex-1 flex flex-col justify-center items-center text-center">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          className="font-pixel text-sm sm:text-base md:text-xl tracking-[0.2em] uppercase mb-4 sm:mb-8 opacity-50"
        >
          ¿Tienes un proyecto en mente?
        </motion.p>
        
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.5 }}
          className="font-sans text-[12vw] sm:text-[10vw] md:text-[8vw] font-bold tracking-tighter uppercase leading-none hover:italic transition-all duration-300 cursor-pointer"
        >
          <a href="mailto:hola@juanbeltran.com" className="border-b-4 sm:border-b-8 border-[var(--foreground)] pb-2 sm:pb-4">
            CONTÁCTAME
          </a>
        </motion.h2>

        <div className="mt-16 sm:mt-24 flex flex-wrap justify-center gap-6 sm:gap-12 font-pixel text-xs sm:text-sm tracking-widest uppercase">
          <a href="#" className="hover:opacity-50 transition-opacity">[ LinkedIn ]</a>
          <a href="#" className="hover:opacity-50 transition-opacity">[ Behance ]</a>
          <a href="#" className="hover:opacity-50 transition-opacity">[ Dribbble ]</a>
        </div>
      </div>

      <div className="w-full flex flex-col sm:flex-row justify-between items-center sm:items-end gap-4 pb-2 sm:pb-4 font-pixel text-[10px] sm:text-xs tracking-widest uppercase opacity-40">
        <div>© {new Date().getFullYear()} Juan Beltrán</div>
        <div>Armenia, Colombia 🇨🇴</div>
        <div>[ {number} ]</div>
      </div>
    </section>
  );
}
