import type { SkillCategory } from '../data/portfolio';
import { RevealBlock } from './MotionPrimitives';

interface SkillCategoryCardProps {
  category: SkillCategory;
  index: number;
  className?: string;
}

export function SkillCategoryCard({
  category,
  index,
  className = '',
}: SkillCategoryCardProps) {
  return (
    <RevealBlock delay={index * 0.04} className={className}>
      <div className="flex h-full flex-col border border-white/10 bg-[#17191F] p-6 transition-colors duration-200 hover:border-[#8C9CFF]/40">
        <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
          <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#F4F3EF]">
            {category.title}
          </h3>
          <span className="font-mono text-[11px] text-[#8C9CFF]">
            /{category.index}
          </span>
        </div>

        <ul className="flex flex-wrap gap-2">
          {category.items.map((item) => (
            <li
              key={item}
              className="border border-white/10 bg-[#1D2028] px-3 py-1.5 font-display text-sm text-[#F4F3EF] transition-colors hover:border-[#8C9CFF]/50"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </RevealBlock>
  );
}
