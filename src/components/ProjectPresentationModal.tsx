import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  Lock,
  X,
} from 'lucide-react';
import type { ComparisonProject } from '../data/projectComparison';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface ProjectPresentationModalProps {
  project: ComparisonProject | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  totalCount?: number;
  currentPosition?: number;
  sourceLabel?: string;
}

export function ProjectPresentationModal({
  project,
  onClose,
  onPrev,
  onNext,
  totalCount,
  currentPosition,
  sourceLabel,
}: ProjectPresentationModalProps) {
  const [mediaSelection, setMediaSelection] = useState<{
    projectId: string;
    index: number;
  }>({ projectId: '', index: 0 });

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && onPrev) {
        onPrev();
      } else if (event.key === 'ArrowRight' && onNext) {
        onNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  const mediaList: { src: string; label: string }[] = [];
  if (project.screenshotPath) {
    mediaList.push({ src: project.screenshotPath, label: 'Primary Preview' });
  }
  if (project.galleryImages?.length) {
    project.galleryImages.forEach((src, idx) => {
      mediaList.push({
        src,
        label: `${project.galleryLabel ?? 'Gallery'} ${idx + 1}`,
      });
    });
  }

  const activeMediaIndex =
    mediaSelection.projectId === project.id ? mediaSelection.index : 0;
  const activeMedia = mediaList[activeMediaIndex] ?? mediaList[0];

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-presentation-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border border-white/15 bg-[#13151B] text-[#F4F3EF] shadow-[0_28px_90px_rgba(0,0,0,0.85)] animate-[modalReveal_220ms_cubic-bezier(0.22,1,0.36,1)]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#17191F] px-4 py-3.5 sm:px-6">
          <div className="flex min-w-0 flex-wrap items-center gap-2.5">
            <span className="border border-accent/40 bg-accent/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
              {project.indexLabel} · {project.kindLabel}
            </span>
            {sourceLabel ? (
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5A7B0] sm:inline">
                {sourceLabel}
              </span>
            ) : null}
            {typeof currentPosition === 'number' && typeof totalCount === 'number' ? (
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5A7B0]">
                ({currentPosition + 1} / {totalCount})
              </span>
            ) : null}
          </div>

          <div className="flex items-center gap-2">
            {onPrev && onNext ? (
              <div className="mr-1 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous project"
                  className="inline-flex h-8 items-center gap-1 border border-white/15 bg-[#101114] px-2.5 font-mono text-[10px] uppercase tracking-wider text-[#F4F3EF] transition-colors hover:border-accent hover:text-accent"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Prev</span>
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next project"
                  className="inline-flex h-8 items-center gap-1 border border-white/15 bg-[#101114] px-2.5 font-mono text-[10px] uppercase tracking-wider text-[#F4F3EF] transition-colors hover:border-accent hover:text-accent"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            ) : null}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project presentation"
              className="inline-flex h-8 items-center gap-1.5 border border-white/15 bg-[#101114] px-3 font-mono text-[10px] uppercase tracking-wider text-[#F4F3EF] transition-colors hover:border-accent hover:text-accent"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Close</span>
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-5 sm:p-7 lg:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Screenshots / Visual */}
            <div className="lg:col-span-6">
              <div className="border border-white/10 bg-[#101114] p-3">
                <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5A7B0]">
                  <span>{activeMedia ? activeMedia.label : 'ARCHITECTURE SCHEMATIC'}</span>
                  {mediaList.length > 1 ? (
                    <span className="text-accent">
                      {activeMediaIndex + 1} / {mediaList.length}
                    </span>
                  ) : null}
                </div>

                {activeMedia ? (
                  <div className="overflow-hidden border border-white/10 bg-[#0B0C0F]">
                    <img
                      src={activeMedia.src}
                      alt={`${project.title} — ${activeMedia.label}`}
                      loading="lazy"
                      className="max-h-[380px] w-full object-contain"
                    />
                  </div>
                ) : (
                  <ProjectVisual visualKey={project.visualKey} title={project.shortTitle} />
                )}

                {mediaList.length > 1 ? (
                  <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                    {mediaList.map((item, idx) => (
                      <button
                        key={`${item.src}-${idx}`}
                        type="button"
                        onClick={() =>
                          setMediaSelection({ projectId: project.id, index: idx })
                        }
                        className={`relative h-14 w-24 shrink-0 overflow-hidden border transition-all ${
                          idx === activeMediaIndex
                            ? 'border-accent ring-1 ring-accent'
                            : 'border-white/15 opacity-60 hover:opacity-100'
                        }`}
                        aria-label={`View ${item.label}`}
                      >
                        <img
                          src={item.src}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover object-top"
                        />
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>

            {/* Right: Project Overview, Features, Stack, Contribution & Links */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-6">
              <div className="space-y-5">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                    {project.category}
                  </p>
                  <h3
                    id="project-presentation-title"
                    className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#F4F3EF] sm:text-3xl"
                  >
                    {project.title}
                  </h3>
                </div>

                <div>
                  <h4 className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A5A7B0]">
                    PROJECT OVERVIEW
                  </h4>
                  <p className="text-sm leading-relaxed text-[#D2D4DC] sm:text-[15px]">
                    {project.description}
                  </p>
                </div>

                <div>
                  <h4 className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A5A7B0]">
                    KEY FEATURES
                  </h4>
                  <ul className="space-y-1.5 border-l border-white/15 pl-3.5 text-sm leading-snug text-[#E7E6E2]">
                    {project.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>

                {project.technologies.length > 0 ? (
                  <div>
                    <h4 className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A5A7B0]">
                      TECHNOLOGY STACK
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-white/15 bg-[#17191F] px-2.5 py-1 font-mono text-[11px] text-[#F4F3EF]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}

                <div className="border border-white/10 bg-[#17191F]/80 p-3.5">
                  <h4 className="mb-1 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>MY CONTRIBUTION &amp; STATUS</span>
                  </h4>
                  <p className="text-xs leading-relaxed text-[#D2D4DC]">
                    {project.contributionText}
                  </p>
                  <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-[#A5A7B0]">
                    <Lock className="h-3 w-3 text-accent" aria-hidden="true" />
                    <span>{project.statusNote}</span>
                  </p>
                </div>
              </div>

              {/* Available Links */}
              <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 bg-[#F4F3EF] px-4 py-2 font-display text-sm font-semibold text-[#101114] transition-colors hover:bg-accent"
                  >
                    <span>
                      {project.kind === 'commercial' ? 'Visit Live Website' : 'Live Demo'}
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}

                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 border border-white/20 bg-[#17191F] px-4 py-2 font-display text-sm font-medium text-[#F4F3EF] transition-colors hover:border-accent hover:text-accent"
                  >
                    <span>Source Code</span>
                    <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
                  </a>
                ) : (
                  <a
                    href={PORTFOLIO_DATA.profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 border border-white/20 bg-[#17191F] px-4 py-2 font-display text-sm font-medium text-[#F4F3EF] transition-colors hover:border-accent hover:text-accent"
                  >
                    <span>GitHub Profile</span>
                    <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
                  </a>
                )}

                <a
                  href="#contact"
                  onClick={onClose}
                  className="ml-auto font-mono text-xs uppercase tracking-wider text-accent transition-colors hover:text-[#F4F3EF]"
                >
                  Request Walkthrough →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
