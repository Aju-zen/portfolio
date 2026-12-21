import { useState } from 'react';
import { ArrowUpRight, LayoutGrid, Lock } from 'lucide-react';
import type { ClientProject } from '../data/portfolio';
import { RevealBlock } from './MotionPrimitives';
import { ProjectVisual } from './ProjectVisual';

interface ClientWorkCardProps {
  project: ClientProject;
  reversed?: boolean;
}

export function ClientWorkCard({ project, reversed = false }: ClientWorkCardProps) {
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <RevealBlock>
      <article className="group border border-white/10 bg-[#17191F] transition-colors duration-300 hover:border-accent/40">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Architectural Studio Stage Pane */}
          <div
            className={`editorial-grid-bg flex flex-col justify-between border-b border-white/10 bg-[#101114] lg:col-span-6 lg:border-b-0 ${
              reversed ? 'lg:order-2 lg:border-l lg:border-white/10' : 'lg:border-r lg:border-white/10'
            }`}
          >
            {/* Stage registration header */}
            <div className="flex items-center justify-between px-5 pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A5A7B0] sm:px-6">
              <span>FIG. {project.number} — WEB INTERFACE</span>
              <span className="text-accent">CLIENT / {project.number}</span>
            </div>

            {/* Centered offset-framed browser preview sized naturally without cropping */}
            <div className="my-auto px-5 py-6 sm:px-8 sm:py-8">
              <ProjectVisual
                visualKey={project.visualKey}
                title={project.title}
                screenshotPath={project.screenshotPath}
                galleryImages={project.galleryImages}
                galleryLabel={project.galleryLabel}
                websiteUrl={project.websiteUrl}
                open={previewOpen}
                onOpenChange={setPreviewOpen}
                domainLabel={
                  project.websiteUrl
                    ? project.websiteUrl.replace(/^https?:\/\//, '').toUpperCase()
                    : undefined
                }
              />
            </div>

            {/* Stage footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#13151B]/85 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A5A7B0] sm:px-6">
              <span>COMMERCIAL ENGAGEMENT</span>
              <button
                type="button"
                onClick={() => setPreviewOpen(true)}
                className="inline-flex cursor-pointer items-center gap-2 border border-accent bg-accent/15 px-3.5 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F4F3EF] shadow-[0_0_20px_color-mix(in_srgb,var(--color-accent)_22%,transparent)] transition-all hover:bg-accent hover:text-[#101114] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <LayoutGrid className="h-3.5 w-3.5 shrink-0 text-current" aria-hidden="true" />
                <span>{project.previewHint ?? 'CLICK PREVIEW TO EXPAND'}</span>
              </button>
            </div>
          </div>

          {/* Content & Specifications Pane */}
          <div
            className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-9 ${
              reversed ? 'lg:order-1' : ''
            }`}
          >
            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 font-mono text-[11px] uppercase tracking-[0.18em]">
                <span className="text-accent">{project.category}</span>
                <span className="text-[#A5A7B0]">{project.deploymentNote}</span>
              </div>

              <h3 className="font-display text-2xl font-semibold tracking-tight text-[#F4F3EF] sm:text-3xl">
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#A5A7B0] sm:text-[15px]">
                {project.description}
              </p>

              {/* Deliverables grid */}
              <div className="mt-6">
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A5A7B0]">
                  KEY DELIVERABLES &amp; FEATURES
                </p>
                <ul className="grid grid-cols-1 gap-x-5 gap-y-2 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm leading-snug text-[#F4F3EF]/90"
                    >
                      <span
                        className="mt-2 h-1 w-1 shrink-0 bg-accent"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              {project.websiteUrl ? (
                <a
                  href={project.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 bg-[#F4F3EF] px-4 py-2 font-display text-sm font-semibold text-[#101114] transition-colors hover:bg-accent"
                >
                  <span>Visit Live Website</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 border border-white/10 bg-[#1D2028] px-3.5 py-2 font-mono text-xs text-[#A5A7B0]">
                  <Lock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span>Private Client Deployment</span>
                </span>
              )}

              <a
                href="#contact"
                className="editorial-link font-mono text-xs uppercase tracking-wider text-[#A5A7B0] hover:text-[#F4F3EF]"
              >
                Discuss a similar project →
              </a>
            </div>
          </div>
        </div>
      </article>
    </RevealBlock>
  );
}
