import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, FileText, GraduationCap, Server } from 'lucide-react';
import { MARQUEE_SKILLS, PROFILE } from '../data/resume';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-180, 180], [6, -6]), {
    stiffness: 160,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-180, 180], [-6, 6]), {
    stiffness: 160,
    damping: 22,
  });

  const rowA = MARQUEE_SKILLS.slice(0, 7);
  const rowB = MARQUEE_SKILLS.slice(7);

  return (
    <section id="home" className="relative z-10 overflow-hidden pb-14 pt-10 md:pb-20 md:pt-16">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left editorial intro */}
          <div className="lg:col-span-6">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[52px]"
            >
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-[#C4B5FD] via-[#818CF8] to-[#38BDF8] bg-clip-text text-transparent">
                Ankit Gupta
              </span>
              <span className="mt-2.5 block text-2xl font-bold leading-snug text-slate-100 sm:text-3xl lg:text-[34px]">
                Building reliable backends &amp; modern web apps.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-slate-300"
            >
              {PROFILE.shortBio}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(99,102,241,0.4)] transition hover:scale-[1.03]"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/6 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:border-[#A78BFA] hover:bg-white/12"
              >
                <FileText className="h-4 w-4 text-[#A78BFA]" />
                View Resume
              </button>

              <div className="flex items-center gap-2 pl-1">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Ankit Gupta GitHub"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/6 text-white/85 transition hover:scale-105 hover:border-[#A78BFA] hover:text-white"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Ankit Gupta LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/6 text-white/85 transition hover:scale-105 hover:border-[#38BDF8] hover:text-white"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right column: Photorealistic Workspace Showcase with 3D mouse tilt & floating badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.14 }}
            style={{ perspective: 1100 }}
            onPointerMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              mouseX.set(e.clientX - (rect.left + rect.width / 2));
              mouseY.set(e.clientY - (rect.top + rect.height / 2));
            }}
            onPointerLeave={() => {
              mouseX.set(0);
              mouseY.set(0);
            }}
            className="lg:col-span-6"
          >
            <motion.div
              style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
              className="relative"
            >
              <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#0F111D] p-2 shadow-[0_30px_80px_rgba(0,0,0,0.65)]">
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src="/images/hero-workspace.jpg"
                    alt="Minimalist developer workspace with dark-mode laptop dashboard"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080F]/80 via-transparent to-transparent"
                  />
                </div>
              </div>

              {/* Floating Academic Badge */}
              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transform: 'translateZ(30px)' }}
                className="studio-card absolute -left-3 top-6 rounded-2xl border border-white/15 px-4 py-2.5 shadow-2xl sm:-left-5"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#8B5CF6]/20 text-[#C084FC]">
                    <GraduationCap className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      BCA (2027)
                    </p>
                    <p className="text-xs font-bold text-white">8.7 / 10 GPA</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Stack Badge */}
              <motion.div
                animate={{ y: [4, -4, 4] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transform: 'translateZ(36px)' }}
                className="studio-card absolute -bottom-4 right-4 rounded-2xl border border-white/15 px-4 py-3 shadow-2xl sm:right-6"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0EA5E9]/20 text-[#38BDF8]">
                    <Server className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
                      Primary Focus
                    </p>
                    <p className="text-xs font-bold text-white">
                      Node.js · Express · MongoDB · SQL
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Dual-direction animated marquee */}
        <div className="marquee-wrap mt-16 space-y-3 overflow-hidden">
          <div className="overflow-hidden rounded-full border border-white/8 bg-white/4 py-2.5">
            <div className="animate-marquee-left flex items-center gap-8">
              {[...rowA, ...rowA, ...rowA].map((skill, idx) => (
                <span
                  key={`a-${skill}-${idx}`}
                  className="inline-flex items-center gap-3 whitespace-nowrap text-xs font-semibold text-slate-200"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#A855F7]" />
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-full border border-white/8 bg-white/3 py-2.5">
            <div className="animate-marquee-right flex items-center gap-8">
              {[...rowB, ...rowB, ...rowB].map((skill, idx) => (
                <span
                  key={`b-${skill}-${idx}`}
                  className="inline-flex items-center gap-3 whitespace-nowrap text-xs font-semibold text-slate-300"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
