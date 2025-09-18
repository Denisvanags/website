"use client";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

export default function HeroSection() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      setMouse({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-b from-slate-900 via-indigo-900 to-purple-900"
    >
      {/* ✨ Mouse Glow */}
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full bg-gradient-to-r from-purple-500/30 to-blue-500/30 blur-[150px] pointer-events-none z-0"
        style={{
          left: `${mouse.x * 100}%`,
          top: `${mouse.y * 100}%`,
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* ⭐ Stars */}
      {[...Array(40)].map((_, i) => (
        <motion.div
          key={`star-${i}`}
          className="absolute rounded-full z-0"
          style={{
            width: "2px",
            height: "2px",
            background: "white",
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            boxShadow: "0 0 10px rgba(255,255,255,0.6)",
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [0.7, 1.4, 0.7],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 3,
          }}
        />
      ))}

      {/* 🌟 Hero Content */}
      <div className="relative z-10 max-w-6xl px-6 text-center text-white">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-6xl md:text-7xl lg:text-8xl font-extrabold leading-tight mb-8"
        >
          We design websites for you
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="mx-auto mb-16 max-w-3xl text-lg md:text-xl text-white/80 leading-relaxed font-medium"
        >
          Custom websites built with modern design, fast performance, and smooth
          animations — tailored just for you.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <motion.button
            whileHover={{
              scale: 1.07,
              backgroundColor: "rgba(100,100,100,0.4)",
              boxShadow: "0 0 20px rgba(255,255,255,0.3)",
            }}
            whileTap={{ scale: 0.95 }}
            className="relative px-10 py-4 text-lg font-semibold rounded-2xl text-white shadow-lg transition bg-gray-800/70 backdrop-blur-md border border-white/10"
            onClick={() =>
              document
                .querySelector("#portfolio")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            🚀 Explore Our Work
          </motion.button>

          <motion.button
            whileHover={{
              scale: 1.07,
              backgroundColor: "rgba(120,120,120,0.5)",
              boxShadow: "0 0 15px rgba(255,255,255,0.3)",
            }}
            whileTap={{ scale: 0.95 }}
            className="relative px-10 py-4 text-lg font-semibold rounded-2xl text-white border border-white/20 bg-gray-800/50 hover:bg-gray-600/50 transition backdrop-blur-md shadow-lg"
            onClick={() =>
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            ✨ Contact Us
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
