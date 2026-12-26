import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  ShoppingBag,
  Sparkles,
  Wind,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/resume';
import { GitHubIcon } from './BrandIcons';
import { ProjectModal } from './ProjectModal';

const PROJECT_IMAGES = [
  '/images/project-ecommerce.jpg',
  '/images/project-planora.jpg',
  '/images/project-breathewell.jpg',
];

function InteractiveOverlayBar({ index }: { index: number }) {
  const [qty, setQty] = useState(1);
  const [paid, setPaid] = useState(false);
  const [eventMode, setEventMode] = useState<'Wedding' | 'Birthday' | 'Corporate'>('Wedding');
  const [audience, setAudience] = useState<'Families' | 'Children' | 'Seniors'>('Families');

  if (index === 0) {
    const total = qty * 12490;
    return (
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#07080F]/85 p-3.5 backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#8B5CF6]/20 text-[#C084FC]">
            <ShoppingBag className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-bold text-white">Cart Total: ₹{total.toLocaleString('en-IN')}</p>
            <p className="text-[10.5px] text-slate-400">Server-calculated price</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setPaid(false);
              setQty((q) => Math.max(1, q - 1));
            }}
            className="h-7 w-7 cursor-pointer rounded-lg border border-white/15 bg-white/5 text-xs font-bold text-white hover:bg-white/15"
            aria-label="Decrease quantity"
          >
            -
          </button>
          <span className="w-4 text-center text-xs font-bold text-white">{qty}</span>
          <button
            type="button"
            onClick={() => {
              setPaid(false);
              setQty((q) => Math.min(5, q + 1));
            }}
            className="h-7 w-7 cursor-pointer rounded-lg border border-white/15 bg-white/5 text-xs font-bold text-white hover:bg-white/15"
            aria-label="Increase quantity"
          >
            +
          </button>

          <button
            type="button"
            onClick={() => setPaid(true)}
            className={`ml-1 inline-flex cursor-pointer items-center gap-1 rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition ${
              paid
                ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/40'
                : 'bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white hover:opacity-95'
            }`}
          >
            {paid ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" />
                Verified ✓
              </>
            ) : (
              'Test Checkout'
            )}
          </button>
        </div>
      </div>
    );
  }

  if (index === 1) {
    const summaryMap = {
      Wedding: '45% Venue · 35% Catering · 20% Photos',
      Birthday: '45% Food · 35% Theme Decor · 20% Music',
      Corporate: '40% Stage & AV · 40% Hospitality · 20% Brand',
    };
    return (
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#07080F]/85 p-3.5 backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-pink-500/20 text-pink-300">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-bold text-white">{eventMode} Budget Split</p>
            <p className="text-[10.5px] text-slate-300">{summaryMap[eventMode]}</p>
          </div>
        </div>
        <div className="flex gap-1">
          {(['Wedding', 'Birthday', 'Corporate'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setEventMode(m)}
              className={`cursor-pointer rounded-full px-2.5 py-1 text-[10.5px] font-semibold transition ${
                eventMode === m
                  ? 'bg-pink-500 text-white'
                  : 'bg-white/8 text-slate-300 hover:text-white'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>
    );
  }

  const tipMap = {
    Families: 'Seal windows during rush hour & track morning air quality.',
    Children: 'Keep playtime indoors when haze rises & carry fitted masks.',
    Seniors: 'Ventilate briefly at noon & keep inhalers accessible.',
  };

  return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#07080F]/85 p-3.5 backdrop-blur-md">
      <div className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-500/20 text-sky-300">
          <Wind className="h-4 w-4" />
        </span>
        <div>
          <p className="text-xs font-bold text-white">{audience} Tip</p>
          <p className="text-[10.5px] text-slate-300">{tipMap[audience]}</p>
        </div>
      </div>
      <div className="flex gap-1">
        {(['Families', 'Children', 'Seniors'] as const).map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => setAudience(g)}
            className={`cursor-pointer rounded-full px-2.5 py-1 text-[10.5px] font-semibold transition ${
              audience === g
                ? 'bg-sky-500 text-white'
                : 'bg-white/8 text-slate-300 hover:text-white'
            }`}
          >
            {g}
          </button>
        ))}
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="relative z-10 scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#A78BFA]">
              Featured Projects
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Real products, built end-to-end.
            </h2>
          </div>
          <span className="text-xs font-medium text-slate-400">
            Click controls inside each showcase to test flows
          </span>
        </motion.div>

        <div className="mt-12 space-y-14">
          {PROJECTS.map((project, index) => {
            const isMirrored = index % 2 === 1;
            const imgSrc = PROJECT_IMAGES[index];

            const imageCol = (
              <div className="group relative">
                <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0B0D18] shadow-2xl">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img
                      src={imgSrc}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080F]/75 via-transparent to-transparent"
                    />
                    <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-[#07080F]/75 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                      {project.num} · {project.tag}
                    </span>
                  </div>
                </div>

                {/* Compact interactive mini-bar right below the visual */}
                <InteractiveOverlayBar index={index} />
              </div>
            );

            const infoCol = (
              <div className="flex flex-col justify-center">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
                  {project.tag}
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-400">{project.subtitle}</p>
                <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
                  {project.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs font-medium text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4 text-xs font-semibold">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-white transition hover:text-[#C084FC]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    GitHub Repo
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#38BDF8] transition hover:text-white"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Open Live App
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-xs font-semibold text-white transition hover:border-[#A78BFA] hover:bg-[#7C3AED]/40"
                  >
                    Inspect Details
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="studio-card grid grid-cols-1 items-center gap-8 rounded-3xl border border-white/12 p-6 shadow-2xl sm:p-8 lg:grid-cols-12"
              >
                {isMirrored ? (
                  <>
                    <div className="lg:col-span-7">{imageCol}</div>
                    <div className="lg:col-span-5">{infoCol}</div>
                  </>
                ) : (
                  <>
                    <div className="order-2 lg:order-1 lg:col-span-5">{infoCol}</div>
                    <div className="order-1 lg:order-2 lg:col-span-7">{imageCol}</div>
                  </>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
}
