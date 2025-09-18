"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";

function GlassSurface({ className = "" }: { className?: string }) {
  return (
    <div
      className={`rounded-full ${className}`}
      style={{
        background: "rgba(255, 255, 255, 0.15)",
        backdropFilter: "blur(30px) saturate(180%)",
        WebkitBackdropFilter: "blur(30px) saturate(180%)",
        border: "1px solid rgba(255, 255, 255, 0.25)",
        boxShadow:
          "inset 0 1px 2px rgba(255,255,255,0.3), 0 8px 24px rgba(0,0,0,0.35)",
      }}
    />
  );
}

export default function Navigation() {
  const [activeItem, setActiveItem] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home", href: "#hero" },
    { id: "portfolio", label: "Portfolio", href: "#portfolio" },
    { id: "services", label: "Services", href: "#services" },
    { id: "about", label: "About", href: "#about" },
    { id: "contact", label: "Contact", href: "#contact" },
  ];

  const scrollToSection = (href: string, id: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => setActiveItem(id), 800);
      setMenuOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 160;
      for (const item of navItems) {
        const el = document.querySelector(item.href) as HTMLElement;
        if (
          el &&
          el.offsetTop <= scrollY &&
          el.offsetTop + el.offsetHeight > scrollY
        ) {
          setActiveItem(item.id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Desktop Dock */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="hidden md:flex fixed top-6 left-1/2 -translate-x-1/2 z-50 max-w-3xl w-full justify-center"
      >
        <div
          className="inline-flex items-center gap-6 px-8 py-3 rounded-full border border-white/20 shadow-2xl backdrop-blur-2xl"
          style={{
            background: "rgba(0,0,0,0.45)",
            boxShadow: "0 12px 32px rgba(0,0,0,0.45)",
          }}
        >
          {navItems.map((item) => (
            <motion.button
              key={item.id}
              onClick={() => scrollToSection(item.href, item.id)}
              className={`relative px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
                activeItem === item.id
                  ? "text-white"
                  : "text-white/70 hover:text-white"
              }`}
              whileHover={{ scale: 1.15 }}
              transition={{ duration: 0.2 }}
            >
              {activeItem === item.id && (
                <motion.div
                  layoutId="navActiveGlass"
                  transition={{
                    type: "spring",
                    bounce: 0.25,
                    duration: 0.6,
                  }}
                  className="absolute inset-0 flex items-center justify-center rounded-full"
                >
                  <GlassSurface className="w-full h-full" />
                </motion.div>
              )}
              <span className="relative z-10">{item.label}</span>
            </motion.button>
          ))}
        </div>
      </motion.nav>

      {/* Mobile Mini Dock */}
      <motion.nav
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex md:hidden fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-sm px-4 flex-col items-center"
      >
        {/* Dock bar */}
        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-white/20 backdrop-blur-2xl shadow-xl text-white font-semibold text-sm tracking-wide"
          style={{
            background: "rgba(0,0,0,0.45)",
            boxShadow: "0 8px 28px rgba(0,0,0,0.45)",
          }}
        >
          <Menu className="w-5 h-5 text-white" />
          Menu
        </button>

        {/* Dropdown */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 10 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="mt-3 w-full rounded-2xl border border-white/20 backdrop-blur-2xl shadow-xl overflow-hidden"
              style={{
                background: "rgba(0,0,0,0.45)",
                boxShadow: "0 8px 28px rgba(0,0,0,0.45)",
              }}
            >
              {navItems.map((item) => (
                <motion.button
                  key={item.id}
                  onClick={() => scrollToSection(item.href, item.id)}
                  className={`w-full px-6 py-3 text-left text-sm font-medium transition-colors ${
                    activeItem === item.id
                      ? "text-white bg-white/10"
                      : "text-white/70 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
