import { motion } from 'framer-motion';
import {
  Code2,
  Server,
  Brain,
  Lightbulb,
  Rocket,
  Target,
  type LucideIcon,
} from 'lucide-react';
import { SectionHeading, SectionWrapper } from '@/components/ui/SectionHeading';
import { ACHIEVEMENTS } from '@/data/content';

const iconMap: Record<string, LucideIcon> = {
  code: Code2,
  server: Server,
  brain: Brain,
  lightbulb: Lightbulb,
  rocket: Rocket,
  target: Target,
};

export default function Achievements() {
  return (
    <SectionWrapper id="achievements">
      <SectionHeading
        code="05"
        title="WHAT I BRING TO THE TABLE"
        subtitle="A PRACTICAL DEVELOPER MINDSET BUILT AROUND LEARNING, PROBLEM SOLVING, AND CREATING RELIABLE SOFTWARE."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {ACHIEVEMENTS.map((item, i) => {
          const Icon = iconMap[item.icon] ?? Code2;

          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.5,
                delay: i * 0.08,
              }}
              whileHover={{ y: -4 }}
              className="hud-border glass-panel p-6 rounded-sm group hover:border-accent-red/30 transition-all duration-300"
              data-cursor-hover
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className="flex-shrink-0 w-12 h-12 rounded-full border border-steel-300/20 bg-navy-700/50 flex items-center justify-center group-hover:border-accent-red/40 group-hover:glow-red transition-all duration-300">
                  <Icon
                    size={20}
                    className="text-steel-200 group-hover:text-accent-red-bright transition-colors"
                  />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h4 className="font-display font-bold text-base text-steel-50 tracking-tight">
                      {item.title}
                    </h4>

                    <span className="font-mono text-xs text-accent-red/70 whitespace-nowrap">
                      {item.year}
                    </span>
                  </div>

                  <p className="text-sm text-steel-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}