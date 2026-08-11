import { motion } from 'framer-motion';
import { useState } from 'react';
import { SectionHeading, SectionWrapper } from '@/components/ui/SectionHeading';
import { SKILL_CATEGORIES } from '@/data/content';

function SkillChip({
  name,
  desc,
  index,
}: {
  name: string;
  desc: string;
  index: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative group cursor-default z-0"
      data-cursor-hover
    >
      <div
        className={`relative px-4 py-2.5 rounded-sm border transition-all duration-300 ${
          hovered
            ? 'border-accent-red/50 bg-navy-700/50 scale-105 glow-red'
            : 'border-steel-300/15 bg-navy-800/30 hover:border-steel-300/30'
        }`}
      >
        <span
          className={`font-display font-semibold text-sm tracking-wide transition-colors ${
            hovered ? 'text-steel-50' : 'text-steel-200'
          }`}
        >
          {name}
        </span>

        {/* Hover glow particles */}
        {hovered && (
          <>
            <span className="absolute -top-1 -left-1 w-1 h-1 rounded-full bg-accent-red animate-ping" />
            <span className="absolute -bottom-1 -right-1 w-1 h-1 rounded-full bg-accent-blue animate-ping" />
          </>
        )}
      </div>

      {/* Tooltip */}
      {hovered && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute z-[100] left-1/2 -translate-x-1/2 top-full mt-2 w-56 p-3 glass-panel hud-border rounded-sm pointer-events-none shadow-2xl"
        >
          <p className="text-xs text-steel-300 leading-relaxed">{desc}</p>
        </motion.div>
      )}
    </motion.div>
  );
}

export default function Skills() {
  return (
    <SectionWrapper id="skills">
      <SectionHeading
        code="02"
        title="SKILLS & ARSENAL"
        subtitle="Python, backend systems, APIs, automation, and intelligent technologies used to build reliable software solutions."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SKILL_CATEGORIES.map((cat, catIdx) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: catIdx * 0.1 }}
            className="hud-border glass-panel p-6 md:p-8 rounded-sm relative z-0 hover:z-30 transition-[z-index]"
          >
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-steel-300/10">
              <h3 className="font-display font-bold text-xl text-steel-100 tracking-wide">
                {cat.title}
              </h3>

              <span className="font-mono text-xs text-accent-red/70 tracking-widest">
                {cat.code}
              </span>
            </div>

            <div className="flex flex-wrap gap-3">
              {cat.skills.map((skill, i) => (
                <SkillChip
                  key={skill.name}
                  name={skill.name}
                  desc={skill.desc}
                  index={i}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}