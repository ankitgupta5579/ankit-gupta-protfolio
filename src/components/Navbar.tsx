import { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { FileText, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenResume }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 26, restDelta: 0.001 });

  return (
    <header className="sticky top-0 z-40 border-b border-white/8 bg-[#07080F]/80 backdrop-blur-xl no-print">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3.5 md:px-10">
        <a href="#home" aria-label="Ankit Gupta Home" className="shrink-0">
          <BrandLogo />
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-4 py-1.5 text-xs font-semibold text-white transition hover:border-[#A78BFA] hover:bg-[#7C3AED]/30"
          >
            <FileText className="h-3.5 w-3.5 text-[#A78BFA]" />
            Resume
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="rounded-lg p-2 text-white/85 hover:bg-white/10 md:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <motion.div
        style={{ scaleX }}
        className="h-[2px] origin-left bg-gradient-to-r from-[#8B5CF6] via-[#6366F1] to-[#38BDF8]"
      />

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0B0D18] px-6 pb-5 pt-3 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1 text-sm font-medium text-slate-200 hover:text-[#A78BFA]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white"
            >
              <FileText className="h-3.5 w-3.5 text-[#A78BFA]" />
              View Resume
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
