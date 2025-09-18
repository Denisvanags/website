"use client";

import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

import laraScriptImage from "../assets/535cb11388f9244385a38ac66b992aa139029ed6.png";
import replikaImage from "../assets/feccfab8a098a8af9fe2aa8ea36123844d462f9c.png";
import dogGroomingImage from "../assets/screencapture-figma-make-iGrWvDWsK7mP96LjNpvS3U-Dog-Grooming-Website-2025-09-17-11_24_49.png";
import exteriorCleaningImage from "../assets/screencapture-exteriorcleaningco-co-uk-2025-09-17-11_37_04.png"; // ✅ new image
import paymentPlatformImage from "../assets/2bf19627897b76bb60f53131e16f2a378852aa5d.png";
import premiumBrandImage from "../assets/4466d8e5abdaea69bddc42653ab7bd6f36f4fd44.png";

/* ---------- data ---------- */
const projects = [
  {
    id: 1,
    img: laraScriptImage,
    tag: "Framework",
    tagColor: "bg-purple-500/20 text-purple-600",
    title: "Larascript Framework",
    desc: "Modern PHP framework website with comprehensive documentation and code examples.",
  },
  {
    id: 2,
    img: replikaImage,
    tag: "AI Platform",
    tagColor: "bg-blue-500/20 text-blue-600",
    title: "Replika AI Companion",
    desc: "AI companion platform with immersive 3D characters and interactive storytelling features.",
  },
  {
    id: 3,
    img: dogGroomingImage,
    tag: "Business Website",
    tagColor: "bg-green-500/20 text-green-600",
    title: "Dog Grooming Website",
    desc: "Professional dog grooming website with modern design, clear service details, and customer-focused layout.",
  },
  {
    id: 4,
    img: exteriorCleaningImage, // ✅ replaced Pro Construction
    tag: "Corporate",
    tagColor: "bg-red-500/20 text-red-600",
    title: "Exterior Cleaning Co",
    desc: "Exterior cleaning services website featuring a modern design and professional branding for a service-focused business.",
  },
  {
    id: 5,
    img: paymentPlatformImage,
    tag: "Fintech",
    tagColor: "bg-indigo-500/20 text-indigo-600",
    title: "Global Payment Solutions",
    desc: "Advanced payment platform for global contractors and freelancers with automated compliance and seamless workflows.",
  },
  {
    id: 6,
    img: premiumBrandImage,
    tag: "Premium",
    tagColor: "bg-amber-500/20 text-amber-600",
    title: "Vanilla Ice Premium",
    desc: "Luxurious artisan ice cream brand website featuring elegant design and premium storytelling.",
  },
] as const;

/* ---------- ProjectsShowcase ---------- */
export default function ProjectsShowcase() {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (expandedId !== null && !isMobile) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [expandedId, isMobile]);

  return (
    <section
      id="portfolio"
      className="py-20 bg-gradient-to-b from-white to-slate-50 relative bg-[rgba(209,190,229,1)]"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6"
          >
            Some of our work
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed"
          >
            Showcasing our latest work and creative solutions for businesses
            across various industries.
          </motion.p>
        </div>

        {/* Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((p) => (
            <ProjectCard
              key={p.id}
              project={p}
              onClick={() => !isMobile && setExpandedId(p.id)} // ✅ only desktop opens overlay
              isMobile={isMobile}
            />
          ))}
        </motion.div>
      </div>

      {/* Expanded overlay */}
      <AnimatePresence>
        {!isMobile && expandedId !== null && (
          <ExpandedOverlay
            project={projects.find((x) => x.id === expandedId)!}
            onClose={() => setExpandedId(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

/* ---------- ProjectCard ---------- */
function ProjectCard({
  project,
  onClick,
  isMobile,
}: {
  project: (typeof projects)[number];
  onClick: () => void;
  isMobile: boolean;
}) {
  const [transform, setTransform] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (isMobile) return; // ✅ disable tilt on mobile
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    setTransform({ rotateX, rotateY });
  };

  const resetTilt = () => {
    if (!isMobile) setTransform({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.div
      className="relative overflow-hidden rounded-2xl shadow-xl transition-all duration-500 bg-white backdrop-blur-md border border-white/30"
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      onClick={onClick}
      style={{
        cursor: isMobile ? "default" : "pointer",
        transform: isMobile
          ? "none"
          : `perspective(1000px) rotateX(${transform.rotateX}deg) rotateY(${transform.rotateY}deg)`,
        transition: "transform 0.2s ease-out",
      }}
    >
      <div className="aspect-[4/3] overflow-hidden">
        <ImageWithFallback
          src={project.img}
          alt={project.title}
          className="w-full h-full object-cover object-top"
        />
      </div>
      <div className="p-6 bg-white">
        <span
          className={`flex px-3 py-1 ${project.tagColor} text-sm font-medium rounded-full mb-3`}
        >
          {project.tag}
        </span>
        <h3 className="text-slate-900 text-xl font-semibold mb-2">
          {project.title}
        </h3>
        <p className="text-slate-600 text-sm">{project.desc}</p>
      </div>
    </motion.div>
  );
}

/* ---------- ExpandedOverlay ---------- */
function ExpandedOverlay({
  project,
  onClose,
}: {
  project: (typeof projects)[number];
  onClose: () => void;
}) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="hidden lg:flex fixed inset-0 z-50 items-center justify-center bg-black/60"
    >
      <motion.div
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.96, opacity: 0 }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        onClick={(e) => e.stopPropagation()}
        onMouseLeave={onClose}
        className="relative max-h-[90vh] max-w-[85vw] w-full overflow-auto rounded-2xl shadow-2xl bg-white"
      >
        <button
          onClick={onClose}
          className="absolute right-3 top-3 z-10 rounded-full bg-white/90 hover:bg-white px-2 py-1 text-sm font-semibold shadow-md"
          aria-label="Close"
        >
          ✕
        </button>
        <img
          src={project.img}
          alt={project.title}
          className="block w-full h-auto object-contain"
        />
      </motion.div>
    </motion.div>
  );
}
