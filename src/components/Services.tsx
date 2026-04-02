"use client";
import { motion } from "framer-motion";

export default function Services({ id, number }: { id: string, number: string }) {
  const services = [
    "Wireframing",
    "UI Design",
    "Prototyping",
    "User Research"
  ];

  return (
    <section id={id} className="w-full h-[100dvh] snap-start snap-always flex flex-col justify-between p-4 sm:p-6 md:p-8 pt-[120px] md:pt-[150px] relative">
      <div className="w-full h-full flex flex-col justify-center">
        <div className="mb-4 sm:mb-8 font-pixel text-xs sm:text-sm tracking-widest uppercase opacity-50">
          [ Áreas de Especialidad ]
        </div>
        
        <div className="flex flex-col gap-0 md:gap-2 border-t border-[var(--color-divider)]">
          {services.map((service, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
              className="group border-b border-[var(--color-divider)] py-4 sm:py-6 relative overflow-hidden transition-colors hover:bg-[var(--foreground)] hover:text-[var(--background)] cursor-crosshair flex items-center justify-between"
            >
              <h3 className="font-sans text-[12vw] sm:text-[9vw] md:text-[7vw] lg:text-[6vw] font-bold tracking-tighter uppercase leading-none z-10">
                {service}
              </h3>
              
              {/* Arrow Icon that appears on hover/visible on mobile */}
              <div className="opacity-30 sm:opacity-0 group-hover:opacity-100 transition-opacity z-10 pr-2 sm:pr-8">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[8vw] sm:w-[5vw]">
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Progress / Scroll Indicator */}
      <div className="w-full flex justify-between items-end pb-2 sm:pb-4 font-pixel text-[10px] sm:text-xs tracking-widest uppercase opacity-40">
        <span>[ {number} ]</span>
        <span>Continúa ↓</span>
      </div>
    </section>
  );
}
