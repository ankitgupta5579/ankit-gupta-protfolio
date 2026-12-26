import { useState, type FormEvent, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, FileText, Mail, MapPin, Phone, Send, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/resume';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { BrandLogo } from './BrandLogo';

interface ContactFooterProps {
  onOpenResume: () => void;
}

export function ContactFooter({ onOpenResume }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [spot, setSpot] = useState({ x: 0, y: 0, active: false });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !senderEmail.trim() || !message.trim()) return;
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`
    );
    setSubmitted(true);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleCardMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
  };

  return (
    <footer
      id="contact"
      className="relative z-10 scroll-mt-24 border-t border-white/10 bg-transparent pb-16 pt-16 md:pb-24 md:pt-24 no-print"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          onMouseMove={handleCardMove}
          onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
          className="studio-card relative grid grid-cols-1 gap-10 overflow-hidden rounded-3xl border border-white/15 p-7 shadow-2xl sm:p-10 lg:grid-cols-12"
        >
          {/* Animated top shimmer accent bar */}
          <motion.div
            aria-hidden="true"
            animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
            style={{ backgroundSize: '200% 100%' }}
            className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#8B5CF6] via-[#38BDF8] to-[#EC4899]"
          />

          {/* Interactive cursor spotlight sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: spot.active ? 1 : 0,
              background: `radial-gradient(420px circle at ${spot.x}px ${spot.y}px, rgba(139,92,246,0.16), transparent 70%)`,
            }}
          />

          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="relative z-10 flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Let&apos;s Connect · Open to 2027 Roles
              </div>

              <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">
                Ready to contribute &amp; learn on real teams.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                Looking for an entry-level Backend Developer or Software Engineer (BCA 2027)?
                Reach out anytime—I&apos;d love to talk about internships, fresher roles, or
                collaborating on web apps.
              </p>

              <div className="mt-7 space-y-3 text-sm text-white/90">
                <div className="flex flex-wrap items-center gap-2.5">
                  <motion.a
                    whileHover={{ x: 3 }}
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 font-semibold text-white transition hover:text-[#C4B5FD]"
                  >
                    <Mail className="h-4 w-4 text-[#A78BFA]" />
                    {PROFILE.email}
                  </motion.a>
                  <motion.button
                    whileTap={{ scale: 0.94 }}
                    whileHover={{ scale: 1.05 }}
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/15 bg-white/8 px-3 py-1 text-[11px] font-semibold text-white transition hover:border-[#A78BFA]"
                  >
                    <AnimatePresence mode="wait">
                      {copied ? (
                        <motion.span
                          key="copied"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          className="inline-flex items-center gap-1 text-emerald-400"
                        >
                          <Check className="h-3 w-3" />
                          Copied!
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="inline-flex items-center gap-1"
                        >
                          <Copy className="h-3 w-3 text-[#A78BFA]" />
                          Copy
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                </div>

                <motion.a
                  whileHover={{ x: 3 }}
                  href="tel:+918420487114"
                  className="flex w-fit items-center gap-2 text-xs font-medium text-slate-300 hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5 text-[#38BDF8]" />
                  {PROFILE.phone}
                </motion.a>

                <p className="flex items-center gap-2 text-xs font-medium text-slate-300">
                  <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" />
                  {PROFILE.location}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <motion.a
                whileHover={{ y: -3, scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/8 text-white transition hover:border-[#A78BFA]"
              >
                <GitHubIcon className="h-4 w-4" />
              </motion.a>
              <motion.a
                whileHover={{ y: -3, scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/8 text-white transition hover:border-[#38BDF8]"
              >
                <LinkedInIcon className="h-4 w-4" />
              </motion.a>
              <motion.button
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={onOpenResume}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-xs font-semibold text-white transition hover:border-[#A78BFA]"
              >
                <FileText className="h-3.5 w-3.5 text-[#A78BFA]" />
                View Resume
              </motion.button>
            </div>
          </motion.div>

          {/* Right column: Animated interactive form */}
          <motion.form
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.16 }}
            onSubmit={handleSubmit}
            className="relative z-10 space-y-4 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-slate-300">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Recruiter or Hiring Manager"
                  className="w-full rounded-xl border border-white/12 bg-[#060711]/75 px-4 py-3 text-sm text-white outline-none transition focus:border-[#A78BFA] focus:ring-2 focus:ring-[#8B5CF6]/25"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold text-slate-300">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-white/12 bg-[#060711]/75 px-4 py-3 text-sm text-white outline-none transition focus:border-[#A78BFA] focus:ring-2 focus:ring-[#8B5CF6]/25"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold text-slate-300">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share role details, interview availability, or project ideas..."
                className="w-full resize-none rounded-xl border border-white/12 bg-[#060711]/75 px-4 py-3 text-sm text-white outline-none transition focus:border-[#A78BFA] focus:ring-2 focus:ring-[#8B5CF6]/25"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                type="submit"
                className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(99,102,241,0.38)] transition hover:shadow-[0_14px_34px_rgba(139,92,246,0.55)]"
              >
                <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                Send Message
              </motion.button>

              <AnimatePresence>
                {submitted && (
                  <motion.span
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Opening your email client to send to {PROFILE.email}.
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </motion.form>
        </motion.div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-8 sm:flex-row">
          <BrandLogo />
          <p className="text-xs text-slate-400">
            © 2026 {PROFILE.name} · BCA 3rd-Year Student (2027)
          </p>
        </div>
      </div>
    </footer>
  );
}
