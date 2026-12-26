import { Printer, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  TRAINING,
} from '../data/resume';

interface ResumeModalProps {
  onClose: () => void;
}

export function ResumeModal({ onClose }: ResumeModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-center justify-between border-b border-[#1F1F1F]/10 pb-4 no-print">
          <span className="text-xs font-bold uppercase tracking-wider text-[#7127BA]">
            Resume Preview
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#1A0B2E] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#7127BA]"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="cursor-pointer rounded-full p-2 text-[#555555] hover:bg-black/5 hover:text-[#1F1F1F]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Resume content */}
        <div className="space-y-6 text-[#1F1F1F]">
          <div className="border-b border-[#1F1F1F]/15 pb-4 text-center">
            <h2 id="resume-modal-title" className="text-2xl font-extrabold tracking-tight">
              ANKIT GUPTA
            </h2>
            <p className="mt-0.5 text-sm font-bold text-[#7127BA]">Backend Developer (Fresher)</p>
            <p className="mt-1.5 text-xs text-[#444444]">
              {PROFILE.location} | {PROFILE.phone} | {PROFILE.email}
            </p>
            <p className="mt-1 text-xs text-[#444444]">
              LinkedIn: linkedin.com/in/ankit-gupta-b63b9432b | GitHub: github.com/ankitgupta5579
            </p>
          </div>

          <div>
            <h3 className="border-b border-[#1F1F1F]/15 pb-1 text-xs font-extrabold uppercase tracking-wider text-[#7127BA]">
              Career Objective
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#333333]">
              Motivated BCA (2027) fresher seeking an entry-level Backend Developer or Software
              Engineer role to apply my skills in Node.js, Express.js, MongoDB and SQL, and to
              keep learning on real projects. Built the backend of an e-commerce application as a
              training project, with JWT authentication, role-based access control (RBAC) and
              Razorpay payment integration. Working knowledge of Java, Python and React.js.
            </p>
          </div>

          <div>
            <h3 className="border-b border-[#1F1F1F]/15 pb-1 text-xs font-extrabold uppercase tracking-wider text-[#7127BA]">
              Education
            </h3>
            <div className="mt-2 space-y-1.5 text-xs">
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="flex flex-wrap justify-between gap-2">
                  <span>
                    <strong className="font-bold">{edu.degree}</strong> | {edu.institution} |{' '}
                    {edu.period}
                  </span>
                  <span className="font-bold">{edu.score}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="border-b border-[#1F1F1F]/15 pb-1 text-xs font-extrabold uppercase tracking-wider text-[#7127BA]">
              Technical Skills
            </h3>
            <div className="mt-2 space-y-1 text-xs text-[#333333]">
              {SKILL_GROUPS.map((group) => (
                <p key={group.category}>
                  <strong className="font-bold text-[#1F1F1F]">{group.category}:</strong>{' '}
                  {group.items.join(', ')}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h3 className="border-b border-[#1F1F1F]/15 pb-1 text-xs font-extrabold uppercase tracking-wider text-[#7127BA]">
              Projects
            </h3>
            <div className="mt-2 space-y-3">
              {PROJECTS.map((project) => (
                <div key={project.id} className="text-xs">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-bold text-[#1F1F1F]">
                      {project.title}{' '}
                      <span className="font-normal text-[#555555]">
                        | {project.stack.join(', ')}
                      </span>
                    </p>
                  </div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[#333333]">
                    {project.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="border-b border-[#1F1F1F]/15 pb-1 text-xs font-extrabold uppercase tracking-wider text-[#7127BA]">
              Training
            </h3>
            <p className="mt-2 text-xs text-[#333333]">
              <strong className="font-bold text-[#1F1F1F]">
                {TRAINING.title} ({TRAINING.stack})
              </strong>{' '}
              | {TRAINING.provider} | {TRAINING.period}
            </p>
          </div>

          <div>
            <h3 className="border-b border-[#1F1F1F]/15 pb-1 text-xs font-extrabold uppercase tracking-wider text-[#7127BA]">
              Certifications &amp; Activities
            </h3>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-[#333333]">
              {CERTIFICATIONS.map((c) => (
                <li key={c.title}>
                  <strong className="font-bold text-[#1F1F1F]">{c.title}</strong> ({c.date}) —{' '}
                  {c.issuer}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
