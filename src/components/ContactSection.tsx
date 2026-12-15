import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MessageCircle, Phone } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { RevealBlock } from './MotionPrimitives';

export function ContactSection() {
  const { profile, contactSection } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [projectType, setProjectType] = useState('Freelance Website / Web App');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleComposeEmail = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `[Portfolio Enquiry] ${projectType}${senderName ? ` — ${senderName}` : ''}`
    );
    const body = encodeURIComponent(
      `Hi Ajay,\n\nName: ${senderName || 'Not specified'}\nEnquiry Type: ${projectType}\n\nProject Details:\n${
        message || 'I would like to discuss a project or opportunity.'
      }\n`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-b border-white/10 bg-[#101114] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <RevealBlock>
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-[#8C9CFF]">
            {contactSection.indexLabel}
          </p>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left: Heading + Direct Working Links */}
            <div className="lg:col-span-7">
              <h2
                id="contact-heading"
                className="font-display text-4xl font-bold leading-[0.98] tracking-[-0.03em] text-[#F4F3EF] sm:text-5xl lg:text-6xl"
              >
                HAVE A{' '}
                <span className="font-editorial font-normal italic text-[#8C9CFF]">
                  Project
                </span>{' '}
                IN MIND?
              </h2>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A5A7B0] sm:text-lg">
                {contactSection.supportingText}
              </p>

              <p className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-[#F4F3EF]/80">
                {contactSection.freelanceNote}
              </p>

              {/* Direct Contact Channels */}
              <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
                <div className="flex flex-wrap items-center justify-between gap-4 py-4">
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-[#8C9CFF]" aria-hidden="true" />
                    <span className="font-mono text-xs uppercase tracking-wider text-[#A5A7B0]">
                      EMAIL
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <a
                      href={`mailto:${profile.email}`}
                      className="editorial-link font-display text-base font-medium text-[#F4F3EF] hover:text-[#8C9CFF]"
                    >
                      {profile.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex h-8 items-center gap-1.5 border border-white/10 bg-[#17191F] px-2.5 font-mono text-[11px] text-[#A5A7B0] transition-colors hover:border-[#8C9CFF]/50 hover:text-[#F4F3EF]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-[#8C9CFF]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 py-4">
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-[#8C9CFF]" aria-hidden="true" />
                    <span className="font-mono text-xs uppercase tracking-wider text-[#A5A7B0]">
                      PHONE
                    </span>
                  </div>
                  <a
                    href={profile.phoneHref}
                    className="editorial-link font-mono text-base text-[#F4F3EF] hover:text-[#8C9CFF]"
                  >
                    {profile.phoneDisplay}
                  </a>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 py-4">
                  <div className="flex items-center gap-3">
                    <MessageCircle className="h-4 w-4 text-[#8C9CFF]" aria-hidden="true" />
                    <span className="font-mono text-xs uppercase tracking-wider text-[#A5A7B0]">
                      WHATSAPP
                    </span>
                  </div>
                  <a
                    href={profile.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link inline-flex items-center gap-1 font-display text-base font-medium text-[#F4F3EF] hover:text-[#8C9CFF]"
                  >
                    <span>Chat on WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4 text-[#8C9CFF]" aria-hidden="true" />
                  </a>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 py-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#A5A7B0]">
                    PROFILES
                  </span>
                  <div className="flex items-center gap-6">
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link inline-flex items-center gap-1 font-display text-base font-medium text-[#F4F3EF] hover:text-[#8C9CFF]"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight className="h-4 w-4 text-[#8C9CFF]" aria-hidden="true" />
                    </a>
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link inline-flex items-center gap-1 font-display text-base font-medium text-[#F4F3EF] hover:text-[#8C9CFF]"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-4 w-4 text-[#8C9CFF]" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Functional Mailto Enquiry Brief */}
            <div className="lg:col-span-5">
              <form
                onSubmit={handleComposeEmail}
                className="border border-white/10 bg-[#17191F] p-6 sm:p-8"
              >
                <div className="mb-6 border-b border-white/10 pb-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8C9CFF]">
                    FREELANCE &amp; PROJECT ENQUIRY
                  </p>
                  <p className="mt-1 font-display text-sm text-[#A5A7B0]">
                    Drafts an email directly in your default mail client.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#A5A7B0]"
                    >
                      Your Name
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Your name or organization"
                      className="w-full border border-white/10 bg-[#101114] px-3.5 py-2.5 text-sm text-[#F4F3EF] placeholder:text-[#A5A7B0]/50 focus:border-[#8C9CFF] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-type"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#A5A7B0]"
                    >
                      Enquiry Type
                    </label>
                    <select
                      id="enquiry-type"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full border border-white/10 bg-[#101114] px-3.5 py-2.5 text-sm text-[#F4F3EF] focus:border-[#8C9CFF] focus:outline-none"
                    >
                      <option value="Freelance Website / Web App">
                        Freelance Website / Web App
                      </option>
                      <option value="Full-Stack / AI Integration">
                        Full-Stack / AI Integration
                      </option>
                      <option value="Internship / Full-Time Role">
                        Internship / Full-Time Role
                      </option>
                      <option value="Creative Editing / Digital Media">
                        Creative Editing / Digital Media
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#A5A7B0]"
                    >
                      Project Brief
                    </label>
                    <textarea
                      id="enquiry-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your goals, timeline, or role details..."
                      className="w-full resize-y border border-white/10 bg-[#101114] px-3.5 py-2.5 text-sm text-[#F4F3EF] placeholder:text-[#A5A7B0]/50 focus:border-[#8C9CFF] focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 bg-[#F4F3EF] px-5 py-3 font-display text-sm font-semibold text-[#101114] transition-colors hover:bg-[#8C9CFF]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Start a Freelance Enquiry</span>
                </button>
              </form>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
