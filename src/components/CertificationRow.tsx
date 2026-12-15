import type { CertificationItem } from '../data/portfolio';

interface CertificationRowProps {
  certification: CertificationItem;
}

export function CertificationRow({ certification }: CertificationRowProps) {
  return (
    <div className="group flex flex-col justify-between gap-2 border-b border-white/10 py-4 transition-colors hover:border-[#8C9CFF]/40 sm:flex-row sm:items-center sm:gap-6 sm:px-3">
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-xs text-[#8C9CFF]">{certification.index}</span>
        <h3 className="font-display text-base font-medium text-[#F4F3EF] transition-colors group-hover:text-[#8C9CFF] sm:text-lg">
          {certification.title}
        </h3>
      </div>

      <span className="pl-8 font-mono text-xs uppercase tracking-[0.15em] text-[#A5A7B0] sm:pl-0">
        {certification.issuer}
      </span>
    </div>
  );
}
