import { motion, easeOut } from "motion/react";
import { useRef } from "react";

function TiltCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  let frame: number | null = null;

  function handleMouseMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;

    if (frame) cancelAnimationFrame(frame);

    frame = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * 6;
      const rotateY = ((x - centerX) / centerX) * -6;

      el.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });
  }

  function handleMouseLeave() {
    const el = ref.current;
    if (!el) return;

    if (frame) cancelAnimationFrame(frame);

    el.style.transform =
      "perspective(1200px) rotateX(0deg) rotateY(0deg) scale(1)";
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="transition-transform duration-300 will-change-transform"
      style={{ transformStyle: "preserve-3d" }}
    >
      {children}
    </div>
  );
}

export default function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const stats = [
    { number: "50+", label: "Projects Completed" },
    { number: "25+", label: "Happy Clients" },
    { number: "5+", label: "Years Experience" },
    { number: "100%", label: "Client Satisfaction" },
  ];

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.6, ease: easeOut },
    }),
  };

  return (
    <section
      id="about"
      ref={containerRef}
      className="py-32 bg-gradient-to-br from-slate-50 to-white relative overflow-hidden"
    >
      {/* Background blobs */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-10 w-64 h-64 bg-blue-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-10 w-64 h-64 bg-purple-200/30 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <motion.h2
              custom={0}
              variants={textVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-5xl md:text-6xl font-light text-slate-900"
            >
              About Us
            </motion.h2>

            <div className="space-y-6">
              {[
                "D&O Collective is a creative digital agency passionate about crafting exceptional web experiences. We combine innovative design thinking with cutting-edge technology to deliver solutions that not only look stunning but perform flawlessly.",
                "Our team of experienced designers and developers work collaboratively to understand your unique needs and translate your vision into digital reality. From concept to launch, we ensure every project exceeds expectations.",
                "We believe in the power of great design to transform businesses and create meaningful connections with users. Let us help you build something extraordinary.",
              ].map((paragraph, i) => (
                <motion.p
                  key={i}
                  custom={i + 1}
                  variants={textVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="text-lg text-slate-600 leading-relaxed"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            <motion.div
              custom={4}
              variants={textVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-wrap gap-4"
            >
              {["Creative Design", "Technical Excellence", "User-Centered Approach"].map(
                (value, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-medium"
                  >
                    {value}
                  </span>
                )
              )}
            </motion.div>
          </motion.div>

          {/* Right glass card with tilt */}
          <TiltCard>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-purple-600/20 rounded-3xl blur-2xl -m-8" />

              {/* Glass Card */}
              <div className="relative backdrop-blur-xl bg-white/40 rounded-3xl p-8 border border-white/30 shadow-2xl">
                <div className="grid grid-cols-2 gap-8">
                  {stats.map((stat, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="text-center"
                    >
                      <motion.div
                        className="text-3xl md:text-4xl font-light text-slate-900 mb-2"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.2 }}
                      >
                        {stat.number}
                      </motion.div>
                      <div className="text-sm text-slate-600 font-medium">
                        {stat.label}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Mission statement */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  viewport={{ once: true }}
                  className="mt-8 pt-8 border-t border-white/20"
                >
                  <h3 className="text-xl font-medium text-slate-900 mb-4">
                    Our Mission
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    To empower businesses through innovative digital solutions
                    that drive growth, enhance user experience, and create
                    lasting impact in the digital landscape.
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
