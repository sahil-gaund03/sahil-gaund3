"use client";

import { useState, useEffect } from "react";
import { motion, useAnimation, Variants } from "framer-motion";

const TERMINAL_TEXT = "> initializing neural_architect.ai...";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.4, 0.25, 1],
    },
  },
};

const ROLES = [
  "Full Stack Developer",
  "AI Enthusiast",
  "Frontend Developer",
  "Tech Explorer"
];

export default function Hero() {
  const [typedText, setTypedText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const controls = useAnimation();

  // --- Dynamic cycling role typewriter ---
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentRoleText, setCurrentRoleText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullText = ROLES[roleIndex];
    
    const tick = () => {
      if (!isDeleting) {
        // Typing
        setCurrentRoleText(fullText.substring(0, currentRoleText.length + 1));
        if (currentRoleText === fullText) {
          // Wait before deleting
          timer = setTimeout(() => setIsDeleting(true), 1500);
          return;
        }
      } else {
        // Deleting
        setCurrentRoleText(fullText.substring(0, currentRoleText.length - 1));
        if (currentRoleText === "") {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % ROLES.length);
          return;
        }
      }
      
      const speed = isDeleting ? 45 : 100;
      timer = setTimeout(tick, speed);
    };

    timer = setTimeout(tick, isDeleting ? 45 : 100);
    return () => clearTimeout(timer);
  }, [currentRoleText, isDeleting, roleIndex]);

  // --- Typing effect ---
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < TERMINAL_TEXT.length) {
        setTypedText(TERMINAL_TEXT.slice(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 55);
    return () => clearInterval(interval);
  }, []);

  // --- Blinking cursor ---
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530);
    return () => clearInterval(cursorInterval);
  }, []);

  // --- Start stagger animation on mount ---
  useEffect(() => {
    controls.start("visible");
  }, [controls]);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* ===== AURORA KEYFRAMES ===== */}
      <style>{`
        @keyframes aurora1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, -20px) scale(1.1); }
        }
        @keyframes aurora2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-20px, 30px) scale(1.05); }
        }
        @keyframes aurora3 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(15px, 15px) scale(1.08); }
        }
        @keyframes float-chevron {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(10px); }
        }
      `}</style>

      {/* ===== BACKGROUND LAYERS ===== */}
      {/* Layer a: Base color */}
      <div className="absolute inset-0 z-0 bg-[#050816]" />

      {/* Layer b: Aurora blobs */}
      <div className="absolute inset-0 z-[1] overflow-hidden">
        {/* Cyan blob — top-left */}
        <div
          className="absolute -top-1/4 -left-1/4 w-[800px] h-[800px] rounded-full opacity-30"
          style={{
            background:
              "radial-gradient(circle, rgba(6,182,212,0.4) 0%, transparent 70%)",
            animation: "aurora1 12s ease-in-out infinite",
          }}
        />
        {/* Purple blob — bottom-right */}
        <div
          className="absolute -bottom-1/4 -right-1/4 w-[700px] h-[700px] rounded-full opacity-25"
          style={{
            background:
              "radial-gradient(circle, rgba(168,85,247,0.4) 0%, transparent 70%)",
            animation: "aurora2 15s ease-in-out infinite",
          }}
        />
        {/* Pink blob — center */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-15"
          style={{
            background:
              "radial-gradient(circle, rgba(236,72,153,0.35) 0%, transparent 70%)",
            animation: "aurora3 10s ease-in-out infinite",
          }}
        />
      </div>

      {/* Layer c: Dot grid overlay */}
      <div
        className="absolute inset-0 z-[2] opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Layer d: Noise texture */}
      <div
        className="absolute inset-0 z-[3] opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
        }}
      />

      {/* ===== CONTENT ===== */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={controls}
        className="relative z-10 text-center max-w-5xl mx-auto px-6"
      >
        {/* Terminal label */}
        <motion.div variants={itemVariants} className="mb-8">
          <span className="font-['Space_Mono'] text-cyan-400/60 text-xs tracking-[0.2em] uppercase">
            {typedText}
            <span
              className={`inline-block w-[2px] h-[14px] bg-cyan-400/60 ml-0.5 align-middle transition-opacity duration-100 ${
                showCursor ? "opacity-100" : "opacity-0"
              }`}
            />
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          variants={itemVariants}
          className="font-['Space_Grotesk'] font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.05] tracking-tight"
        >
          <span className="text-white">Hi, I&apos;m </span>
          <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Sahil Gaund
          </span>
        </motion.h1>

        {/* Role subtitle */}
        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl text-cyan-400 font-light mt-4 font-['Space_Grotesk'] h-[36px] flex items-center justify-center"
        >
          <span>{currentRoleText}</span>
          <span className="inline-block w-[2px] h-[20px] bg-cyan-400 ml-1 animate-[pulse_1s_infinite] align-middle" />
        </motion.p>

        {/* Tagline */}
        <motion.p
          variants={itemVariants}
          className="text-gray-500 mt-6 max-w-2xl mx-auto text-base md:text-lg leading-relaxed"
        >
          Building intelligent systems with Machine Learning, Data Analytics,
          NLP, and Generative AI.
        </motion.p>

        {/* Action dock */}
        <motion.div variants={itemVariants} className="mt-10 inline-flex">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-full px-2 py-2 inline-flex gap-1 flex-wrap justify-center">
            {/* View Projects */}
            <button
              onClick={() => handleScrollTo("projects")}
              className="px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] cursor-pointer"
            >
              View Projects
            </button>

            {/* GitHub */}
            <a
              href="https://github.com/sahil-gaund03"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 text-gray-400 hover:text-white hover:bg-white/10"
            >
              GitHub
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/sahilgaund03"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 text-gray-400 hover:text-white hover:bg-white/10"
            >
              LinkedIn
            </a>

            {/* Resume */}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 text-gray-400 hover:text-white hover:bg-white/10"
            >
              Resume
            </a>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          variants={itemVariants}
          className="mt-16 flex flex-col items-center gap-2"
        >
          <span className="text-gray-600 text-xs font-mono uppercase tracking-widest">
            Scroll
          </span>
          <div
            className="text-gray-600"
            style={{ animation: "float-chevron 2s ease-in-out infinite" }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
