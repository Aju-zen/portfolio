import { useEffect } from 'react';
import { FileText, Mail, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface ResumeNoticeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeNoticeModal({ open, onClose }: ResumeNoticeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const mailSubject = encodeURIComponent('Resume Request — Ajay R');
  const mailBody = encodeURIComponent(
    'Hi Ajay,\n\nI visited your portfolio and would like to request a copy of your latest resume.\n\nBest regards,'
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md border border-white/15 bg-[#17191F] p-6 sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center border border-white/10 bg-[#1D2028] text-[#8C9CFF]">
              <FileText className="h-4 w-4" />
            </span>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8C9CFF]">
                RESUME ASSET
              </p>
              <h3 id="resume-modal-title" className="font-display text-lg font-semibold text-[#F4F3EF]">
                PDF Pending Upload
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume notice"
            className="flex h-8 w-8 items-center justify-center border border-white/10 text-[#A5A7B0] transition-colors hover:border-white/25 hover:text-[#F4F3EF]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mb-4 text-sm leading-relaxed text-[#A5A7B0]">
          The downloadable resume PDF has not been placed in this build yet. Once added to{' '}
          <code className="border border-white/10 bg-[#1D2028] px-1.5 py-0.5 font-mono text-xs text-[#F4F3EF]">
            /public/resume/Ajay_R_Resume.pdf
          </code>
          , the download button triggers automatically.
        </p>

        <p className="mb-6 text-sm leading-relaxed text-[#A5A7B0]">
          Need a copy right away? Request it directly via email.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${PORTFOLIO_DATA.profile.email}?subject=${mailSubject}&body=${mailBody}`}
            className="inline-flex items-center gap-2 bg-[#F4F3EF] px-4 py-2.5 font-display text-sm font-medium text-[#101114] transition-colors hover:bg-[#8C9CFF]"
          >
            <Mail className="h-4 w-4" />
            <span>Request Resume by Email</span>
          </a>

          <button
            type="button"
            onClick={onClose}
            className="border border-white/15 px-4 py-2.5 font-display text-sm text-[#F4F3EF] transition-colors hover:border-white/30"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
