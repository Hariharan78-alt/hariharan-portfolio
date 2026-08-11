import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '@/data/content';
import { useActiveSection, useScrollY } from '@/hooks';

function ShieldLogo() {
  return (
    <a href="#home" className="flex items-center gap-2 group" data-cursor-hover>
      <div className="relative w-10 h-10 flex items-center justify-center">
        <svg viewBox="0 0 100 100" className="w-10 h-10 transition-transform duration-500 group-hover:rotate-180">
          <circle cx="50" cy="50" r="48" fill="none" stroke="#d12424" strokeWidth="3" />
          <circle cx="50" cy="50" r="36" fill="none" stroke="#c2c8d4" strokeWidth="2" opacity="0.6" />
          <circle cx="50" cy="50" r="24" fill="none" stroke="#2563eb" strokeWidth="2" opacity="0.6" />
          <path
            d="M50 30 L55 45 L70 45 L58 54 L62 68 L50 59 L38 68 L42 54 L30 45 L45 45 Z"
            fill="#c2c8d4"
          />
        </svg>
      </div>
      <span className="font-display font-bold text-lg text-steel-100 tracking-wider">
        P.K
      </span>
    </a>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const scrollY = useScrollY();
  const activeSection = useActiveSection(['home', 'about', 'skills', 'projects', 'experience', 'contact']);

  useEffect(() => {
    setScrolled(scrollY > 40);
  }, [scrollY]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-navy-950/70 backdrop-blur-md border-b border-steel-300/10 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <ShieldLogo />

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const id = link.href.replace('#', '');
              const isActive = activeSection === id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`relative px-4 py-2 font-display font-semibold text-sm tracking-wider transition-colors duration-300 ${
                      isActive ? 'text-steel-50' : 'text-steel-300 hover:text-steel-100'
                    }`}
                    data-cursor-hover
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-accent-red"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-steel-200 p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            data-cursor-hover
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 md:hidden bg-navy-950/95 backdrop-blur-xl pt-24 px-6"
          >
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map((link, i) => {
                const id = link.href.replace('#', '');
                const isActive = activeSection === id;
                return (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`block py-4 font-display font-bold text-2xl tracking-wider border-b border-steel-300/10 transition-colors ${
                        isActive ? 'text-accent-red' : 'text-steel-200'
                      }`}
                    >
                      <span className="font-mono text-xs text-steel-400 mr-3">
                        0{i + 1}
                      </span>
                      {link.label}
                    </a>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
