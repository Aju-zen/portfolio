import { RevealBlock, SwipeText } from './MotionPrimitives';

interface SectionHeadingProps {
  title: string;
  number: string;
  subtitle?: string;
  offset?: boolean;
  eyebrow?: string;
  eyebrowProminent?: boolean;
}

export function SectionHeading({
  title,
  number,
  subtitle,
  offset = false,
  eyebrow,
  eyebrowProminent = false,
}: SectionHeadingProps) {
  return (
    <div className="mb-12 border-b border-white/10 pb-8 md:mb-16">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className={offset ? 'md:pl-8 lg:pl-14' : ''}>
          {eyebrow && (
            <RevealBlock>
              {eyebrowProminent ? (
                <p className="mb-3 inline-flex items-center gap-2.5 border border-[#8C9CFF]/45 bg-[#8C9CFF]/12 px-3 py-1.5 font-display text-xs font-bold uppercase tracking-[0.2em] text-[#F4F3EF] sm:text-sm">
                  <span className="h-1.5 w-1.5 bg-[#8C9CFF]" aria-hidden="true" />
                  <span>{eyebrow}</span>
                </p>
              ) : (
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#8C9CFF]">
                  {eyebrow}
                </p>
              )}
            </RevealBlock>
          )}
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h2
              aria-label={title}
              className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#F4F3EF] sm:text-4xl lg:text-5xl"
            >
              <SwipeText text={title} />
            </h2>
            <span className="font-mono text-lg font-medium tracking-widest text-[#8C9CFF] sm:text-xl">
              / {number}
            </span>
          </div>
        </div>

        {subtitle && (
          <RevealBlock delay={0.08}>
            <p className="max-w-md font-display text-sm leading-relaxed text-[#A5A7B0] sm:text-base md:text-right">
              {subtitle}
            </p>
          </RevealBlock>
        )}
      </div>
    </div>
  );
}
