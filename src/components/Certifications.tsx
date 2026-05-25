"use client";

import { motion, useInView, Variants } from "framer-motion";
import { useRef } from "react";
import { ibmBadges, certifications, brandColors } from "@/data/certifications";

const sectionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const badgeCardVariants: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export default function Certifications() {
  const headerRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });
  const badgesInView = useInView(badgesRef, { once: true, margin: "-60px" });
  const gridInView = useInView(gridRef, { once: true, margin: "-60px" });

  return (
    <section
      id="certifications"
      className="relative py-32 px-6 md:px-16 lg:px-24 overflow-hidden"
    >
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/[0.03] rounded-full blur-[120px] pointer-events-none" />

      {/* Section Header */}
      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, y: 20 }}
        animate={headerInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-7xl mx-auto"
      >
        <span className="font-mono text-sm text-cyan-400 tracking-widest uppercase">
          // CERTIFICATIONS
        </span>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-3 bg-gradient-to-r from-white via-white to-gray-400 bg-clip-text text-transparent font-[family-name:var(--font-space-grotesk)]">
          Achievement Vault
        </h2>
      </motion.div>

      {/* IBM Verified Badges */}
      <div className="max-w-7xl mx-auto mt-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={badgesInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <h3 className="text-xl md:text-2xl font-semibold text-white font-[family-name:var(--font-space-grotesk)] flex items-center gap-3">
            <span className="w-1 h-6 rounded-full bg-blue-500" />
            IBM Verified Badges
          </h3>
        </motion.div>

        <motion.div
          ref={badgesRef}
          variants={sectionVariants}
          initial="hidden"
          animate={badgesInView ? "visible" : "hidden"}
          className="flex overflow-x-auto gap-4 pb-4 mt-8 scrollbar-hide lg:grid lg:grid-cols-5 lg:overflow-visible"
        >
          {ibmBadges.map((badge) => (
            <motion.div
              key={badge.id}
              variants={badgeCardVariants}
              className="group bg-white/[0.03] border border-blue-500/20 rounded-xl p-5 min-w-[250px] lg:min-w-0 hover:border-blue-500/40 hover:shadow-[0_0_20px_rgba(59,130,246,0.15)] transition-all duration-300 flex-shrink-0"
            >
              {/* Shield Icon */}
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-blue-400 text-xl">
                  verified
                </span>
              </div>

              {/* Badge Name */}
              <p className="font-semibold text-white text-sm mt-3 leading-snug">
                {badge.name}
              </p>

              {/* Issuer */}
              <p className="text-xs text-blue-400 font-mono mt-1">IBM</p>

              {/* Date */}
              <p className="text-xs text-gray-500 mt-1">{badge.dateIssued}</p>

              {/* Verify Link */}
              {badge.verificationUrl && (
                <a
                  href={badge.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-xs text-blue-400 hover:underline mt-3 transition-colors duration-200"
                >
                  Verify on Credly →
                </a>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* All Certifications Grid */}
      <div className="max-w-7xl mx-auto mt-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={gridInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <h3 className="text-xl md:text-2xl font-semibold text-white font-[family-name:var(--font-space-grotesk)] flex items-center gap-3">
            <span className="w-1 h-6 rounded-full bg-gradient-to-b from-cyan-400 to-purple-500" />
            All Certifications
          </h3>
        </motion.div>

        <motion.div
          ref={gridRef}
          variants={sectionVariants}
          initial="hidden"
          animate={gridInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-8"
        >
          {certifications.map((cert) => {
            const color = brandColors[cert.issuerBrand];
            return (
              <motion.div
                key={cert.id}
                variants={cardVariants}
                className="group bg-white/[0.03] border border-white/10 rounded-xl p-4 hover:bg-white/[0.06] transition-all duration-300"
                style={{
                  ["--brand-color" as string]: color,
                }}
                whileHover={{
                  borderColor: `${color}33`,
                }}
              >
                <div className="flex items-start gap-3">
                  <span
                    className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
                    style={{ backgroundColor: color }}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-white leading-snug">
                      {cert.name}
                    </p>
                    <p className="text-xs text-gray-500 mt-1 font-mono truncate">
                      {cert.issuer}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
