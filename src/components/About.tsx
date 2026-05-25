"use client";

import { useRef } from "react";
import { motion, useInView, Variants } from "framer-motion";

const techBadges = ["Python", "TensorFlow", "Scikit-learn", "NLP", "Pandas"];

interface StatCard {
  value: string;
  label: string;
  icon: string;
  color: "cyan" | "purple" | "pink" | "blue";
}

const statCards: StatCard[] = [
  { value: "15+", label: "Projects Built", icon: "🚀", color: "cyan" },
  { value: "22+", label: "Certifications", icon: "✅", color: "purple" },
  { value: "3", label: "Virtual Internships", icon: "💼", color: "pink" },
  { value: "5", label: "IBM Verified Badges", icon: "🛡️", color: "blue" },
];

const colorMap = {
  cyan: {
    gradient: "from-cyan-400 to-cyan-600",
    shadow: "hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]",
    iconBg: "text-cyan-400/20",
  },
  purple: {
    gradient: "from-purple-400 to-purple-600",
    shadow: "hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]",
    iconBg: "text-purple-400/20",
  },
  pink: {
    gradient: "from-pink-400 to-pink-600",
    shadow: "hover:shadow-[0_0_30px_rgba(236,72,153,0.15)]",
    iconBg: "text-pink-400/20",
  },
  blue: {
    gradient: "from-blue-400 to-blue-600",
    shadow: "hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]",
    iconBg: "text-blue-400/20",
  },
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-32 px-6 md:px-16 lg:px-24 overflow-hidden"
    >
      {/* Background radial gradient glow */}
      <div
        className="pointer-events-none absolute top-0 right-0 w-[600px] h-[600px]"
        style={{
          background:
            "radial-gradient(circle at 70% 20%, rgba(6,182,212,0.08) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p
            className="text-cyan-400 text-xs tracking-[0.3em] uppercase mb-4"
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            {"// ABOUT"}
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Neural Origins
          </h2>
        </motion.div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-16">
          {/* LEFT — Narrative Text */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <motion.p
              variants={fadeUpVariants}
              className="text-gray-400 leading-relaxed text-lg"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              I&apos;m Sahil Gaund, an AI &amp; Machine Learning Developer
              passionate about building intelligent systems that solve
              real-world problems. My journey spans from foundational computer
              science to cutting-edge generative AI.
            </motion.p>

            <motion.p
              variants={fadeUpVariants}
              className="text-gray-400 leading-relaxed text-lg mt-6"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              With expertise in Python, TensorFlow, and NLP, I specialize in
              developing predictive models, data analytics pipelines, and
              AI-driven applications. My work bridges the gap between raw data
              and actionable intelligence.
            </motion.p>

            {/* Tech Badges */}
            <motion.div
              variants={fadeUpVariants}
              className="flex flex-wrap gap-3 mt-8"
            >
              {techBadges.map((badge) => (
                <span
                  key={badge}
                  className="bg-white/5 border border-white/10 px-3 py-1 text-xs text-gray-400 rounded-full"
                  style={{ fontFamily: "'Space Mono', monospace" }}
                >
                  {badge}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT — Stat Cards 2x2 Grid */}
          <motion.div
            className="grid grid-cols-2 gap-4"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {statCards.map((card) => {
              const colors = colorMap[card.color];
              return (
                <motion.div
                  key={card.label}
                  variants={cardVariants}
                  className={`
                    relative bg-white/5 backdrop-blur-xl border border-white/10
                    rounded-2xl p-6 overflow-hidden
                    hover:-translate-y-[2px] ${colors.shadow}
                    transition-all duration-300 cursor-default group
                  `}
                >
                  {/* Background icon */}
                  <span
                    className={`absolute top-3 right-3 text-5xl ${colors.iconBg} select-none transition-all duration-300 group-hover:scale-110`}
                  >
                    {card.icon}
                  </span>

                  {/* Number */}
                  <p
                    className={`text-4xl font-bold bg-gradient-to-r ${colors.gradient} bg-clip-text text-transparent`}
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {card.value}
                  </p>

                  {/* Label */}
                  <p
                    className="text-sm text-gray-500 mt-1"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {card.label}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
