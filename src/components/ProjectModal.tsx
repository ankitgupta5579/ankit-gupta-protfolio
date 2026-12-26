import { CheckCircle2, ExternalLink, X } from 'lucide-react';
import type { ProjectItem } from '../data/resume';
import { GitHubIcon } from './BrandIcons';

interface ProjectModalProps {
  project: ProjectItem;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#160A2B] p-6 text-white shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-block rounded-full bg-[#9333EA]/25 px-3 py-0.5 text-xs font-semibold text-[#E9D5FF]">
              {project.num} · {project.tag}
            </span>
            <h3 id="project-modal-title" className="mt-2 font-display text-2xl font-bold text-white">
              {project.title}
            </h3>
            <p className="mt-1 text-xs font-medium text-[#38BDF8]">{project.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="cursor-pointer rounded-full p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#E2D9F3]">{project.summary}</p>

        <div className="mt-6">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#C084FC]">
            Key Highlights
          </h4>
          <ul className="mt-3 space-y-2.5">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-white/85">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C084FC]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#C084FC]">
            Tools &amp; Technologies
          </h4>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/8 px-3 py-1 text-xs font-medium text-white/90"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-7 flex flex-wrap gap-3 border-t border-white/10 pt-5">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#9333EA] to-[#6366F1] px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-95"
          >
            <GitHubIcon className="h-4 w-4" />
            View Repository
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-[#C084FC]"
            >
              <ExternalLink className="h-4 w-4" />
              Open Live App
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
