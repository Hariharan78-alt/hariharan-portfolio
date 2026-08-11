import { motion } from 'framer-motion';
import { useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { Github, Lock, Zap } from 'lucide-react';
import { SectionHeading, SectionWrapper } from '@/components/ui/SectionHeading';
import { PROJECTS } from '@/data/content';
import type { Project } from '@/types';

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const cx = rect.width / 2;
    const cy = rect.height / 2;

    setTilt({
      x: ((y - cy) / cy) * -8,
      y: ((x - cx) / cx) * 8,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="perspective-1000 h-full"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative h-full min-h-[700px] flex flex-col preserve-3d transition-transform duration-300 ease-out hud-border glass-panel rounded-sm overflow-hidden group"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
        data-cursor-hover
      >
        {/* Top accent bar */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-accent-red via-steel-300 to-accent-blue opacity-60" />

        {/* Header */}
        <div className="p-6 md:p-8 border-b border-steel-300/10">
          <div className="flex items-start justify-between mb-4">
            <div>
              <span className="font-mono text-xs text-accent-red tracking-widest">
                MISSION-{project.number}
              </span>

              <h3 className="font-display font-bold text-2xl md:text-3xl text-steel-50 mt-1 tracking-tight">
                {project.name}
              </h3>

              <p className="text-steel-400 text-sm mt-1">
                {project.tagline}
              </p>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              {project.comingSoon ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-accent-red animate-pulse" />

                  <span className="font-mono text-[10px] text-accent-red tracking-wider">
                    IN DEVELOPMENT
                  </span>
                </>
              ) : (
                <>
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />

                  <span className="font-mono text-[10px] text-steel-400 tracking-wider">
                    ACTIVE
                  </span>
                </>
              )}
            </div>
          </div>

          <p className="text-steel-300 text-sm leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Tech Stack */}
        <div className="p-6 md:p-8 border-b border-steel-300/10">
          <div className="font-mono text-[10px] text-steel-400 tracking-widest mb-3">
            TECH STACK
          </div>

          <div className="flex flex-wrap gap-2">
            {project.tech.map((technology) => (
              <span
                key={technology}
                className="px-2.5 py-1 text-xs font-mono text-steel-300 bg-navy-700/50 border border-steel-300/10 rounded-sm"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>

        {/* Key Features */}
        <div className="p-6 md:p-8 border-b border-steel-300/10 flex-1">
          <div className="font-mono text-[10px] text-steel-400 tracking-widest mb-3">
            KEY FEATURES
          </div>

          <ul className="grid grid-cols-2 gap-2">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-2 text-xs text-steel-300"
              >
                <Zap
                  size={12}
                  className="text-accent-red flex-shrink-0"
                />

                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer */}
        <div className="p-6 md:p-8 mt-auto">
          {project.comingSoon ? (
            <div className="w-full px-4 py-3 rounded-sm text-xs inline-flex items-center justify-center gap-2 border border-accent-red/20 bg-navy-800/50 text-steel-400 font-display font-semibold tracking-widest">
              <Lock size={14} />
              COMING SOON
            </div>
          ) : (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost w-full px-4 py-3 rounded-sm text-xs inline-flex items-center justify-center gap-2"
              data-cursor-hover
            >
              <Github size={14} />
              CODE
            </a>
          )}
        </div>

        {/* Classified corner */}
        <div className="absolute top-3 right-3 opacity-20 group-hover:opacity-40 transition-opacity">
          <Lock size={14} className="text-steel-400" />
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <SectionWrapper id="projects">
      <SectionHeading
        code="03"
        title="MISSION FILES"
        subtitle="Completed missions and projects currently under development."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}