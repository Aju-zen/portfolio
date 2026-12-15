import { PORTFOLIO_DATA } from '../data/portfolio';

export function Footer() {
  const { profile } = PORTFOLIO_DATA;

  return (
    <footer className="bg-[#101114] py-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <div>
          <p className="font-display text-base font-bold tracking-[0.14em] text-[#F4F3EF]">
            {profile.brandName}
          </p>
          <p className="mt-1 font-display text-xs text-[#A5A7B0]">
            {profile.footerIdentity}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-[#A5A7B0]">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#8C9CFF]"
          >
            GitHub
          </a>
          <span aria-hidden="true">·</span>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#8C9CFF]"
          >
            LinkedIn
          </a>
          <span aria-hidden="true">·</span>
          <a
            href={`mailto:${profile.email}`}
            className="transition-colors hover:text-[#8C9CFF]"
          >
            Email
          </a>
        </div>

        <p className="font-mono text-xs text-[#A5A7B0]">
          Copyright © 2026 {profile.fullName}
        </p>
      </div>
    </footer>
  );
}
