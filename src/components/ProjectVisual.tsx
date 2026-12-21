import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize2,
  X,
} from 'lucide-react';

type VisualKey = 'fittracker' | 'jobconnect' | 'phishguard' | 'showalert' | 'sneha' | 'gym';

interface ProjectVisualProps {
  visualKey: VisualKey;
  title: string;
  screenshotPath?: string;
  galleryImages?: readonly string[];
  galleryLabel?: string;
  domainLabel?: string;
  websiteUrl?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function ProjectVisual({
  visualKey,
  title,
  screenshotPath,
  galleryImages,
  galleryLabel,
  domainLabel,
  websiteUrl,
  open,
  onOpenChange,
}: ProjectVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [internalOpen, setInternalOpen] = useState(false);
  const [galleryMode, setGalleryMode] = useState<'grid' | 'single'>('grid');
  const [activeIndex, setActiveIndex] = useState(0);

  const isControlled = open !== undefined;
  const lightboxOpen = isControlled ? open : internalOpen;
  const hasGallery = Boolean(galleryImages && galleryImages.length > 0);

  const setLightboxOpen = useCallback(
    (next: boolean) => {
      if (next) {
        setGalleryMode('grid');
        setActiveIndex(0);
      }
      if (!isControlled) {
        setInternalOpen(next);
      }
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange]
  );

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxOpen(false);
      } else if (hasGallery && galleryImages && galleryMode === 'single') {
        if (event.key === 'ArrowRight') {
          setActiveIndex((prev) => (prev + 1) % galleryImages.length);
        } else if (event.key === 'ArrowLeft') {
          setActiveIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, hasGallery, galleryImages, galleryMode, setLightboxOpen]);

  if (screenshotPath && !imgFailed) {
    return (
      <>
        <div className="relative mx-auto w-full max-w-[520px]">
          {/* Offset architectural accent border echoing the Hero portrait frame */}
          <div
            className="pointer-events-none absolute -top-2.5 -right-2.5 hidden h-full w-full border border-accent/30 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:block"
            aria-hidden="true"
          />

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={
              hasGallery
                ? `Open ${title} ${galleryLabel ?? 'gallery'}`
                : `Inspect ${title} interface preview`
            }
            className="group/preview relative block w-full cursor-zoom-in overflow-hidden border border-white/15 bg-[#13151B] text-left shadow-[0_18px_40px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/55 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            {/* Minimal architectural browser chrome */}
            <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#17191F] px-3 py-2">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                <span className="h-1.5 w-1.5 rounded-full bg-accent/80" />
              </div>

              <span className="truncate font-mono text-[9px] uppercase tracking-[0.14em] text-[#A5A7B0]">
                {domainLabel ?? title.toUpperCase()}
              </span>

              <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[9px] uppercase tracking-[0.14em] text-accent transition-colors group-hover/preview:text-[#F4F3EF]">
                {hasGallery && galleryImages ? (
                  <>
                    <LayoutGrid className="h-2.5 w-2.5" aria-hidden="true" />
                    <span className="hidden sm:inline">GALLERY ({galleryImages.length})</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="h-2.5 w-2.5" aria-hidden="true" />
                    <span className="hidden sm:inline">EXPAND</span>
                  </>
                )}
              </span>
            </div>

            {/* Uncropped proportional website preview */}
            <div className="relative bg-[#101114]">
              <img
                src={screenshotPath}
                alt={`${title} website interface preview`}
                loading="lazy"
                onError={() => setImgFailed(true)}
                className="block h-auto w-full transition-transform duration-500 group-hover/preview:scale-[1.015]"
              />
            </div>
          </button>
        </div>

        {lightboxOpen &&
          createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={
                hasGallery
                  ? `${title} ${galleryLabel ?? 'gallery'}`
                  : `${title} full interface preview`
              }
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-6"
              onClick={() => setLightboxOpen(false)}
            >
              <div
                className="flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden border border-white/15 bg-[#13151B] shadow-[0_24px_80px_rgba(0,0,0,0.8)]"
                onClick={(event) => event.stopPropagation()}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#17191F] px-4 py-3 sm:px-5">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
                      <span className="h-2 w-2 rounded-full bg-white/25" />
                      <span className="h-2 w-2 rounded-full bg-white/25" />
                      <span className="h-2 w-2 rounded-full bg-accent" />
                    </div>
                    <span className="truncate font-mono text-[11px] uppercase tracking-[0.16em] text-[#F4F3EF]">
                      {title}
                      {hasGallery && galleryLabel ? ` — ${galleryLabel}` : ''}
                    </span>
                    {hasGallery && galleryImages ? (
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                        {galleryMode === 'grid'
                          ? `${galleryImages.length} SCREENS`
                          : `0${activeIndex + 1} / 0${galleryImages.length}`}
                      </span>
                    ) : domainLabel ? (
                      <span className="hidden truncate font-mono text-[10px] uppercase tracking-[0.14em] text-[#A5A7B0] md:inline">
                        — {domainLabel}
                      </span>
                    ) : null}
                  </div>

                  <div className="flex items-center gap-2.5">
                    {hasGallery && galleryMode === 'single' ? (
                      <button
                        type="button"
                        onClick={() => setGalleryMode('grid')}
                        className="inline-flex items-center gap-1.5 border border-white/15 bg-[#101114] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#F4F3EF] transition-colors hover:border-accent hover:text-accent"
                      >
                        <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>All Screens</span>
                      </button>
                    ) : null}

                    {websiteUrl ? (
                      <a
                        href={websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-[#F4F3EF] px-3 py-1.5 font-display text-xs font-semibold text-[#101114] transition-colors hover:bg-accent"
                      >
                        <span>Visit Live Site</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}

                    <button
                      type="button"
                      onClick={() => setLightboxOpen(false)}
                      aria-label="Close preview"
                      className="flex h-8 w-8 items-center justify-center border border-white/15 text-[#A5A7B0] transition-colors hover:border-white/30 hover:text-[#F4F3EF]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {hasGallery && galleryImages ? (
                  galleryMode === 'grid' ? (
                    <div className="overflow-y-auto bg-[#101114] p-4 sm:p-6">
                      <div
                        className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${
                          galleryImages.length <= 6 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
                        }`}
                      >
                        {galleryImages.map((imgSrc, idx) => (
                          <button
                            key={imgSrc}
                            type="button"
                            onClick={() => {
                              setActiveIndex(idx);
                              setGalleryMode('single');
                            }}
                            className="group/thumb flex flex-col overflow-hidden border border-white/15 bg-[#17191F] text-left transition-all hover:-translate-y-0.5 hover:border-accent focus-visible:outline-2 focus-visible:outline-accent"
                          >
                            <div className="flex items-center justify-between border-b border-white/10 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em]">
                              <span className="text-accent">0{idx + 1}</span>
                              <span className="text-[#A5A7B0] transition-colors group-hover/thumb:text-[#F4F3EF]">
                                VIEW
                              </span>
                            </div>
                            <div className="aspect-[16/10] w-full overflow-hidden bg-[#101114]">
                              <img
                                src={imgSrc}
                                alt={`${title} ${galleryLabel ?? 'dashboard'} screenshot ${idx + 1}`}
                                loading="lazy"
                                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover/thumb:scale-[1.03]"
                              />
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-1 flex-col overflow-hidden bg-[#101114]">
                      <div className="relative flex flex-1 items-center justify-center overflow-hidden p-3 sm:p-5">
                        <button
                          type="button"
                          onClick={() =>
                            setActiveIndex(
                              (prev) => (prev - 1 + galleryImages.length) % galleryImages.length
                            )
                          }
                          aria-label="Previous screenshot"
                          className="absolute left-3 z-10 flex h-10 w-10 items-center justify-center border border-white/20 bg-[#17191F]/90 text-[#F4F3EF] transition-colors hover:border-accent hover:text-accent sm:left-5"
                        >
                          <ChevronLeft className="h-5 w-5" />
                        </button>

                        <img
                          src={galleryImages[activeIndex]}
                          alt={`${title} ${galleryLabel ?? 'dashboard'} screenshot ${activeIndex + 1}`}
                          className="max-h-[62vh] w-auto max-w-full object-contain"
                        />

                        <button
                          type="button"
                          onClick={() =>
                            setActiveIndex((prev) => (prev + 1) % galleryImages.length)
                          }
                          aria-label="Next screenshot"
                          className="absolute right-3 z-10 flex h-10 w-10 items-center justify-center border border-white/20 bg-[#17191F]/90 text-[#F4F3EF] transition-colors hover:border-accent hover:text-accent sm:right-5"
                        >
                          <ChevronRight className="h-5 w-5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2 overflow-x-auto border-t border-white/10 bg-[#17191F] px-4 py-3">
                        {galleryImages.map((imgSrc, idx) => (
                          <button
                            key={imgSrc}
                            type="button"
                            onClick={() => setActiveIndex(idx)}
                            aria-label={`View screenshot ${idx + 1}`}
                            className={`relative h-14 w-24 shrink-0 overflow-hidden border transition-all ${
                              idx === activeIndex
                                ? 'border-accent ring-1 ring-accent'
                                : 'border-white/15 opacity-60 hover:opacity-100'
                            }`}
                          >
                            <img
                              src={imgSrc}
                              alt=""
                              className="h-full w-full object-cover object-top"
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  )
                ) : (
                  <div className="flex items-center justify-center bg-[#101114] p-2 sm:p-4">
                    <img
                      src={screenshotPath}
                      alt={`${title} website interface full preview`}
                      className="max-h-[78vh] w-auto max-w-full object-contain"
                    />
                  </div>
                )}
              </div>
            </div>,
            document.body
          )}
      </>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#101114]"
    >
      {/* Subtle blueprint dot/line grid */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {visualKey === 'fittracker' && (
        <svg viewBox="0 0 400 250" className="relative h-full w-full">
          {/* 17-week timeline & macro cadence */}
          <line x1="36" y1="196" x2="364" y2="196" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
          <line x1="36" y1="54" x2="36" y2="196" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
          <polyline
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="2"
            points="44,174 88,162 132,166 176,138 220,126 264,104 308,92 356,68"
          />
          {[44, 88, 132, 176, 220, 264, 308, 356].map((x, idx) => {
            const ys = [174, 162, 166, 138, 126, 104, 92, 68];
            return (
              <g key={x}>
                <line
                  x1={x}
                  y1={ys[idx]}
                  x2={x}
                  y2="196"
                  stroke="var(--color-accent)"
                  strokeOpacity={0.22}
                  strokeDasharray="3 3"
                />
                <circle
                  cx={x}
                  cy={ys[idx]}
                  r={idx === 7 ? 4.5 : 3}
                  fill={idx === 7 ? 'var(--color-accent)' : '#101114'}
                  stroke="var(--color-accent)"
                  strokeWidth="1.5"
                />
              </g>
            );
          })}
          <rect x="242" y="34" width="122" height="24" fill="#17191F" stroke="rgba(255,255,255,0.14)" />
          <text
            x="252"
            y="50"
            fill="#F4F3EF"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10"
            letterSpacing="1.4"
          >
            17-WK CADENCE
          </text>
        </svg>
      )}

      {visualKey === 'jobconnect' && (
        <svg viewBox="0 0 400 250" className="relative h-full w-full">
          {/* Candidate-to-Role AI Matching Matrix */}
          <rect x="44" y="48" width="112" height="154" fill="#17191F" stroke="rgba(255,255,255,0.16)" />
          <rect x="244" y="48" width="112" height="154" fill="#17191F" stroke="rgba(255,255,255,0.16)" />
          {[76, 108, 140, 172].map((y, i) => (
            <g key={y}>
              <line x1="60" y1={y} x2="140" y2={y} stroke="rgba(244,243,239,0.35)" strokeWidth="1.5" />
              <line x1="260" y1={y} x2="340" y2={y} stroke="rgba(244,243,239,0.25)" strokeWidth="1.5" />
              <path
                d={`M 156 ${y} C 195 ${y}, 205 ${i === 1 ? 108 : 76 + ((i + 1) % 4) * 32}, 244 ${
                  i === 1 ? 108 : 76 + ((i + 1) % 4) * 32
                }`}
                fill="none"
                stroke={i === 1 ? 'var(--color-accent)' : 'rgba(255,255,255,0.18)'}
                strokeWidth={i === 1 ? '2' : '1'}
              />
            </g>
          ))}
          <circle cx="200" cy="125" r="22" fill="#101114" stroke="var(--color-accent)" strokeWidth="1.5" />
          <text
            x="200"
            y="129"
            textAnchor="middle"
            fill="var(--color-accent)"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10"
            letterSpacing="1"
          >
            AI
          </text>
        </svg>
      )}

      {visualKey === 'phishguard' && (
        <svg viewBox="0 0 400 250" className="relative h-full w-full">
          {/* URL Inspection & Risk Boundary Geometry */}
          <rect x="44" y="56" width="312" height="36" fill="#17191F" stroke="rgba(255,255,255,0.16)" />
          <circle cx="62" cy="74" r="4" fill="var(--color-accent)" />
          <line x1="78" y1="74" x2="262" y2="74" stroke="rgba(244,243,239,0.45)" strokeWidth="1.5" />
          <rect x="292" y="65" width="52" height="18" fill="var(--color-accent)" fillOpacity={0.16} stroke="var(--color-accent)" />
          <text
            x="318"
            y="77"
            textAnchor="middle"
            fill="var(--color-accent)"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9"
          >
            SCAN
          </text>
          <polygon
            points="200,114 242,132 242,170 200,200 158,170 158,132"
            fill="#17191F"
            stroke="var(--color-accent)"
            strokeWidth="1.5"
          />
          <polyline
            points="184,156 196,168 218,144"
            fill="none"
            stroke="#F4F3EF"
            strokeWidth="2"
          />
          <line x1="44" y1="158" x2="142" y2="158" stroke="rgba(255,255,255,0.12)" strokeDasharray="4 4" />
          <line x1="258" y1="158" x2="356" y2="158" stroke="rgba(255,255,255,0.12)" strokeDasharray="4 4" />
        </svg>
      )}

      {visualKey === 'showalert' && (
        <svg viewBox="0 0 400 250" className="relative h-full w-full">
          {/* Polling Watcher -> Trigger -> Telegram Dispatch */}
          <rect x="44" y="96" width="84" height="56" fill="#17191F" stroke="rgba(255,255,255,0.16)" />
          <rect x="158" y="96" width="84" height="56" fill="#17191F" stroke="var(--color-accent)" />
          <rect x="272" y="96" width="84" height="56" fill="#17191F" stroke="rgba(255,255,255,0.16)" />
          <line x1="128" y1="124" x2="158" y2="124" stroke="var(--color-accent)" strokeWidth="1.5" />
          <line x1="242" y1="124" x2="272" y2="124" stroke="var(--color-accent)" strokeWidth="1.5" />
          <text
            x="86"
            y="128"
            textAnchor="middle"
            fill="#A5A7B0"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10"
          >
            WATCH
          </text>
          <text
            x="200"
            y="128"
            textAnchor="middle"
            fill="var(--color-accent)"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10"
          >
            DIFF
          </text>
          <text
            x="314"
            y="128"
            textAnchor="middle"
            fill="#F4F3EF"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10"
          >
            ALERT
          </text>
        </svg>
      )}

      {visualKey === 'sneha' && (
        <svg viewBox="0 0 400 250" className="relative h-full w-full">
          {/* Architectural wireframe schematic for Sneha Wire Netting web platform */}
          <rect x="28" y="26" width="344" height="198" fill="#17191F" stroke="rgba(255,255,255,0.16)" />
          <line x1="28" y1="54" x2="372" y2="54" stroke="rgba(255,255,255,0.12)" />
          <circle cx="44" cy="40" r="3" fill="rgba(255,255,255,0.28)" />
          <circle cx="56" cy="40" r="3" fill="rgba(255,255,255,0.28)" />
          <circle cx="68" cy="40" r="3" fill="var(--color-accent)" />
          <text
            x="200"
            y="43"
            textAnchor="middle"
            fill="#A5A7B0"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9"
            letterSpacing="1"
          >
            {domainLabel ?? 'SNEHAWIRENETTING.IN'}
          </text>
          {/* Catalogue wireframe blocks */}
          <rect x="48" y="72" width="136" height="62" fill="#101114" stroke="rgba(255,255,255,0.14)" />
          <line x1="48" y1="72" x2="184" y2="134" stroke="var(--color-accent)" strokeOpacity={0.25} />
          <line x1="184" y1="72" x2="48" y2="134" stroke="var(--color-accent)" strokeOpacity={0.25} />
          <rect x="200" y="72" width="152" height="12" fill="rgba(244,243,239,0.25)" />
          <rect x="200" y="94" width="118" height="8" fill="rgba(165,167,176,0.2)" />
          <rect x="200" y="110" width="96" height="8" fill="rgba(165,167,176,0.2)" />
          <rect x="48" y="152" width="94" height="52" fill="#101114" stroke="rgba(255,255,255,0.1)" />
          <rect x="153" y="152" width="94" height="52" fill="#101114" stroke="rgba(255,255,255,0.1)" />
          <rect x="258" y="152" width="94" height="52" fill="#101114" stroke="var(--color-accent)" strokeOpacity="0.45" />
        </svg>
      )}

      {visualKey === 'gym' && (
        <svg viewBox="0 0 400 250" className="relative h-full w-full">
          {/* Attendance percentage & session planning schematic */}
          <rect x="34" y="34" width="332" height="182" fill="#17191F" stroke="rgba(255,255,255,0.14)" />
          <circle
            cx="126"
            cy="125"
            r="46"
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="8"
          />
          <circle
            cx="126"
            cy="125"
            r="46"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="8"
            strokeDasharray="216 289"
            transform="rotate(-90 126 125)"
          />
          <text
            x="126"
            y="129"
            textAnchor="middle"
            fill="#F4F3EF"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="13"
            fontWeight="500"
          >
            ATTEND %
          </text>
          {/* Session grid */}
          {[0, 1, 2, 3, 4].map((col) =>
            [0, 1, 2].map((row) => (
              <rect
                key={`${col}-${row}`}
                x={208 + col * 28}
                y={80 + row * 28}
                width="20"
                height="20"
                fill={(col + row) % 3 === 0 ? 'var(--color-accent)' : '#101114'}
                fillOpacity={(col + row) % 3 === 0 ? 0.35 : 1}
                stroke={(col + row) % 3 === 0 ? 'var(--color-accent)' : 'rgba(255,255,255,0.14)'}
              />
            ))
          )}
        </svg>
      )}
    </div>
  );
}
