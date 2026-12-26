import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { TIMELINE_ITEMS, type TimelineItem } from '../data/resume';

export function ExperienceSection() {
  const [activeItem, setActiveItem] = useState<TimelineItem | null>(null);
  const timelineRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 85%', 'end 60%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="relative z-10 scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-[#A78BFA]">
            Journey &amp; Credentials
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            Training, Internships &amp; Education
          </h2>
        </motion.div>

        <div ref={timelineRef} className="relative mt-12 pl-8 md:pl-12">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-[2px] bg-white/10 md:left-4"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY }}
            className="absolute bottom-2 left-3 top-2 w-[2px] origin-top bg-gradient-to-b from-[#A855F7] via-[#6366F1] to-[#38BDF8] md:left-4"
          />

          <div className="space-y-6">
            {TIMELINE_ITEMS.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="studio-card relative rounded-2xl border border-white/12 p-6 transition hover:border-[#A78BFA]/60"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-7 flex h-4 w-4 items-center justify-center rounded-full bg-[#07080F] ring-2 ring-[#A78BFA] md:-left-[41px]"
                >
                  <span className="h-2 w-2 rounded-full bg-[#A78BFA]" />
                </span>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full bg-[#8B5CF6]/20 px-3 py-0.5 text-[11px] font-semibold text-[#C4B5FD]">
                      {item.badge}
                    </span>
                    <span className="text-xs font-medium text-slate-400">{item.year}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveItem(item)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200 transition hover:border-[#A78BFA] hover:text-white"
                  >
                    Learn More
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-[#38BDF8]">{item.place}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {item.summary}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="timeline-modal-title"
            onClick={() => setActiveItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-lg rounded-3xl border border-white/15 bg-[#0F111D] p-6 text-white shadow-2xl sm:p-7"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="rounded-full bg-[#8B5CF6]/25 px-3 py-0.5 text-[11px] font-semibold text-[#C4B5FD]">
                    {activeItem.badge} · {activeItem.year}
                  </span>
                  <h3 id="timeline-modal-title" className="mt-2.5 font-display text-xl font-bold">
                    {activeItem.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold text-[#38BDF8]">{activeItem.place}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  aria-label="Close details"
                  className="cursor-pointer rounded-full p-1.5 text-white/70 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <ul className="mt-5 space-y-2.5">
                {activeItem.details.map((line) => (
                  <li key={line} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A78BFA]" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
