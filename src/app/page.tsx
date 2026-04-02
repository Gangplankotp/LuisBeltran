"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";

// ═══════════════════════════════════════════════════
// DATOS: Los "slides" (secciones 01→04)
// ═══════════════════════════════════════════════════
const SLIDES = [
  {
    id: "01",
    marquee: "Wireframing",
    sub: "Estructuro experiencias antes de construirlas.",
  },
  {
    id: "02",
    marquee: "UI Design",
    sub: "Interfaces que enamoran a la primera vista.",
  },
  {
    id: "03",
    marquee: "Prototyping",
    sub: "Ideas que se sienten reales desde el primer día.",
  },
  {
    id: "04",
    marquee: "User Research",
    sub: "Decisiones respaldadas por personas reales.",
  },
];

// Los 3 colores del sitio
type Theme = "cream" | "black" | "blue";
const THEMES: { key: Theme; label: string; next: Theme }[] = [
  { key: "cream", label: "Versión Clara", next: "black" },
  { key: "black", label: "Versión Oscura", next: "blue" },
  { key: "blue", label: "Versión Azul", next: "cream" },
];

// ═══════════════════════════════════════════════════
// MARQUEE: texto de fondo que se mueve infinitamente
// ═══════════════════════════════════════════════════
function Marquee({ text }: { text: string }) {
  const repetitions = 6;
  const repeated = Array(repetitions).fill(null).map((_, i) => (
    <span key={i} className="inline-block px-8 md:px-16 uppercase font-bold tracking-tight select-none">
      {text}
      <span className="inline-block w-4 md:w-8 opacity-30 mx-4">·</span>
    </span>
  ));

  return (
    <div className="w-full overflow-hidden whitespace-nowrap">
      <motion.div
        className="inline-block"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
        style={{ willChange: "transform" }}
      >
        {repeated}
        {repeated}
      </motion.div>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// MENU OVERLAY
// ═══════════════════════════════════════════════════
const MENU_LINKS = [
  { label: "Inicio", href: "#" },
  { label: "Sobre Mí", href: "#" },
  { label: "Servicios", href: "#" },
  { label: "Contacto", href: "#" },
];

function MenuOverlay({
  open,
  onClose,
  theme,
  onThemeChange,
}: {
  open: boolean;
  onClose: () => void;
  theme: Theme;
  onThemeChange: (t: Theme) => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ y: "-100%" }}
          animate={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 flex flex-col"
          style={{ background: "var(--bg)", color: "var(--fg)" }}
        >
          {/* Header del menú */}
          <div
            className="flex justify-between items-center px-8 md:px-16 shrink-0"
            style={{ height: "clamp(40px, 5vh, 60px)", borderBottom: "1px solid var(--border-color)" }}
          >
            <span style={{ fontFamily: "var(--font-main)", fontSize: "clamp(11px, 1.3vw, 14px)", letterSpacing: "0.05em" }}>
              J. Beltrán — UX
            </span>
            <button
              onClick={onClose}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.5")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
              style={{ fontSize: "clamp(11px, 1.3vw, 14px)", letterSpacing: "0.05em", cursor: "none" }}
            >
              Cerrar
            </button>
          </div>

          {/* Links */}
          <div className="flex-1 flex flex-col justify-center">
            {MENU_LINKS.map((link, i) => (
              <motion.div
                key={link.label}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.08 }}
                style={{ borderBottom: "1px solid var(--border-color)" }}
                className="group overflow-hidden px-4 md:px-12"
              >
                <a
                  href={link.href}
                  onClick={onClose}
                  className="flex items-center w-full px-4 md:px-8 transition-all duration-300"
                  style={{
                    height: "clamp(60px, 12vh, 120px)",
                    cursor: "none",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.paddingLeft = "clamp(20px, 4vw, 48px)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.paddingLeft = "";
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-main)",
                      fontSize: "clamp(32px, 7vw, 100px)",
                      fontWeight: 700,
                      letterSpacing: "-0.04em",
                      lineHeight: 1,
                    }}
                  >
                    {link.label}
                  </span>
                </a>
              </motion.div>
            ))}
          </div>

          {/* Footer del menú: selector de color */}
          <div
            className="flex justify-between items-center px-8 md:px-16 shrink-0"
            style={{
              height: "clamp(48px, 7vh, 80px)",
              borderTop: "1px solid var(--border-color)",
              fontSize: "clamp(10px, 1.1vw, 13px)",
              letterSpacing: "0.05em",
            }}
          >
            <span style={{ opacity: 0.6 }}>Cambiar Color</span>
            <div className="flex gap-4 items-center">
              {(["cream", "black", "blue"] as Theme[]).map((t) => (
                <button
                  key={t}
                  onClick={() => onThemeChange(t)}
                  style={{
                    width: "clamp(20px, 2.5vw, 28px)",
                    height: "clamp(20px, 2.5vw, 28px)",
                    borderRadius: "50%",
                    background:
                      t === "cream" ? "#EDE8DF" : t === "black" ? "#06090f" : "#0015ff",
                    border:
                      theme === t
                        ? "2px solid var(--fg)"
                        : "2px solid transparent",
                    cursor: "none",
                    transition: "border 0.2s",
                  }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ═══════════════════════════════════════════════════
// PÁGINA PRINCIPAL
// ═══════════════════════════════════════════════════
export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [prevSlide, setPrevSlide] = useState(0);
  const [theme, setTheme] = useState<Theme>("cream");
  const [menuOpen, setMenuOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [cursorExpanded, setCursorExpanded] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartY = useRef(0);
  const wheelAccumRef = useRef(0);
  const lastWheelTime = useRef(0);

  // Aplicar tema al html
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Cursor personalizado
  useEffect(() => {
    const move = (e: MouseEvent) => setCursorPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  // Navegación entre slides
  const goTo = useCallback(
    (dir: 1 | -1) => {
      if (isAnimating || menuOpen) return;
      const next = currentSlide + dir;
      if (next < 0 || next >= SLIDES.length) return;
      setIsAnimating(true);
      setPrevSlide(currentSlide);
      setCurrentSlide(next);
      setTimeout(() => setIsAnimating(false), 900);
    },
    [currentSlide, isAnimating, menuOpen]
  );

  // Wheel con umbral para evitar sobre-disparo
  const onWheel = useCallback(
    (e: WheelEvent) => {
      e.preventDefault();
      const now = Date.now();
      
      // Delay mínimo entre slides (800ms)
      if (now - lastWheelTime.current < 800) return;
      
      wheelAccumRef.current += e.deltaY;
      
      if (Math.abs(wheelAccumRef.current) > 50) {
        lastWheelTime.current = now;
        wheelAccumRef.current = 0;
        goTo(e.deltaY > 0 ? 1 : -1);
      }
    },
    [goTo]
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [onWheel]);

  // Touch
  const onTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  }, []);

  const onTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      const diff = touchStartY.current - e.changedTouches[0].clientY;
      if (Math.abs(diff) > 40) goTo(diff > 0 ? 1 : -1);
    },
    [goTo]
  );

  // Keyboard
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") goTo(1);
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") goTo(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goTo]);

  const slide = SLIDES[currentSlide];
  const totalSlides = SLIDES.length;
  const progress = ((currentSlide + 1) / totalSlides) * 100;

  // Dirección de la animación
  const direction = currentSlide >= prevSlide ? 1 : -1;

  const themeInfo = THEMES.find((t) => t.key === theme)!;

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full overflow-hidden select-none"
      style={{ background: "var(--bg)", color: "var(--fg)", cursor: "none" }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* ── Cursor Personalizado ─────────────────────── */}
      <div
        className={`cursor ${cursorExpanded ? "expanded" : ""}`}
        style={{ left: cursorPos.x, top: cursorPos.y }}
      />

      {/* ── HEADER: Menu | Versión | Contact ─────────── */}
      <header
        className="fixed top-0 left-0 right-0 z-40 flex justify-between items-center px-8 md:px-16"
        style={{
          height: "clamp(40px, 5vh, 56px)",
          borderBottom: "1px solid var(--border-color)",
        }}
      >
        <button
          onClick={() => setMenuOpen(true)}
          className="transition-opacity"
          style={{ fontSize: "clamp(11px, 1.2vw, 14px)", letterSpacing: "0.06em", cursor: "none" }}
          onMouseEnter={() => setCursorExpanded(true)}
          onMouseLeave={() => setCursorExpanded(false)}
        >
          Menu
        </button>
        <button
          onClick={() => {
            const nextTheme = themeInfo.next;
            setTheme(nextTheme);
          }}
          className="transition-opacity hover:opacity-60"
          style={{ fontSize: "clamp(11px, 1.2vw, 14px)", letterSpacing: "0.06em", cursor: "none" }}
          onMouseEnter={() => setCursorExpanded(true)}
          onMouseLeave={() => setCursorExpanded(false)}
        >
          {themeInfo.label}
        </button>
        <a
          href="mailto:hola@juanbeltran.co"
          style={{ fontSize: "clamp(11px, 1.2vw, 14px)", letterSpacing: "0.06em", cursor: "none" }}
          className="transition-opacity hover:opacity-60"
          onMouseEnter={() => setCursorExpanded(true)}
          onMouseLeave={() => setCursorExpanded(false)}
        >
          Contacto
        </a>
      </header>

      {/* ═══════════════════════════════════════════════
          PANEL 1 (FIJO): Nombre gigante
      ════════════════════════════════════════════════ */}
      <div
        className="absolute left-0 right-0 overflow-hidden"
        style={{
          top: "clamp(40px, 5vh, 56px)",
          height: "clamp(100px, 28vh, 240px)",
          borderBottom: "1px solid var(--border-color)",
          display: "flex",
          alignItems: "center",
        }}
      >
        <Marquee text="Juan Beltrán" />
      </div>

      {/* ═══════════════════════════════════════════════
          PANEL 2 (FIJO): Contador + Barra + Tagline
      ════════════════════════════════════════════════ */}
      <div
        className="absolute left-0 right-0"
        style={{
          top: "calc(clamp(40px, 5vh, 56px) + clamp(100px, 28vh, 240px))",
          height: "clamp(70px, 20vh, 160px)",
          borderBottom: "1px solid var(--border-color)",
          display: "flex",
          alignItems: "center",
          padding: "0 clamp(32px, 6vw, 80px)",
        }}
      >
        {/* Número actual */}
        <div
          style={{
            fontSize: "clamp(36px, 7vw, 100px)",
            fontWeight: 700,
            letterSpacing: "-0.04em",
            lineHeight: 1,
            width: "clamp(70px, 12vw, 150px)",
            flexShrink: 0,
          }}
        >
          <AnimatePresence mode="popLayout">
            <motion.span
              key={slide.id}
              initial={{ opacity: 0, y: direction * 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: direction * -20 }}
              transition={{ duration: 0.5 }}
              className="block"
            >
              {String(currentSlide + 1).padStart(2, "0")}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Centro: tagline + barra */}
        <div className="flex-1 flex flex-col items-center gap-2 md:gap-4 px-4 md:px-8">
          <AnimatePresence mode="popLayout">
            <motion.p
              key={slide.sub}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.6, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              style={{
                fontSize: "clamp(10px, 1.2vw, 14px)",
                letterSpacing: "0.04em",
                textAlign: "center",
              }}
              className="hidden sm:block absolute top-[15%] md:top-[10%]"
            >
              {slide.sub}
            </motion.p>
          </AnimatePresence>

          {/* Barra de progreso */}
          <div
            className="w-full relative mt-2 md:mt-4"
            style={{
              height: "2px",
              background: "var(--border-color)",
            }}
          >
            <motion.div
              style={{ background: "var(--fg)" }}
              className="absolute left-0 top-0 h-full"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
            />
          </div>

          <div
            className="flex justify-between w-full mt-1"
            style={{ fontSize: "clamp(9px, 1vw, 12px)", letterSpacing: "0.08em", opacity: 0.5 }}
          >
            <span>Desliza</span>
            <span>Para</span>
            <span>Descubrir</span>
          </div>
        </div>

        {/* Total */}
        <div
          style={{
            fontSize: "clamp(36px, 7vw, 100px)",
            fontWeight: 700,
            letterSpacing: "-0.04em",
            lineHeight: 1,
            width: "clamp(70px, 12vw, 150px)",
            textAlign: "right",
            opacity: 0.35,
            flexShrink: 0,
          }}
        >
          {String(totalSlides).padStart(2, "0")}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════
          PANEL 3 (DINÁMICO): Marquesina gigante
      ════════════════════════════════════════════════ */}
      <div
        className="absolute left-0 right-0 bottom-0 overflow-hidden"
        style={{
          top:
            "calc(clamp(40px, 5vh, 56px) + clamp(100px, 28vh, 240px) + clamp(70px, 20vh, 160px))",
        }}
      >
        <AnimatePresence custom={direction}>
          <motion.div
            key={slide.id}
            custom={direction}
            initial={{ y: direction * 100 + "%" }}
            animate={{ y: "0%" }}
            exit={{ y: direction * -100 + "%" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-0 flex items-center overflow-hidden"
            onMouseEnter={() => setCursorExpanded(true)}
            onMouseLeave={() => setCursorExpanded(false)}
            style={{ zIndex: currentSlide }}
          >
            <div
              style={{
                fontSize: "clamp(70px, 16vw, 220px)",
                fontWeight: 700,
                letterSpacing: "-0.04em",
                lineHeight: 1,
                cursor: "none",
                width: "100%",
                padding: "0 clamp(16px, 4vw, 60px)"
              }}
            >
              <Marquee text={slide.marquee} />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── MENU OVERLAY ─────────────────────────────── */}
      <MenuOverlay
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        theme={theme}
        onThemeChange={(t) => {
          setTheme(t);
          document.documentElement.setAttribute("data-theme", t);
        }}
      />
    </div>
  );
}
