"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { internships } from "@/data/internships";

function TimelineCard({
  internship,
  index,
}: {
  internship: (typeof internships)[number];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-80px" });
  const isEven = index % 2 === 0;

  return (
    <div
      ref={cardRef}
      className={`relative flex items-start w-full ${
        isEven
          ? "md:justify-start md:pr-[calc(50%+2rem)]"
          : "md:justify-end md:pl-[calc(50%+2rem)]"
      } pl-12 md:pl-0`}
    >
      {/* Timeline Dot — Mobile */}
      <div
        className="absolute left-4 top-8 w-4 h-4 rounded-full border-4 border-[#050816] z-10 md:hidden"
        style={{
          backgroundColor: internship.accentColor,
          boxShadow: `0 0 16px ${internship.accentColor}66`,
        }}
      />

      {/* Timeline Dot — Desktop */}
      <div
        className="hidden md:block absolute left-1/2 -translate-x-1/2 top-8 w-4 h-4 rounded-full border-4 border-[#050816] z-10"
        style={{
          backgroundColor: internship.accentColor,
          boxShadow: `0 0 16px ${internship.accentColor}66`,
        }}
      />

      {/* Card */}
      <motion.div
        initial={{
          opacity: 0,
          x: isEven ? -50 : 50,
        }}
        animate={
          isInView
            ? { opacity: 1, x: 0 }
            : {}
        }
        transition={{
          duration: 0.6,
          ease: [0.25, 0.46, 0.45, 0.94],
          delay: 0.1,
        }}
        className="group bg-white/[0.03] border border-white/10 rounded-2xl p-6 max-w-lg w-full hover:bg-white/[0.05] transition-all duration-300"
        style={{
          ["--accent" as string]: internship.accentColor,
        }}
        whileHover={{
          borderColor: `${internship.accentColor}4D`,
          boxShadow: `0 0 30px ${internship.accentColor}1A`,
        }}
      >
        {/* Company Header */}
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0"
            style={{
              backgroundColor: `${internship.accentColor}20`,
              color: internship.accentColor,
            }}
          >
            {internship.company.charAt(0)}
          </div>
          <div className="min-w-0">
            <h4 className="text-xl font-bold text-white font-[family-name:var(--font-space-grotesk)] leading-tight">
              {internship.company}
            </h4>
            <p className="text-sm text-gray-400 mt-0.5 leading-snug">
              {internship.program}
            </p>
          </div>
        </div>

        {/* Date */}
        <p className="text-xs font-mono text-gray-500 mt-3">
          {internship.date}
        </p>

        {/* Tasks */}
        <ul className="mt-4 space-y-2">
          {internship.tasks.map((task, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 flex-shrink-0" />
              <span className="text-sm text-gray-400 leading-relaxed">
                {task}
              </span>
            </li>
          ))}
        </ul>

        {/* Verification */}
        <div className="mt-5 pt-4 border-t border-white/5">
          <p className="text-xs text-gray-600 font-mono">
            Verified by {internship.issuedBy} • Code:{" "}
            <span className="text-gray-500">{internship.verificationCode}</span>
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default function Internships() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section
      id="experience"
      className="relative py-32 px-6 md:px-16 lg:px-24 overflow-hidden"
    >
      {/* Ambient background glow */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-purple-500/[0.03] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-cyan-500/[0.03] rounded-full blur-[100px] pointer-events-none" />

      {/* Section Header */}
      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, y: 20 }}
        animate={headerInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-7xl mx-auto"
      >
        <span className="font-mono text-sm text-cyan-400 tracking-widest uppercase">
          // EXPERIENCE
        </span>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-3 bg-gradient-to-r from-white via-white to-gray-400 bg-clip-text text-transparent font-[family-name:var(--font-space-grotesk)]">
          Virtual Internships
        </h2>
      </motion.div>

      {/* Timeline */}
      <div className="relative max-w-7xl mx-auto mt-20">
        {/* Vertical Line — Mobile */}
        <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-purple-500/30 to-transparent md:hidden" />

        {/* Vertical Line — Desktop */}
        <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-purple-500/30 to-transparent" />

        {/* Timeline Items */}
        <div className="space-y-16">
          {internships.map((internship, index) => (
            <TimelineCard
              key={internship.id}
              internship={internship}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
