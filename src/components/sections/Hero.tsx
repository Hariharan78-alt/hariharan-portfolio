import { motion } from 'framer-motion';
import { ChevronDown, Github, Mail } from 'lucide-react';
import { Suspense, lazy } from 'react';

const HeroScene = lazy(() => import('@/components/three/HeroScene'));

function SceneFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-64 h-64 rounded-full border-2 border-accent-red/30 animate-spin-slow" />
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center"
    >
      {/* 3D Scene */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={<SceneFallback />}>
          <HeroScene className="w-full h-full" />
        </Suspense>
      </div>

      {/* Background grid */}
      <div className="absolute inset-0 bg-grid mask-fade-b pointer-events-none opacity-40" />

      {/* Content overlay */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-mono text-xs md:text-sm text-accent-red tracking-[0.3em] mb-6"
        >
          [ INITIALIZING SYSTEM ]
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-display font-bold text-6xl md:text-8xl lg:text-9xl text-gradient-steel tracking-tight mb-4 text-shadow-glow"
        >
          HARIHARAN.P.K
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-mono text-xs md:text-sm text-steel-300 tracking-[0.2em] mb-8"
        >
          PYTHON DEVELOPER • BACKEND ENGINEER • AI/ML DEVELOPER
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="font-display font-semibold text-xl md:text-3xl lg:text-4xl text-steel-100 mb-6 max-w-3xl mx-auto leading-tight"
        >
          BUILDING THE FUTURE, ONE SYSTEM AT A TIME.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-steel-400 text-sm md:text-base max-w-xl mx-auto mb-10 leading-relaxed"
        >
          I build modern Python applications, AI systems, and interactive digital experiences
          that blend engineering precision with creative vision.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex items-center justify-center gap-4 flex-wrap"
        >
          <a
            href="#projects"
            className="btn-primary px-8 py-3.5 rounded-sm text-sm inline-flex items-center gap-2"
            data-cursor-hover
          >
            View Mission Files
          </a>
          <a
            href="#contact"
            className="btn-ghost px-8 py-3.5 rounded-sm text-sm inline-flex items-center gap-2"
            data-cursor-hover
          >
            <Mail size={16} />
            Get In Touch
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="flex items-center justify-center gap-6 mt-12"
        >
          <a
            href="https://github.com/Hariharan78-alt"
            target="_blank"
            rel="noopener noreferrer"
            className="text-steel-400 hover:text-steel-100 transition-colors"
            data-cursor-hover
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
          <div className="w-px h-5 bg-steel-300/20" />
          <a
            href="https://www.linkedin.com/in/hari-haran-438132318?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
            target="_blank"
            rel="noopener noreferrer"
            className="text-steel-400 hover:text-steel-100 transition-colors"
            data-cursor-hover
            aria-label="LinkedIn"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z" />
            </svg>
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[10px] text-steel-400/60 tracking-widest">
          SCROLL TO EXPLORE
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} className="text-steel-400/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
