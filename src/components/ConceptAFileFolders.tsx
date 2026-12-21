import { useEffect, useRef, useState } from 'react';
import { FolderOpen } from 'lucide-react';
import type { ComparisonProject, ComparisonVisualKey } from '../data/projectComparison';
import { ProjectPresentationModal } from './ProjectPresentationModal';

interface ConceptAFileFoldersProps {
  projects: ComparisonProject[];
}

const FOLDER_LAYOUTS = [
  { rotate: '-rotate-[1.8deg]', offset: 'lg:translate-y-2', tabAlign: 'left' as const },
  { rotate: 'rotate-[1.4deg]', offset: 'lg:-translate-y-3', tabAlign: 'center' as const },
  { rotate: '-rotate-[1.1deg]', offset: 'lg:translate-y-3', tabAlign: 'right' as const },
  { rotate: 'rotate-[1.9deg]', offset: 'lg:-translate-y-1', tabAlign: 'left' as const },
  { rotate: '-rotate-[1.5deg]', offset: 'lg:translate-y-1', tabAlign: 'center' as const },
  { rotate: 'rotate-[1.3deg]', offset: 'lg:-translate-y-2', tabAlign: 'right' as const },
];

function FolderGlyph({ visualKey, isCommercial }: { visualKey: ComparisonVisualKey; isCommercial: boolean }) {
  const stroke = isCommercial ? '#1E293B' : '#4A3A28';
  switch (visualKey) {
    case 'fittracker':
      return (
        <svg viewBox="0 0 48 32" className="h-7 w-10 opacity-45" aria-hidden="true">
          <polyline
            fill="none"
            stroke={stroke}
            strokeWidth="2"
            points="3,24 12,18 19,21 28,11 36,14 45,6"
          />
          <circle cx="45" cy="6" r="2.2" fill={stroke} />
        </svg>
      );
    case 'jobconnect':
      return (
        <svg viewBox="0 0 48 32" className="h-7 w-10 opacity-45" aria-hidden="true">
          <circle cx="10" cy="10" r="3" fill="none" stroke={stroke} strokeWidth="1.6" />
          <circle cx="10" cy="22" r="3" fill="none" stroke={stroke} strokeWidth="1.6" />
          <circle cx="38" cy="16" r="3.5" fill="none" stroke={stroke} strokeWidth="1.6" />
          <line x1="13" y1="10" x2="34" y2="15" stroke={stroke} strokeWidth="1.4" />
          <line x1="13" y1="22" x2="34" y2="17" stroke={stroke} strokeWidth="1.4" />
        </svg>
      );
    case 'phishguard':
      return (
        <svg viewBox="0 0 48 32" className="h-7 w-10 opacity-45" aria-hidden="true">
          <polygon
            points="24,3 37,8 37,18 24,28 11,18 11,8"
            fill="none"
            stroke={stroke}
            strokeWidth="1.7"
          />
          <polyline points="19,15 23,19 30,11" fill="none" stroke={stroke} strokeWidth="1.8" />
        </svg>
      );
    case 'showalert':
      return (
        <svg viewBox="0 0 48 32" className="h-7 w-10 opacity-45" aria-hidden="true">
          <rect x="6" y="6" width="36" height="20" rx="2" fill="none" stroke={stroke} strokeWidth="1.6" />
          <polygon points="21,11 31,16 21,21" fill="none" stroke={stroke} strokeWidth="1.6" />
        </svg>
      );
    case 'sneha':
      return (
        <svg viewBox="0 0 48 32" className="h-7 w-10 opacity-45" aria-hidden="true">
          <path
            d="M8 6 L40 26 M8 16 L24 26 M24 6 L40 16 M40 6 L8 26 M24 6 L8 16 M40 16 L24 26"
            stroke={stroke}
            strokeWidth="1.3"
          />
        </svg>
      );
    case 'gym':
      return (
        <svg viewBox="0 0 48 32" className="h-7 w-10 opacity-45" aria-hidden="true">
          <circle cx="24" cy="16" r="10" fill="none" stroke={stroke} strokeWidth="2" strokeDasharray="44 18" />
          <circle cx="24" cy="16" r="3" fill={stroke} />
        </svg>
      );
  }
}

export function ConceptAFileFolders({ projects }: ConceptAFileFoldersProps) {
  const [selectedProject, setSelectedProject] = useState<ComparisonProject | null>(null);
  const [openingId, setOpeningId] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleOpenFolder = (project: ComparisonProject) => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      setSelectedProject(project);
      return;
    }

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setOpeningId(project.id);
    timerRef.current = window.setTimeout(() => {
      setOpeningId(null);
      setSelectedProject(project);
    }, 170);
  };

  return (
    <div aria-labelledby="concept-a-label" className="relative">
      {/* Temporary Comparison Label */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex items-center gap-2.5 border border-dashed border-amber-200/35 bg-amber-200/8 px-3.5 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-300" aria-hidden="true" />
          <span
            id="concept-a-label"
            className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-amber-200"
          >
            A / PHYSICAL FILE ARCHIVE
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5A7B0]">
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-3.5 rounded-[2px] border border-black/30 bg-[#D7BC94]" />
            <span>Personal Files (Kraft)</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-3.5 rounded-[2px] border border-black/30 bg-[#8192A7]" />
            <span>Commercial Files (Blue-Grey)</span>
          </span>
        </div>
      </div>

      {/* Designer's Physical Desk Surface */}
      <div className="concept-a-desk relative overflow-hidden border border-white/10 bg-[#14161C] px-4 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-4 lg:gap-y-14">
          {projects.map((project, idx) => {
            const layout = FOLDER_LAYOUTS[idx % FOLDER_LAYOUTS.length];
            const isCommercial = project.kind === 'commercial';
            const isOpening = openingId === project.id;

            const tabPositionClass =
              layout.tabAlign === 'left'
                ? 'left-4'
                : layout.tabAlign === 'center'
                  ? 'left-1/3 -translate-x-1/4'
                  : 'right-5';

            return (
              <div
                key={project.id}
                className={`relative transition-transform duration-300 ${layout.offset} ${layout.rotate} hover:z-30 hover:rotate-0 ${
                  isOpening ? 'z-30 scale-[1.03] rotate-0' : 'z-10'
                } lg:-mx-1.5`}
              >
                <button
                  type="button"
                  onClick={() => handleOpenFolder(project)}
                  aria-label={`Open file ${project.indexLabel}: ${project.shortTitle}`}
                  className="group/folder relative block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  {/* Rear Folder Flap + Die-Cut Tab */}
                  <div className="relative h-7">
                    <div
                      className={`absolute top-0 ${tabPositionClass} flex h-7 items-center gap-2 rounded-t-md border border-b-0 px-3.5 shadow-sm transition-colors ${
                        isCommercial
                          ? 'border-[#506073] bg-[#66778B] text-[#0E141B]'
                          : 'border-[#9F825A] bg-[#BFA075] text-[#231A10]'
                      }`}
                    >
                      <span className="font-mono text-[10px] font-semibold tracking-[0.14em]">
                        NO.{project.indexLabel}
                      </span>
                      <span className="font-mono text-[9px] uppercase tracking-wider opacity-75">
                        {isCommercial ? 'CLIENT' : 'MINI'}
                      </span>
                    </div>

                    {/* Rear folder top lip */}
                    <div
                      className={`absolute inset-x-0 bottom-0 h-2.5 rounded-t-sm border-x border-t ${
                        isCommercial
                          ? 'border-[#4D5D70] bg-[#66778B]'
                          : 'border-[#9E8058] bg-[#BFA075]'
                      }`}
                    />
                  </div>

                  {/* Tucked Document / Screenshot Slip peeking out of folder */}
                  <div
                    className={`relative mx-3 -mt-1.5 mb-[-18px] h-16 overflow-hidden rounded-t-[3px] border border-black/25 bg-[#F4F1EA] p-2 shadow-[0_-2px_8px_rgba(0,0,0,0.22)] transition-transform duration-300 ease-out group-hover/folder:-translate-y-2.5 ${
                      isOpening ? '-translate-y-4' : ''
                    }`}
                  >
                    {project.screenshotPath ? (
                      <div className="flex h-full items-start gap-2.5">
                        <img
                          src={project.screenshotPath}
                          alt=""
                          loading="lazy"
                          className="h-12 w-20 shrink-0 rounded-[2px] border border-black/15 object-cover object-top"
                        />
                        <div className="min-w-0 pt-0.5">
                          <p className="truncate font-mono text-[9px] font-medium uppercase tracking-wider text-[#3B332A]">
                            SCREENSHOT ATTACHED
                          </p>
                          <p className="truncate font-display text-[11px] font-semibold text-[#181410]">
                            {project.shortTitle}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex h-full items-start justify-between gap-2 px-1">
                        <div className="min-w-0">
                          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#6B5E4F]">
                            SPECIFICATION SHEET
                          </p>
                          <p className="mt-0.5 truncate font-display text-[11px] font-semibold text-[#1E1A15]">
                            {project.technologies.slice(0, 3).join(' · ')}
                          </p>
                        </div>
                        <span className="shrink-0 border border-[#6B5E4F]/35 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-wider text-[#52463A]">
                          DOSSIER
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Front Physical Folder Surface */}
                  <div
                    className={`concept-a-paper relative overflow-hidden rounded-b-md rounded-tr-md border p-5 shadow-[0_14px_30px_rgba(0,0,0,0.5)] transition-all duration-300 ease-out group-hover/folder:-translate-y-2 group-hover/folder:shadow-[0_24px_46px_rgba(0,0,0,0.68)] ${
                      isOpening ? '-translate-y-3 rotate-[-1deg]' : ''
                    } ${
                      isCommercial
                        ? 'border-[#54657A] bg-gradient-to-br from-[#92A3B7] via-[#8394A9] to-[#6E7F94] text-[#0E141C]'
                        : 'border-[#A7885E] bg-gradient-to-br from-[#E6CFA8] via-[#D9BE94] to-[#C8A97C] text-[#1D160E]'
                    }`}
                  >
                    {/* Folder crease line */}
                    <div
                      className={`pointer-events-none absolute inset-x-0 top-2.5 border-t ${
                        isCommercial ? 'border-white/20' : 'border-white/30'
                      }`}
                      aria-hidden="true"
                    />

                    {/* Top row: Printed number + angled category stamp */}
                    <div className="mt-1 flex items-start justify-between gap-2">
                      <div>
                        <span
                          className={`block font-mono text-[10px] uppercase tracking-[0.2em] ${
                            isCommercial ? 'text-[#243242]' : 'text-[#5D4B37]'
                          }`}
                        >
                          ARCHIVE FILE
                        </span>
                        <span className="font-display text-3xl font-bold leading-none tracking-tight">
                          {project.indexLabel}
                        </span>
                      </div>

                      <div className="flex flex-col items-end gap-1.5">
                        <span
                          className={`-rotate-2 border px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] ${
                            isCommercial
                              ? 'border-[#1E3A5F]/50 bg-[#1E3A5F]/10 text-[#132946]'
                              : 'border-[#7C2D12]/45 bg-[#7C2D12]/10 text-[#6C2510]'
                          }`}
                        >
                          {isCommercial ? 'COMMERCIAL' : 'PERSONAL'}
                        </span>
                        <FolderGlyph visualKey={project.visualKey} isCommercial={isCommercial} />
                      </div>
                    </div>

                    {/* Printed Title & Category */}
                    <div className="mt-4">
                      <p
                        className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
                          isCommercial ? 'text-[#263445]' : 'text-[#5A4834]'
                        }`}
                      >
                        {project.category}
                      </p>
                      <h3 className="mt-1 font-display text-xl font-bold leading-snug tracking-tight">
                        {project.shortTitle}
                      </h3>
                    </div>

                    {/* Printed Short Description */}
                    <p
                      className={`mt-2.5 line-clamp-2 text-xs leading-relaxed ${
                        isCommercial ? 'text-[#18222F]' : 'text-[#3B2E20]'
                      }`}
                    >
                      {project.description}
                    </p>

                    {/* Footer: subtle OPEN FILE cue */}
                    <div
                      className={`mt-5 flex items-center justify-between border-t pt-3 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] ${
                        isCommercial
                          ? 'border-[#253344]/20 text-[#121B26]'
                          : 'border-[#4D3B28]/20 text-[#2A1F14]'
                      }`}
                    >
                      <span className="truncate pr-2">
                        {project.technologies.length > 0
                          ? project.technologies.slice(0, 2).join(' · ')
                          : project.statusNote}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1.5 transition-transform duration-200 group-hover/folder:translate-x-1">
                        <FolderOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>OPEN FILE</span>
                      </span>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <ProjectPresentationModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        sourceLabel="FILE ARCHIVE VIEW"
      />
    </div>
  );
}
