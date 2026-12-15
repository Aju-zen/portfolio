import { GraduationCap, MapPin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { RevealBlock } from './MotionPrimitives';
import { SectionHeading } from './SectionHeading';

export function AboutSection() {
  const { title, number, summary, education, pillars } = PORTFOLIO_DATA.aboutSection;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-white/10 bg-[#101114] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div id="about-heading">
          <SectionHeading title={title} number={number} offset />
        </div>

        {/* Bento-inspired asymmetric layout: Summary + Education Card */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Editorial Summary & Pillars */}
          <RevealBlock className="flex flex-col justify-between border border-white/10 bg-[#17191F] p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <div>
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8C9CFF]">
                PROFILE OVERVIEW
              </p>
              <p className="font-display text-lg leading-relaxed text-[#F4F3EF] sm:text-xl sm:leading-relaxed">
                {summary}
              </p>
            </div>

            {/* Three compact editorial discipline notes */}
            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
              {pillars.map((pillar) => (
                <div key={pillar.index}>
                  <span className="font-mono text-[11px] text-[#8C9CFF]">
                    [{pillar.index}]
                  </span>
                  <h3 className="mt-1.5 font-display text-sm font-semibold tracking-wide text-[#F4F3EF]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A5A7B0]">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>
          </RevealBlock>

          {/* Right: Structured Education & Location Card */}
          <RevealBlock delay={0.08} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between border border-white/10 bg-[#1D2028] p-6 sm:p-8 lg:p-10">
              <div>
                <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8C9CFF]">
                    EDUCATION
                  </span>
                  <GraduationCap className="h-4 w-4 text-[#8C9CFF]" aria-hidden="true" />
                </div>

                <h3 className="font-display text-xl font-semibold leading-snug text-[#F4F3EF] sm:text-2xl">
                  {education.institution}
                </h3>

                <p className="mt-2 font-editorial text-lg italic text-[#F4F3EF]/90">
                  {education.degree}
                </p>

                <dl className="mt-8 grid grid-cols-2 gap-px border border-white/10 bg-white/10">
                  <div className="bg-[#17191F] p-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A5A7B0]">
                      DURATION
                    </dt>
                    <dd className="mt-1 font-mono text-sm font-medium text-[#F4F3EF]">
                      {education.duration}
                    </dd>
                  </div>
                  <div className="bg-[#17191F] p-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A5A7B0]">
                      CGPA
                    </dt>
                    <dd className="mt-1 font-mono text-sm font-medium text-[#8C9CFF]">
                      {education.cgpa}
                    </dd>
                  </div>
                  <div className="bg-[#17191F] p-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A5A7B0]">
                      STANDING
                    </dt>
                    <dd className="mt-1 font-display text-sm font-medium text-[#F4F3EF]">
                      {education.currentYear}
                    </dd>
                  </div>
                  <div className="bg-[#17191F] p-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A5A7B0]">
                      LOCATION
                    </dt>
                    <dd className="mt-1 flex items-center gap-1.5 font-display text-sm font-medium text-[#F4F3EF]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#8C9CFF]" aria-hidden="true" />
                      <span>{education.location}</span>
                    </dd>
                  </div>
                </dl>
              </div>

              <p className="mt-6 border-t border-white/10 pt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#A5A7B0]">
                CONTINUOUS LEARNING IN FULL-STACK &amp; AI SYSTEMS
              </p>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
