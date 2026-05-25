export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Left: Brand */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <span
              className="text-lg font-bold tracking-widest uppercase text-cyan-400"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              SAHIL GAUND
            </span>
            <span className="text-xs font-mono text-gray-600">
              AI & Machine Learning Developer
            </span>
          </div>

          {/* Center: Links */}
          <div className="flex gap-8 font-mono text-xs uppercase tracking-wider">
            <a
              href="https://github.com/sahil-gaund03"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-cyan-400 transition-colors duration-300"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/sahilgaund03"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-cyan-400 transition-colors duration-300"
            >
              LinkedIn
            </a>
            <a
              href="mailto:sahilgaund03@gmail.com"
              className="text-gray-500 hover:text-cyan-400 transition-colors duration-300"
            >
              Email
            </a>
          </div>

          {/* Right: Copyright */}
          <div className="text-xs text-gray-600 font-mono text-center md:text-right">
            <p>© {new Date().getFullYear()} Sahil Gaund</p>
            <p className="mt-1 text-gray-700">
              Built with Next.js & Framer Motion
            </p>
          </div>
        </div>

        {/* Gradient line at very bottom */}
        <div className="mt-8 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
      </div>
    </footer>
  );
}
