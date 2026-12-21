import { useEffect, useState } from 'react';
import { Check, Copy, Minimize2, Palette, RotateCcw } from 'lucide-react';

const DEFAULT_ACCENT = '#8C9CFF';
const STORAGE_KEY = 'portfolio-temp-accent';

const PALETTE_SWATCHES = [
  // Purples, Indigos & Violets
  { name: 'Default Periwinkle', hex: '#8C9CFF' },
  { name: 'Soft Lavender', hex: '#A78BFA' },
  { name: 'Electric Violet', hex: '#9D4EDD' },
  { name: 'Orchid Purple', hex: '#C084FC' },
  { name: 'Deep Iris', hex: '#7C3AED' },
  { name: 'Royal Indigo', hex: '#6366F1' },
  // Blues & Cyans
  { name: 'Cobalt Sky', hex: '#60A5FA' },
  { name: 'Electric Blue', hex: '#3B82F6' },
  { name: 'Azure', hex: '#38BDF8' },
  { name: 'Cyan Neon', hex: '#22D3EE' },
  { name: 'Ice Blue', hex: '#7DD3FC' },
  { name: 'Steel Blue', hex: '#93C5FD' },
  // Teals & Greens
  { name: 'Bright Teal', hex: '#2DD4BF' },
  { name: 'Aqua Mint', hex: '#34D399' },
  { name: 'Emerald', hex: '#10B981' },
  { name: 'Neon Mint', hex: '#4ADE80' },
  { name: 'Acid Lime', hex: '#A3E635' },
  { name: 'Chartreuse', hex: '#BEF264' },
  // Golds, Ambers & Oranges
  { name: 'Champagne Gold', hex: '#FCD34D' },
  { name: 'Warm Gold', hex: '#FBBF24' },
  { name: 'Amber Glow', hex: '#F59E0B' },
  { name: 'Tangerine', hex: '#FB923C' },
  { name: 'Burnt Orange', hex: '#F97316' },
  { name: 'Terracotta', hex: '#EA580C' },
  // Corals, Reds & Pinks
  { name: 'Warm Coral', hex: '#FB7185' },
  { name: 'Salmon', hex: '#FDA4AF' },
  { name: 'Crimson Red', hex: '#F43F5E' },
  { name: 'Scarlet', hex: '#EF4444' },
  { name: 'Hot Rose', hex: '#EC4899' },
  { name: 'Fuchsia', hex: '#E879F9' },
  // Editorial Neutrals & Pastels
  { name: 'Warm Ivory', hex: '#E7E5E4' },
  { name: 'Silver Mist', hex: '#CBD5E1' },
  { name: 'Sandstone', hex: '#D6B88D' },
  { name: 'Champagne', hex: '#E8D5B7' },
  { name: 'Sage', hex: '#86EFAC' },
  { name: 'Copper', hex: '#D97757' },
] as const;

function isValidHex(value: string): boolean {
  return /^#[0-9A-Fa-f]{6}$/.test(value);
}

export function TempAccentPicker() {
  const [open, setOpen] = useState(true);
  const [accent, setAccent] = useState<string>(() => {
    if (typeof window === 'undefined') return DEFAULT_ACCENT;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved && isValidHex(saved) ? saved.toUpperCase() : DEFAULT_ACCENT;
  });
  const [hexInput, setHexInput] = useState(accent);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.documentElement.style.setProperty('--color-accent', accent);
    try {
      window.localStorage.setItem(STORAGE_KEY, accent);
    } catch {
      // ignore storage errors
    }
  }, [accent]);

  const applyColor = (nextHex: string) => {
    const normalized = nextHex.toUpperCase();
    setAccent(normalized);
    setHexInput(normalized);
  };

  const handleHexChange = (value: string) => {
    const prefixed = value.startsWith('#') ? value : `#${value}`;
    setHexInput(prefixed.toUpperCase());
    if (isValidHex(prefixed)) {
      setAccent(prefixed.toUpperCase());
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(accent);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // fallback noop
    }
  };

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open temporary color palette picker"
        className="fixed right-5 bottom-5 z-50 flex items-center gap-2.5 border border-white/20 bg-[#17191F]/95 px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-[#F4F3EF] shadow-[0_16px_40px_rgba(0,0,0,0.65)] backdrop-blur-md transition-colors hover:border-accent"
      >
        <span
          className="h-4 w-4 shrink-0 border border-white/30"
          style={{ backgroundColor: accent }}
        />
        <span>Palette · {accent}</span>
      </button>
    );
  }

  return (
    <aside
      aria-label="Temporary accent color picker"
      className="fixed right-4 bottom-4 z-50 w-[350px] max-w-[calc(100vw-2rem)] border border-white/20 bg-[#17191F]/95 p-4 text-[#F4F3EF] shadow-[0_24px_64px_rgba(0,0,0,0.8)] backdrop-blur-md sm:right-5 sm:bottom-5 sm:w-[410px] sm:p-5"
    >
      {/* Header */}
      <div className="mb-3.5 flex items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <Palette className="h-4 w-4 text-accent" aria-hidden="true" />
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
              TEMPORARY PREVIEW
            </p>
            <h2 className="font-display text-sm font-semibold text-[#F4F3EF]">
              Accent Color Palette
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => applyColor(DEFAULT_ACCENT)}
            title="Reset to original #8C9CFF"
            aria-label="Reset to original color"
            className="flex h-8 w-8 items-center justify-center border border-white/15 bg-[#101114] text-[#A5A7B0] transition-colors hover:border-accent hover:text-[#F4F3EF]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setOpen(false)}
            title="Minimize palette"
            aria-label="Minimize color palette"
            className="flex h-8 w-8 items-center justify-center border border-white/15 bg-[#101114] text-[#A5A7B0] transition-colors hover:border-accent hover:text-[#F4F3EF]"
          >
            <Minimize2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Large Swatch Grid */}
      <div className="grid grid-cols-6 gap-2 sm:gap-2.5">
        {PALETTE_SWATCHES.map((swatch) => {
          const isSelected = accent === swatch.hex.toUpperCase();
          return (
            <button
              key={swatch.hex}
              type="button"
              onClick={() => applyColor(swatch.hex)}
              title={`${swatch.name} (${swatch.hex})`}
              aria-label={`Select ${swatch.name} ${swatch.hex}`}
              aria-pressed={isSelected}
              className={`group relative h-9 w-full border transition-transform hover:scale-105 ${
                isSelected
                  ? 'scale-105 border-white ring-2 ring-white/80 ring-offset-2 ring-offset-[#17191F]'
                  : 'border-white/15 hover:border-white/60'
              }`}
              style={{ backgroundColor: swatch.hex }}
            />
          );
        })}
      </div>

      {/* Custom Spectrum + Hex Controls */}
      <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-3.5">
        <label className="flex cursor-pointer items-center gap-2 border border-white/15 bg-[#101114] px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#F4F3EF] transition-colors hover:border-accent">
          <input
            type="color"
            value={accent}
            onChange={(e) => applyColor(e.target.value)}
            aria-label="Custom color spectrum picker"
            className="h-6 w-7 cursor-pointer border-0 bg-transparent p-0"
          />
          <span>Custom</span>
        </label>

        <input
          type="text"
          value={hexInput}
          onChange={(e) => handleHexChange(e.target.value)}
          maxLength={7}
          aria-label="Hex color code"
          className="w-24 border border-white/15 bg-[#101114] px-2.5 py-2 font-mono text-xs uppercase tracking-wider text-[#F4F3EF] focus:border-accent focus:outline-none"
        />

        <button
          type="button"
          onClick={handleCopy}
          className="ml-auto inline-flex items-center gap-1.5 bg-[#F4F3EF] px-3 py-2 font-mono text-xs font-medium text-[#101114] transition-colors hover:bg-accent"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy Hex</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
