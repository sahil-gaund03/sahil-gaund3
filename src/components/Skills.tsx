"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence, Variants } from "framer-motion";
import { skillCategories } from "@/data/skills";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.2 },
  },
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("programming");
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  const activeSkills =
    skillCategories.find((cat) => cat.id === activeCategory)?.skills ?? [];

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-32 px-6 md:px-16 lg:px-24 overflow-hidden"
    >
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
            {"// SKILLS"}
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Tech Stack
          </h2>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          className="flex flex-wrap gap-3 mt-10"
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {skillCategories.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`
                  px-4 py-2 rounded-full text-xs uppercase tracking-wider border
                  transition-all duration-300 cursor-pointer
                  ${
                    isActive
                      ? "bg-cyan-500/20 text-cyan-400 border-cyan-500/50"
                      : "bg-white/5 text-gray-400 border-white/10 hover:bg-white/10"
                  }
                `}
                style={{ fontFamily: "'Space Mono', monospace" }}
              >
                {category.name}
              </button>
            );
          })}
        </motion.div>

        {/* Skills Grid */}
        <div className="mt-10 min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {activeSkills.map((skill, index) => (
                <SkillCard
                  key={skill.name}
                  name={skill.name}
                  icon={skill.icon}
                  level={skill.level}
                  index={index}
                  isInView={isInView}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

interface SkillCardProps {
  name: string;
  icon: string;
  level: number;
  index: number;
  isInView: boolean;
}

function SkillCard({ name, icon, level, index, isInView }: SkillCardProps) {
  return (
    <motion.div
      variants={cardVariants}
      className="
        bg-white/[0.03] border border-white/10 rounded-xl p-5
        hover:bg-white/[0.06] hover:border-cyan-500/30
        hover:shadow-[0_0_20px_rgba(6,182,212,0.1)]
        transition-all duration-300 cursor-default group
      "
    >
      {/* Skill Name */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-xl">{icon}</span>
          <span
            className="font-medium text-white"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {name}
          </span>
        </div>
        <span
          className="text-xs text-gray-500"
          style={{ fontFamily: "'Space Mono', monospace" }}
        >
          {level}%
        </span>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-white/10 rounded-full mt-3 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-cyan-400"
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{
            duration: 1,
            ease: "easeOut",
            delay: 0.1 * index,
          }}
        />
      </div>
    </motion.div>
  );
}
