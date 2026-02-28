import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import {
  SiPython,
  SiJavascript,
  SiTypescript,
  SiRust,
  SiTailwindcss,
} from "react-icons/si";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-[#0b0f19]">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-1/4 w-[700px] h-[700px] bg-purple-600/20 blur-[160px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-[700px] h-[700px] bg-cyan-600/20 blur-[160px] rounded-full" />
      </div>

      {/* Subtle Grid */}
      <div className="absolute inset-0 -z-20 opacity-10 bg-[linear-gradient(90deg,rgba(139,92,246,0.2)_1px,transparent_1px),linear-gradient(rgba(6,182,212,0.2)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="max-w-7xl mx-auto px-8 w-full relative">
        {/* Small Tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 text-cyan-400 tracking-wider text-sm font-medium mb-8"
        >
          <span className="w-10 h-[2px] bg-cyan-400"></span>
          AI FULL STACK DEVELOPER
        </motion.div>

        {/* Massive Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-8xl lg:text-[120px] font-extrabold leading-[0.95] tracking-tight"
        >
          <span className="text-white block">Building</span>

          <span className="bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(139,92,246,0.4)] block">
            AI-Powered
          </span>

          <span className="text-white block">Digital Systems</span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-400 text-lg md:text-xl max-w-2xl leading-relaxed mt-10"
        >
          I design and engineer scalable full-stack applications that combine
          cutting-edge AI with high-performance architecture — built for
          startups, founders, and modern businesses.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap items-center gap-6 mt-10"
        >
          <button className="px-10 py-4 bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-medium rounded-full shadow-[0_0_50px_rgba(139,92,246,0.3)] hover:scale-105 transition-all duration-300 flex items-center gap-2">
            View Work
            <ArrowRight className="w-4 h-4" />
          </button>

          <button className="px-10 py-4 bg-white/5 text-white font-medium rounded-full border border-white/10 hover:bg-white/10 transition-colors flex items-center gap-2">
            <Download className="w-4 h-4" />
            Resume
          </button>
        </motion.div>

        {/* Floating Skill Chips (Right Side) */}
        <div className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2 space-y-6">
          <motion.div
            animate={{ y: [6, -6, 6] }}
            transition={{ duration: 7.5, repeat: Infinity }}
            className="px-6 py-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-cyan-300 text-sm flex items-center gap-2 ml-4"
          >
            <SiTailwindcss className="w-4 h-4" />
            Tailwind CSS
          </motion.div>

          <motion.div
            animate={{ y: [-8, 8, -8] }}
            transition={{ duration: 6, repeat: Infinity }}
            className="px-6 py-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-yellow-400 text-sm flex items-center gap-2"
          >
            <SiJavascript className="w-4 h-4" />
            JavaScript
          </motion.div>

          <motion.div
            animate={{ y: [8, -8, 8] }}
            transition={{ duration: 7, repeat: Infinity }}
            className="px-6 py-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-blue-400 text-sm flex items-center gap-2 ml-10"
          >
            <SiTypescript className="w-4 h-4" />
            TypeScript
          </motion.div>

          <motion.div
            animate={{ y: [-6, 6, -6] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="px-6 py-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-cyan-400 text-sm flex items-center gap-2"
          >
            <SiPython className="w-4 h-4" />
            Python
          </motion.div>

          <motion.div
            animate={{ y: [6, -6, 6] }}
            transition={{ duration: 9, repeat: Infinity }}
            className="px-6 py-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-orange-400 text-sm flex items-center gap-2 ml-8"
          >
            <SiRust className="w-4 h-4" />
            Rust
          </motion.div>
        </div>
      </div>
    </section>
  );
};
