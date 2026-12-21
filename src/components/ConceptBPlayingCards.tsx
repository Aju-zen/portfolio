import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { ComparisonProject, ComparisonVisualKey } from '../data/projectComparison';
import { ProjectPresentationModal } from './ProjectPresentationModal';

interface ConceptBPlayingCardsProps {
  projects: ComparisonProject[];
}

const BASE_Z_CLASSES = ['z-[1]', 'z-[2]', 'z-[3]', 'z-[4]'] as const;

interface CardTheme {
  accentHex: string;
  softBg: string;
  suitLabel: string;
  editionTag: string;
  tiltClass: string;
  offsetClass: string;
}

const CARD_THEMES: Record<ComparisonVisualKey, CardTheme> = {
  fittracker: {
    accentHex: '#34D399',
    softBg: 'rgba(52, 211, 153, 0.10)',
    suitLabel: 'FITNESS · TRACKER',
    editionTag: '17-WK CADENCE',
    tiltClass: '-rotate-[3deg]',
    offsetClass: 'translate-y-2 lg:translate-y-4',
  },
  jobconnect: {
    accentHex: '#8C9CFF',
    softBg: 'rgba(140, 156, 255, 0.11)',
    suitLabel: 'CAREER · AI',
    editionTag: 'TALENT MATRIX',
    tiltClass: '-rotate-[1deg]',
    offsetClass: 'translate-y-0',
  },
  phishguard: {
    accentHex: '#22D3EE',
    softBg: 'rgba(34, 211, 238, 0.10)',
    suitLabel: 'CYBER · SHIELD',
    editionTag: 'URL GUARD',
    tiltClass: 'rotate-[1.2deg]',
    offsetClass: 'translate-y-0',
  },
  showalert: {
    accentHex: '#FBBF24',
    softBg: 'rgba(251, 191, 36, 0.10)',
    suitLabel: 'CINEMA · BOT',
    editionTag: 'AUTO DISPATCH',
    tiltClass: 'rotate-[3deg]',
    offsetClass: 'translate-y-2 lg:translate-y-4',
  },
  sneha: {
    accentHex: '#F59E0B',
    softBg: 'rgba(245, 158, 11, 0.10)',
    suitLabel: 'INDUSTRIAL · WEB',
    editionTag: 'COMMERCIAL',
    tiltClass: '-rotate-[1.5deg]',
    offsetClass: 'lg:translate-y-2',
  },
  gym: {
    accentHex: '#FB7185',
    softBg: 'rgba(251, 113, 133, 0.10)',
    suitLabel: 'GYM · OPS',
    editionTag: 'COMMERCIAL',
    tiltClass: 'rotate-[1.6deg]',
    offsetClass: 'lg:-translate-y-2',
  },
};

function CardArtwork({
  project,
  accentHex,
}: {
  project: ComparisonProject;
  accentHex: string;
}) {
  if (project.screenshotPath) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#0C0E13]">
        <img
          src={project.screenshotPath}
          alt={`${project.shortTitle} interface preview`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover/card:scale-[1.04]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12141B]/70 via-transparent to-transparent"
          aria-hidden="true"
        />
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0C0E13]">
      {/* Subtle themed grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(${accentHex}33 1px, transparent 1px)`,
          backgroundSize: '16px 16px',
        }}
        aria-hidden="true"
      />

      {project.visualKey === 'jobconnect' && (
        <svg viewBox="0 0 280 160" className="relative h-full w-full p-3" aria-hidden="true">
          <rect x="22" y="26" width="76" height="108" rx="4" fill="#151822" stroke="rgba(255,255,255,0.16)" />
          <rect x="182" y="26" width="76" height="108" rx="4" fill="#151822" stroke="rgba(255,255,255,0.16)" />
          {[48, 72, 96, 118].map((y, idx) => (
            <g key={y}>
              <line x1="34" y1={y} x2="86" y2={y} stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
              <line x1="194" y1={y} x2="246" y2={y} stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
              <path
                d={`M 98 ${y} C 130 ${y}, 150 ${idx === 1 ? 72 : 48 + ((idx + 1) % 3) * 24}, 182 ${
                  idx === 1 ? 72 : 48 + ((idx + 1) % 3) * 24
                }`}
                fill="none"
                stroke={idx === 1 ? accentHex : 'rgba(255,255,255,0.16)'}
                strokeWidth={idx === 1 ? '2' : '1'}
              />
            </g>
          ))}
          <circle cx="140" cy="80" r="18" fill="#101218" stroke={accentHex} strokeWidth="1.5" />
          <text
            x="140"
            y="84"
            textAnchor="middle"
            fill={accentHex}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10"
            fontWeight="500"
          >
            AI
          </text>
        </svg>
      )}

      {project.visualKey === 'phishguard' && (
        <svg viewBox="0 0 280 160" className="relative h-full w-full p-3" aria-hidden="true">
          <circle cx="140" cy="82" r="54" fill="none" stroke={`${accentHex}26`} strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="140" cy="82" r="38" fill="none" stroke={`${accentHex}40`} strokeWidth="1" />
          <polygon
            points="140,34 176,49 176,86 140,120 104,86 104,49"
            fill="#131720"
            stroke={accentHex}
            strokeWidth="1.8"
          />
          <polyline
            points="126,79 136,89 156,67"
            fill="none"
            stroke="#F4F3EF"
            strokeWidth="2.2"
          />
          <rect x="24" y="18" width="232" height="20" rx="2" fill="#151822" stroke="rgba(255,255,255,0.14)" />
          <circle cx="36" cy="28" r="3" fill={accentHex} />
          <line x1="48" y1="28" x2="188" y2="28" stroke="rgba(244,243,239,0.35)" strokeWidth="1.4" />
          <text x="234" y="31" textAnchor="middle" fill={accentHex} fontFamily="IBM Plex Mono, monospace" fontSize="8">
            SAFE
          </text>
        </svg>
      )}

      {project.visualKey === 'showalert' && (
        <svg viewBox="0 0 280 160" className="relative h-full w-full p-3" aria-hidden="true">
          {/* Cinema film frame + Telegram alert cadence */}
          <rect x="30" y="32" width="220" height="96" rx="4" fill="#151822" stroke={accentHex} strokeOpacity="0.65" strokeWidth="1.5" />
          {[42, 66, 90, 114, 138, 162, 186, 210, 232].map((x) => (
            <g key={x}>
              <rect x={x} y="39" width="8" height="6" rx="1" fill={`${accentHex}55`} />
              <rect x={x} y="115" width="8" height="6" rx="1" fill={`${accentHex}55`} />
            </g>
          ))}
          <circle cx="104" cy="80" r="20" fill="#101218" stroke={accentHex} strokeWidth="1.5" />
          <polygon points="99,71 115,80 99,89" fill={accentHex} />
          <path d="M 140 80 L 210 80" stroke={accentHex} strokeWidth="1.5" strokeDasharray="4 3" />
          <rect x="172" y="66" width="58" height="28" rx="3" fill="#101218" stroke={accentHex} />
          <text x="201" y="83" textAnchor="middle" fill="#F4F3EF" fontFamily="IBM Plex Mono, monospace" fontSize="9">
            ALERT
          </text>
        </svg>
      )}
    </div>
  );
}

export function ConceptBPlayingCards({ projects }: ConceptBPlayingCardsProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [pullingIndex, setPullingIndex] = useState<number | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const selectedProject = activeIndex !== null ? projects[activeIndex] ?? null : null;

  const handleCardSelect = (idx: number) => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      setActiveIndex(idx);
      return;
    }

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setPullingIndex(idx);
    timerRef.current = window.setTimeout(() => {
      setPullingIndex(null);
      setActiveIndex(idx);
    }, 160);
  };

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev - 1 + projects.length) % projects.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % projects.length));
  };

  return (
    <div className="relative">
      <div className="mb-7 flex items-center justify-center">
        <span className="inline-flex items-center gap-2.5 border border-accent/55 bg-accent/15 px-4 py-2 font-display text-xs font-bold uppercase tracking-[0.14em] text-[#F4F3EF] shadow-[0_0_20px_color-mix(in_srgb,var(--color-accent)_20%,transparent)] sm:text-sm">
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          <span>Choose a card to view full project</span>
        </span>
      </div>

      {/* Overlapping Side-by-Side Playing Card Stack */}
      <div className="mx-auto flex max-w-7xl items-stretch justify-center py-6 lg:py-8">
        {projects.map((project, idx) => {
          const theme = CARD_THEMES[project.visualKey];
          const isPulling = pullingIndex === idx;
          const zClass = isPulling ? 'z-40' : BASE_Z_CLASSES[idx % BASE_Z_CLASSES.length];

          return (
            <div
              key={project.id}
              className={`relative h-[245px] w-[120px] shrink-0 transition-all duration-300 ease-out min-[375px]:h-[275px] min-[375px]:w-[140px] min-[425px]:w-[155px] sm:h-[325px] sm:w-[200px] md:h-[350px] md:w-[225px] lg:h-auto lg:w-[270px] xl:w-[320px] ${
                idx > 0
                  ? '-ml-[68px] min-[375px]:-ml-[76px] min-[425px]:-ml-[80px] sm:-ml-[82px] md:-ml-[80px] lg:-ml-14 xl:-ml-10'
                  : ''
              } ${zClass} ${theme.offsetClass} ${theme.tiltClass} hover:z-30 hover:-translate-y-6 hover:rotate-0 hover:scale-[1.03] ${
                isPulling ? '-translate-y-10 rotate-0 scale-[1.06]' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => handleCardSelect(idx)}
                aria-label={`View collectible card ${project.indexLabel}: ${project.shortTitle}`}
                className="group/card relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-xl border border-white/15 bg-gradient-to-b from-[#1A1D26] via-[#13161D] to-[#0E1015] p-1.5 text-left shadow-[-10px_18px_36px_rgba(0,0,0,0.62)] transition-shadow duration-300 ease-out hover:shadow-[0_28px_60px_rgba(0,0,0,0.88)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:rounded-2xl sm:p-2 lg:p-3"
              >
                {/* Hover border highlight & subtle corner sheen */}
                <div
                  className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover/card:opacity-100 sm:rounded-2xl"
                  style={{
                    boxShadow: `inset 0 0 0 1px ${theme.accentHex}80, 0 0 28px ${theme.accentHex}22`,
                    background: `radial-gradient(circle at 80% 12%, ${theme.accentHex}16, transparent 52%)`,
                  }}
                  aria-hidden="true"
                />

                {/* Inner Playing-Card Double Frame */}
                <div
                  className="relative flex flex-1 flex-col justify-between rounded-lg border p-2 sm:rounded-xl sm:p-3 lg:p-4"
                  style={{ borderColor: `${theme.accentHex}38` }}
                >
                  {/* Mobile / Tablet Compact Stack View: Number & Vertical Title Only */}
                  <div className="flex h-full w-[34px] flex-col items-center justify-between py-1 min-[375px]:w-[44px] min-[425px]:w-[52px] sm:w-[88px] lg:hidden">
                    <span
                      className="font-display text-lg font-bold leading-none tracking-tight min-[375px]:text-xl sm:text-2xl"
                      style={{ color: theme.accentHex }}
                    >
                      {project.indexLabel}
                    </span>

                    <span className="[writing-mode:vertical-rl] rotate-180 whitespace-nowrap font-display text-sm font-bold tracking-wide text-[#F4F3EF] min-[375px]:text-base sm:text-lg">
                      {project.shortTitle}
                    </span>
                  </div>

                  {/* Desktop Full Card View (Unchanged) */}
                  <div className="hidden lg:flex lg:flex-1 lg:flex-col lg:justify-between">
                    {/* Top Corner Index & Suit Badge */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-col leading-none">
                        <span
                          className="font-display text-3xl font-bold tracking-tight"
                          style={{ color: theme.accentHex }}
                        >
                          {project.indexLabel}
                        </span>
                        <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[#A5A7B0]">
                          {project.kind === 'commercial' ? 'CLIENT' : 'MINI'}
                        </span>
                      </div>

                      <div className="text-right">
                        <span
                          className="inline-block rounded-sm border px-2 py-0.5 font-mono text-[8.5px] font-medium uppercase tracking-[0.14em]"
                          style={{
                            color: theme.accentHex,
                            borderColor: `${theme.accentHex}45`,
                            backgroundColor: theme.softBg,
                          }}
                        >
                          {theme.suitLabel}
                        </span>
                        <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[#A5A7B0]">
                          {theme.editionTag}
                        </p>
                      </div>
                    </div>

                    {/* Card Artwork / Screenshot Window */}
                    <div
                      className="my-4 aspect-[16/10] w-full overflow-hidden rounded-lg border"
                      style={{ borderColor: `${theme.accentHex}30` }}
                    >
                      <CardArtwork project={project} accentHex={theme.accentHex} />
                    </div>

                    {/* Card Title, Category & Compact Tech Labels */}
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5A7B0]">
                        {project.category}
                      </p>
                      <h3 className="mt-1 font-display text-xl font-bold leading-snug tracking-tight text-[#F4F3EF]">
                        {project.shortTitle}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#A5A7B0]">
                        {project.description}
                      </p>

                      {/* Compact technology / status labels */}
                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {project.technologies.length > 0 ? (
                          project.technologies.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-white/10 bg-[#181B24] px-2 py-0.5 font-mono text-[10px] text-[#E6E5E0]"
                            >
                              {tech}
                            </span>
                          ))
                        ) : (
                          <span className="rounded border border-white/10 bg-[#181B24] px-2 py-0.5 font-mono text-[10px] text-[#E6E5E0]">
                            {project.statusNote}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Bottom Card Pip & VIEW PROJECT */}
                    <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                      <span
                        className="inline-flex items-center gap-1 font-mono text-[10px] font-medium uppercase tracking-[0.18em] transition-transform duration-200 group-hover/card:translate-x-0.5"
                        style={{ color: theme.accentHex }}
                      >
                        <span>VIEW PROJECT</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>

                      <span
                        className="rotate-180 font-display text-sm font-bold leading-none opacity-65"
                        style={{ color: theme.accentHex }}
                        aria-hidden="true"
                      >
                        {project.indexLabel}
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            </div>
          );
        })}
      </div>

      <ProjectPresentationModal
        project={selectedProject}
        onClose={() => setActiveIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
        currentPosition={activeIndex ?? undefined}
        totalCount={projects.length}
      />
    </div>
  );
}
