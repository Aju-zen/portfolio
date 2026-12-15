import { ArrowUpRight, Lock } from 'lucide-react';
import type { PersonalProject } from '../data/portfolio';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { RevealBlock } from './MotionPrimitives';
import { ProjectVisual } from './ProjectVisual';

interface ProjectCardProps {
  project: PersonalProject;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  // Subtle asymmetric grid span on desktop: first & fourth projects span wider on 12-col grid
  const isWide = index === 0 || index === 3;

  return (
    <RevealBlock
      delay={index * 0.05}
      className={isWide ? 'lg:col-span-7' : 'lg:col-span-5'}
    >
      <article className="group flex h-full flex-col border border-white/10 bg-[#1D2028] transition-colors duration-300 hover:border-[#8C9CFF]/45">
        {project.screenshotPath ? (
          <div className="editorial-grid-bg border-b border-white/10 bg-[#101114] px-5 py-6 sm:px-8 sm:py-7">
            <ProjectVisual
              visualKey={project.visualKey}
              title={project.shortTitle}
              screenshotPath={project.screenshotPath}
              websiteUrl={project.liveUrl}
              domainLabel={
                project.liveUrl
                  ? project.liveUrl.replace(/^https?:\/\//, '').toUpperCase()
                  : undefined
              }
            />
          </div>
        ) : (
          <ProjectVisual visualKey={project.visualKey} title={project.shortTitle} />
        )}

        <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
          <div>
            {/* Card top metadata */}
            <div className="mb-4 flex items-center justify-between gap-4 border-b border-white/10 pb-3 font-mono text-[11px] uppercase tracking-[0.18em]">
              <span className="text-[#8C9CFF]">PRJ / {project.number}</span>
              <span className="text-[#A5A7B0]">{project.category}</span>
            </div>

            <h3 className="font-display text-xl font-semibold leading-snug tracking-tight text-[#F4F3EF] sm:text-2xl">
              {project.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#A5A7B0] sm:text-[15px]">
              {project.description}
            </p>

            {/* Concise feature highlights */}
            <ul className="mt-5 space-y-1.5 border-l border-white/15 pl-3.5 text-xs leading-relaxed text-[#A5A7B0] sm:text-[13px]">
              {project.features.slice(0, isWide ? 5 : 4).map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>

          <div className="mt-7 pt-5 border-t border-white/10">
            {/* Technology stack */}
            <div className="mb-5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="border border-white/10 bg-[#17191F] px-2.5 py-1 font-mono text-[11px] text-[#F4F3EF]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Honest action footer */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link inline-flex items-center gap-1.5 font-display text-sm font-medium text-[#F4F3EF] hover:text-[#8C9CFF]"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-4 w-4 text-[#8C9CFF]" aria-hidden="true" />
                </a>
              ) : null}

              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link inline-flex items-center gap-1.5 font-display text-sm font-medium text-[#F4F3EF] hover:text-[#8C9CFF]"
                >
                  <span>Source Code</span>
                  <ArrowUpRight className="h-4 w-4 text-[#8C9CFF]" aria-hidden="true" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#A5A7B0]">
                  <Lock className="h-3.5 w-3.5 text-[#8C9CFF]" aria-hidden="true" />
                  <span>{project.statusNote}</span>
                </span>
              )}

              <div className="flex items-center gap-4">
                <a
                  href={PORTFOLIO_DATA.profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[11px] uppercase tracking-wider text-[#A5A7B0] transition-colors hover:text-[#8C9CFF]"
                >
                  GitHub Profile ↗
                </a>
                <a
                  href="#contact"
                  className="font-mono text-[11px] uppercase tracking-wider text-[#8C9CFF] transition-colors hover:text-[#F4F3EF]"
                >
                  Request Demo
                </a>
              </div>
            </div>
          </div>
        </div>
      </article>
    </RevealBlock>
  );
}
