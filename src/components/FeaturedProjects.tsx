"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { featuredProjects } from "@/data/projects";

const terminalLines: Record<string, string[]> = {
  "ai-data-saas": [
    "> initializing cloud pipeline...",
    "> streaming data: 12.4 GB/s",
    "> model inference: 23ms avg",
    "> Status: DEPLOYED ✓",
  ],
  "smart-loan-risk": [
    "> model.fit(X_train, y_train)",
    "> accuracy: 0.9811",
    "> precision: 0.974 | recall: 0.968",
    "> Status: DEPLOYED ✓",
  ],
  "ai-spam-detection": [
    "> vectorizing corpus... done",
    "> training NLP classifier...",
    "> f1_score: 0.9724",
    "> Status: DEPLOYED ✓",
  ],
  "fraud-detection": [
    "> scanning transactions...",
    "> anomalies_detected: 847",
    "> precision: 0.991 | recall: 0.987",
    "> Status: DEPLOYED ✓",
  ],
  "bank-churn-prediction": [
    "> loading customer_data.csv",
    "> churn_rate: 20.37%",
    "> model AUC-ROC: 0.8912",
    "> Status: DEPLOYED ✓",
  ],
};

const accentMap: Record<string, string> = {
  cyan: "cyan",
  purple: "purple",
  pink: "pink",
  indigo: "indigo",
  emerald: "emerald",
};

const accentGradientFrom: Record<string, string> = {
  cyan: "from-cyan-500/10",
  purple: "from-purple-500/10",
  pink: "from-pink-500/10",
  indigo: "from-indigo-500/10",
  emerald: "from-emerald-500/10",
};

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

function ProjectCard({
  project,
  index,
}: {
  project: (typeof featuredProjects)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const isOdd = index % 2 !== 0;
  const lines = terminalLines[project.id] ?? [
    "> running pipeline...",
    "> accuracy: 0.95",
    "> Status: DEPLOYED ✓",
  ];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`bg-white/[0.03] border border-white/10 rounded-2xl overflow-hidden ${accentBorderHover[project.accentColor]} transition-all duration-500 group`}
    >
      <div
        className={`flex flex-col ${
          isOdd ? "lg:flex-row-reverse" : "lg:flex-row"
        }`}
      >
        {/* Visual Side */}
        <div
          className={`bg-gradient-to-br ${accentGradientFrom[project.accentColor]} to-transparent p-8 lg:w-2/5 flex flex-col justify-center`}
        >
          <span
            className={`material-symbols-outlined text-6xl ${accentIconColor[project.accentColor]} opacity-40 group-hover:opacity-80 transition-opacity duration-500`}
          >
            {project.icon}
          </span>

          {/* Decorative Terminal Block */}
          <div className="bg-black/40 rounded-lg p-4 mt-4 font-mono text-xs">
            {lines.map((line, i) => (
              <div
                key={i}
                className={
                  line.includes("Status")
                    ? "text-green-400/60"
                    : "text-cyan-400/60"
                }
              >
                {line}
              </div>
            ))}
          </div>
        </div>

        {/* Content Side */}
        <div className="p-8 lg:w-3/5 flex flex-col justify-center">
          <h3 className="text-2xl font-bold text-white font-[family-name:var(--font-space-grotesk)]">
            {project.title}
          </h3>

          <p className="text-gray-400 mt-3 leading-relaxed">
            {project.description}
          </p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mt-4">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="bg-white/5 border border-white/10 text-xs font-mono text-gray-400 px-3 py-1 rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Buttons */}
          <div className="mt-6 flex items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/5 border border-white/10 hover:bg-white/10 text-white px-5 py-2.5 rounded-lg inline-flex items-center gap-2 text-sm transition-all duration-300"
            >
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  clipRule="evenodd"
                />
              </svg>
              GitHub
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function FeaturedProjects() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  return (
    <section id="projects" className="py-32 px-6 md:px-16 lg:px-24">
      {/* Section Header */}
      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, y: 30 }}
        animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mb-16"
      >
        <span className="font-mono text-sm text-cyan-400 tracking-widest uppercase">
          // PROJECTS
        </span>
        <h2 className="text-4xl md:text-5xl font-bold mt-3 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent font-[family-name:var(--font-space-grotesk)]">
          Featured Work
        </h2>
      </motion.div>

      {/* Project Cards */}
      <div className="space-y-8">
        {featuredProjects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
