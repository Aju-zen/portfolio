import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { ResumeNoticeModal } from './ResumeNoticeModal';

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const [portraitError, setPortraitError] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [checkingResume, setCheckingResume] = useState(false);

  const handleResumeDownload = async () => {
    if (checkingResume) return;
    setCheckingResume(true);
    try {
      const response = await fetch(PORTFOLIO_DATA.profile.resumePath, {
        method: 'HEAD',
        cache: 'no-store',
      });
      const contentType = response.headers.get('content-type') ?? '';
      if (response.ok && contentType.includes('application/pdf')) {
        const link = document.createElement('a');
        link.href = PORTFOLIO_DATA.profile.resumePath;
        link.download = PORTFOLIO_DATA.profile.resumeFileName;
        document.body.appendChild(link);
        link.click();
        link.remove();
      } else {
        setResumeModalOpen(true);
      }
    } catch {
      setResumeModalOpen(true);
    } finally {
      setCheckingResume(false);
    }
  };

  return (
    <section
      id="home"
      aria-label="Hero introduction"
      className="editorial-grid-bg relative overflow-x-clip border-b border-white/10 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Top editorial index strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: HERO_EASE }}
          className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A5A7B0] lg:mb-14"
        >
          <span className="flex items-center gap-2.5 text-[#F4F3EF]">
            <span className="h-1.5 w-1.5 bg-[#8C9CFF]" aria-hidden="true" />
            {PORTFOLIO_DATA.hero.indexLabel}
          </span>
          <span>{PORTFOLIO_DATA.profile.identity}</span>
        </motion.div>

        {/* Main Asymmetric Composition */}
        <div className="relative grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-0">
          {/* Left / Primary Editorial Typography Column */}
          <div className="relative z-20 lg:col-start-1 lg:col-end-9 lg:row-start-1 lg:pr-8">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, ease: HERO_EASE }}
              className="font-display text-[clamp(2.5rem,7.2vw,5.4rem)] font-bold uppercase leading-[0.94] tracking-[-0.035em] text-[#F4F3EF]"
            >
              <span className="block">{PORTFOLIO_DATA.hero.headlineTop}</span>
              <span className="my-1 block font-editorial text-[clamp(2.85rem,7.8vw,5.9rem)] font-normal italic normal-case leading-[0.98] tracking-[-0.02em] text-[#8C9CFF] sm:pl-10 lg:pl-14">
                {PORTFOLIO_DATA.hero.headlineItalic}
              </span>
              <span className="block">{PORTFOLIO_DATA.hero.headlineBottom}</span>
            </motion.h1>

            {/* Hairline rule + Supporting Copy */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.1, ease: HERO_EASE }}
              className="mt-8 border-t border-white/10 pt-7 sm:mt-10 sm:max-w-xl"
            >
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.16em] text-[#8C9CFF]">
                {PORTFOLIO_DATA.hero.leadStatement}
              </p>
              <p className="text-base leading-relaxed text-[#A5A7B0] sm:text-[17px]">
                {PORTFOLIO_DATA.hero.intro}
              </p>
            </motion.div>

            {/* Primary Calls to Action */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.18, ease: HERO_EASE }}
              className="mt-8 flex flex-wrap items-center gap-3.5 sm:mt-10"
            >
              <a
                href="#work"
                className="inline-flex min-h-[46px] items-center gap-2.5 bg-[#F4F3EF] px-5 py-3 font-display text-sm font-semibold tracking-wide text-[#101114] transition-colors hover:bg-[#8C9CFF]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleResumeDownload}
                disabled={checkingResume}
                className="inline-flex min-h-[46px] items-center gap-2.5 border border-white/15 bg-[#17191F] px-5 py-3 font-display text-sm font-medium text-[#F4F3EF] transition-colors hover:border-[#8C9CFF]/70 hover:text-[#8C9CFF] disabled:opacity-60"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{checkingResume ? 'Checking PDF...' : 'Download Resume'}</span>
              </button>

              <a
                href="#contact"
                className="editorial-link inline-flex min-h-[46px] items-center gap-1.5 px-2 py-2 font-display text-sm font-medium text-[#F4F3EF] transition-colors hover:text-[#8C9CFF]"
              >
                <span>Let&apos;s Work Together</span>
                <ArrowUpRight className="h-4 w-4 text-[#8C9CFF]" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* Right / Single Editorial Portrait Composition (subtle off-frame overlap on lg+) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: HERO_EASE }}
            className="relative z-10 mx-auto w-full max-w-[360px] lg:col-start-9 lg:col-end-13 lg:row-start-1 lg:-ml-8 lg:mt-6 lg:max-w-none"
          >
            {/* Off-frame architectural accent border behind portrait */}
            <div
              className="pointer-events-none absolute -top-3 -right-3 hidden h-full w-full border border-[#8C9CFF]/30 sm:block"
              aria-hidden="true"
            />

            <figure className="relative border border-white/15 bg-[#17191F] p-2.5 sm:p-3">
              {/* Top frame registration header */}
              <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#A5A7B0]">
                <span>FIG. 01 — PORTRAIT</span>
                <span className="text-[#8C9CFF]">{PORTFOLIO_DATA.profile.shortLocation}</span>
              </div>

              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#101114]">
                {!portraitError ? (
                  <img
                    src={PORTFOLIO_DATA.profile.portraitPath}
                    alt="Editorial portrait of Ajay R, Full-Stack Developer and Creative Editor"
                    width={800}
                    height={1000}
                    loading="eager"
                    fetchPriority="high"
                    onError={() => setPortraitError(true)}
                    className="h-full w-full object-cover object-top contrast-[1.03] brightness-95 transition-transform duration-500 hover:scale-[1.015]"
                  />
                ) : (
                  /* Dignified architectural placeholder until /public/images/ajay-profile.webp is added */
                  <div
                    role="img"
                    aria-label="Portrait image slot for Ajay R at /public/images/ajay-profile.webp"
                    className="relative flex h-full w-full flex-col justify-between border border-dashed border-white/15 bg-[#17191F] p-5"
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#A5A7B0]">
                      <span>4 : 5 RATIO</span>
                      <span className="text-[#8C9CFF]">ASSET SLOT</span>
                    </div>

                    {/* Minimal architectural crosshairs */}
                    <div className="my-auto flex flex-col items-center text-center">
                      <div className="relative mb-4 flex h-16 w-16 items-center justify-center border border-white/15">
                        <span className="font-display text-lg font-bold tracking-wider text-[#F4F3EF]">
                          AR
                        </span>
                        <span
                          className="absolute -top-1 -left-1 h-2 w-2 border-t border-l border-[#8C9CFF]"
                          aria-hidden="true"
                        />
                        <span
                          className="absolute -right-1 -bottom-1 h-2 w-2 border-r border-b border-[#8C9CFF]"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="font-display text-sm font-medium text-[#F4F3EF]">
                        Ajay R Portrait
                      </p>
                      <p className="mt-1.5 max-w-[220px] font-mono text-[11px] leading-relaxed text-[#A5A7B0]">
                        Insert photograph at{' '}
                        <span className="text-[#F4F3EF]">/public/images/ajay-profile.webp</span>
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] tracking-wider text-[#A5A7B0]">
                      <span>MONO / EDITORIAL</span>
                      <span>WEBP</span>
                    </div>
                  </div>
                )}

                {/* Subtle bottom gradient vignette to frame caption cleanly without covering face */}
                {!portraitError && (
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#101114]/80 to-transparent"
                    aria-hidden="true"
                  />
                )}
              </div>

              <figcaption className="mt-2.5 flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5A7B0]">
                <span>{PORTFOLIO_DATA.profile.brandName}</span>
                <span>2026 EDITION</span>
              </figcaption>
            </figure>
          </motion.div>
        </div>

        {/* Bottom Technical Metadata Strip */}
        <motion.dl
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.24, ease: HERO_EASE }}
          className="mt-14 grid grid-cols-1 divide-y divide-white/10 border border-white/10 bg-[#17191F]/70 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:mt-16"
        >
          {PORTFOLIO_DATA.hero.metadata.map((item) => (
            <div key={item.label} className="px-5 py-4">
              <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A5A7B0]">
                {item.label}
              </dt>
              <dd className="mt-1 font-display text-sm font-medium leading-snug text-[#F4F3EF]">
                {item.value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>

      <ResumeNoticeModal open={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
    </section>
  );
}
