import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Trophy, Building2 } from 'lucide-react';
import { SectionHeading, SectionWrapper } from '@/components/ui/SectionHeading';
import { TIMELINE } from '@/data/content';
import type { TimelineEntry } from '@/types';

const typeConfig = {
  work: { icon: Briefcase, color: 'text-accent-red', ring: 'border-accent-red/40' },
  internship: { icon: Building2, color: 'text-accent-blue', ring: 'border-accent-blue/40' },
  education: { icon: GraduationCap, color: 'text-steel-200', ring: 'border-steel-300/40' },
  achievement: { icon: Trophy, color: 'text-yellow-500', ring: 'border-yellow-500/40' },
};

function TimelineNode({ entry, index }: { entry: TimelineEntry; index: number }) {
  const config = typeConfig[entry.type];
  const Icon = config.icon;
  const isLeft = index % 2 === 0;

  return (
    <div className={`relative flex ${isLeft ? 'justify-start' : 'justify-end'} md:justify-center`}>
      {/* Node dot */}
      <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-6 z-10">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.4 }}
          className={`relative w-10 h-10 rounded-full border-2 ${config.ring} bg-navy-900 flex items-center justify-center`}
        >
          <Icon size={16} className={config.color} />
          <span className="absolute inset-0 rounded-full border border-steel-300/10 animate-ping opacity-30" />
        </motion.div>
      </div>

      {/* Content card */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className={`w-full md:w-[calc(50%-3rem)] ml-16 md:ml-0 ${isLeft ? 'md:mr-auto' : 'md:ml-auto'}`}
      >
        <div className="hud-border glass-panel p-5 md:p-6 rounded-sm group hover:border-steel-300/25 transition-colors">
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-xs text-accent-red tracking-widest">
              {entry.year}
            </span>
            <span className="font-mono text-[10px] text-steel-400 tracking-wider uppercase">
              {entry.location}
            </span>
          </div>
          <h4 className="font-display font-bold text-lg text-steel-50 mb-2 tracking-tight">
            {entry.title}
          </h4>
          <p className="text-sm text-steel-300 leading-relaxed">{entry.description}</p>
        </div>
      </motion.div>
    </div>
  );
}

export default function Experience() {
  return (
    <SectionWrapper id="experience">
      <SectionHeading
        code="04"
        title="SERVICE RECORD"
        subtitle="A chronological log of education, experience, and key milestones in the field."
      />

      <div className="relative">
        {/* Central line */}
        <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-steel-300/20 to-transparent" />

        <div className="space-y-12 py-6">
          {TIMELINE.map((entry, i) => (
            <TimelineNode key={i} entry={entry} index={i} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
