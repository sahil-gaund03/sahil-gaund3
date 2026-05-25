"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  projects,
  allCategories,
  categoryLabels,
  type Category,
  type Project,
} from "@/data/projects";

const accentIconColor: Record<string, string> = {
  cyan: "text-cyan-400",
  purple: "text-purple-400",
  pink: "text-pink-400",
  indigo: "text-indigo-400",
  emerald: "text-emerald-400",
};

const accentBorderHover: Record<string, string> = {
  cyan: "hover:border-cyan-500/30",
  purple: "hover:border-purple-500/30",
  pink: "hover:border-pink-500/30",
  indigo: "hover:border-indigo-500/30",
  emerald: "hover:border-emerald-500/30",
};

function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.a
      layout
      href={project.githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`block bg-white/[0.03] border border-white/10 rounded-xl p-6 hover:bg-white/[0.06] ${accentBorderHover[project.accentColor]} transition-all duration-300 group`}
    >
      {/* Top Row */}
      <div className="flex items-center justify-between">
        <span
          className={`material-symbols-outlined text-2xl ${accentIconColor[project.accentColor]}`}
        >
          {project.icon}
        </span>
        <span className="text-xs font-mono text-gray-600">
          {categoryLabels[project.category]}
        </span>
      </div>

      {/* Title */}
      <h4 className="text-lg font-semibold text-white mt-3 font-[family-name:var(--font-space-grotesk)]">
        {project.title}
      </h4>

      {/* Description */}
      <p className="text-sm text-gray-400 mt-2 line-clamp-2">
        {project.description}
      </p>

      {/* Bottom */}
      <div className="flex justify-between items-center mt-4 pt-4 border-t border-white/10">
        <div className="flex gap-1.5 flex-wrap">
          {project.techStack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="bg-white/5 border border-white/10 text-[10px] font-mono text-gray-500 px-2 py-0.5 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>
        <span className="text-gray-600 group-hover:text-cyan-400 transition-colors duration-300 text-lg">
          →
        </span>
      </div>
    </motion.a>
  );
}

export default function AllProjects() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-60px" });

  const filtered =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="px-6 md:px-16 lg:px-24 pb-32">
      <motion.div
        ref={sectionRef}
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Subsection Heading */}
        <h3 className="text-2xl font-bold text-white mt-20 font-[family-name:var(--font-space-grotesk)]">
          All Projects
        </h3>

        {/* Filter Bar */}
        <div className="flex flex-wrap gap-2 mt-6">
          {allCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-mono border transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-cyan-500/20 text-cyan-400 border-cyan-500/50"
                  : "bg-white/5 text-gray-400 border-white/10 hover:bg-white/10"
              }`}
            >
              {categoryLabels[cat]}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-8"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </div>
  );
}
