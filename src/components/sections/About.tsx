import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { SectionHeading, SectionWrapper } from '@/components/ui/SectionHeading';
import { STATS } from '@/data/content';
import { Suspense, lazy } from 'react';

const FloatingGeometry = lazy(() => import('@/components/three/FloatingGeometry'));

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1500;
    const stepTime = 30;
    const steps = duration / stepTime;
    const increment = value / steps;
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <SectionWrapper id="about">
      <SectionHeading
        code="01"
        title="THE PERSON BEHIND THE CODE"
        subtitle="A DEVELOPER DRIVEN BY CURIOSITY, PRECISION, AND THE PURSUIT OF BUILDING SYSTEMS THAT MATTER."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Text content */}
        <div className="lg:col-span-7 space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="hud-border p-6 md:p-8 glass-panel rounded-sm"
          >
            <div className="font-mono text-xs text-accent-red mb-4 tracking-widest">
              [ PERSONNEL FILE — CLASSIFIED ]
            </div>
            <p className="text-steel-200 leading-relaxed mb-4">
              I'm <span className="text-steel-50 font-semibold">HariHaran.P.K</span>, Behind every system is a problem waiting to be solved. I use Python to turn ideas into reliable software — building backend systems, APIs, automation, and intelligent applications with a focus on clarity and performance.
            </p>
            <p className="text-steel-300 leading-relaxed">
             I approach development with curiosity and precision, constantly learning, experimenting, and refining the way I build. For me, good engineering isn't just about writing code — it's about creating solutions that work, scale, and stand the test of time.
            </p>
          </motion.div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="hud-border glass-panel p-4 md:p-5 rounded-sm group hover:border-accent-red/30 transition-colors duration-300"
              >
                <div className="font-display font-bold text-3xl md:text-4xl text-gradient-patriot mb-1">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="font-mono text-[10px] text-steel-400 tracking-wider uppercase">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 3D geometry */}
        <div className="lg:col-span-5 h-64 lg:h-96">
          <Suspense fallback={<div className="w-full h-full flex items-center justify-center text-steel-500 font-mono text-xs">LOADING...</div>}>
            <FloatingGeometry />
          </Suspense>
        </div>
      </div>
    </SectionWrapper>
  );
}
