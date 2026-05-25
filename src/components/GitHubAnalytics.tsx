"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { label: "Repositories", value: "15+", icon: "folder_copy", color: "cyan" },
  { label: "Certifications", value: "27+", icon: "verified", color: "purple" },
  { label: "IBM Badges", value: "5", icon: "shield", color: "blue" },
  { label: "Internships", value: "3", icon: "work", color: "pink" },
];

const topLanguages = [
  { name: "Python", percent: 65, color: "from-cyan-400 to-cyan-600" },
  { name: "Jupyter Notebook", percent: 20, color: "from-purple-400 to-purple-600" },
  { name: "SQL", percent: 8, color: "from-pink-400 to-pink-600" },
  { name: "JavaScript", percent: 4, color: "from-amber-400 to-amber-600" },
  { name: "Other", percent: 3, color: "from-gray-400 to-gray-600" },
];

export default function GitHubAnalytics() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="github" className="py-32 px-6 md:px-16 lg:px-24 relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-cyan-400 mb-4">
            {"// GITHUB"}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
            Analytics Dashboard
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl text-lg">
            A real-time overview of my development activity, contributions, and coding patterns across repositories.
          </p>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.5 }}
              className={`bg-white/[0.03] border border-white/10 rounded-2xl p-6 text-center hover:border-${stat.color === "blue" ? "blue" : stat.color === "cyan" ? "cyan" : stat.color === "purple" ? "purple" : "pink"}-500/30 transition-all duration-300 hover:-translate-y-1 group`}
            >
              <span className="material-symbols-outlined text-3xl text-gray-600 group-hover:text-cyan-400 transition-colors">
                {stat.icon}
              </span>
              <div className="text-3xl font-bold text-white mt-3" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
                {stat.value}
              </div>
              <div className="text-xs text-gray-500 mt-1 font-mono uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10">
          {/* GitHub Stats Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 hover:border-cyan-500/20 transition-all duration-300"
          >
            <h3 className="text-sm font-mono uppercase tracking-wider text-gray-500 mb-4">
              GitHub Stats
            </h3>
            <img
              src="https://github-readme-stats.vercel.app/api?username=sahil-gaund03&show_icons=true&theme=transparent&hide_border=true&title_color=22d3ee&text_color=9ca3af&icon_color=a855f7&bg_color=00000000"
              alt="GitHub Stats"
              className="w-full rounded-lg"
              loading="lazy"
            />
          </motion.div>

          {/* Streak Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 hover:border-purple-500/20 transition-all duration-300"
          >
            <h3 className="text-sm font-mono uppercase tracking-wider text-gray-500 mb-4">
              Streak Stats
            </h3>
            <img
              src="https://github-readme-streak-stats.herokuapp.com/?user=sahil-gaund03&theme=transparent&hide_border=true&ring=22d3ee&fire=a855f7&currStreakLabel=22d3ee&sideLabels=9ca3af&dates=6b7280&background=00000000&currStreakNum=ffffff&sideNums=ffffff"
              alt="GitHub Streak"
              className="w-full rounded-lg"
              loading="lazy"
            />
          </motion.div>

          {/* Top Languages */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 hover:border-cyan-500/20 transition-all duration-300"
          >
            <h3 className="text-sm font-mono uppercase tracking-wider text-gray-500 mb-6">
              Top Languages
            </h3>
            <div className="space-y-4">
              {topLanguages.map((lang, i) => (
                <div key={lang.name}>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-sm text-gray-300">{lang.name}</span>
                    <span className="text-xs text-gray-500 font-mono">{lang.percent}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full bg-gradient-to-r ${lang.color}`}
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${lang.percent}%` } : { width: 0 }}
                      transition={{ duration: 1, delay: 0.6 + i * 0.1, ease: "easeOut" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Contribution Graph */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 hover:border-purple-500/20 transition-all duration-300"
          >
            <h3 className="text-sm font-mono uppercase tracking-wider text-gray-500 mb-4">
              Contribution Graph
            </h3>
            <img
              src="https://github-readme-stats.vercel.app/api/top-langs/?username=sahil-gaund03&layout=compact&theme=transparent&hide_border=true&title_color=22d3ee&text_color=9ca3af&bg_color=00000000"
              alt="Top Languages"
              className="w-full rounded-lg"
              loading="lazy"
            />
          </motion.div>
        </div>

        {/* Profile Link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-10 text-center"
        >
          <a
            href="https://github.com/sahil-gaund03"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white/5 border border-white/10 hover:bg-white/10 text-gray-300 hover:text-white px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            View Full Profile on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
