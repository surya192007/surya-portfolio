import { useRef } from 'react';
import { Download, X } from 'lucide-react';
import { ABOUT_DATA, HERO_DATA, PROJECTS, SKILL_CATEGORIES } from '../data/portfolioData';
import { useModalAccessibility } from '../hooks/useModalAccessibility';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  onDownloadResume: () => void;
}

export function ResumeModal({ open, onClose, onDownloadResume }: ResumeModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  useModalAccessibility(open, dialogRef, onClose);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-surface-container-lowest/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-surface-container rounded-xl border border-outline-variant/40 p-5 sm:p-6 md:p-8 space-y-6 focus:outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-outline-variant/20 pb-4">
          <div className="min-w-0">
            <h3 id="resume-modal-title" className="font-display text-[20px] sm:text-[22px] font-bold text-on-surface">
              Surya S — Curriculum Vitae
            </h3>
            <p className="font-mono text-[12px] text-primary mt-0.5">
              {ABOUT_DATA.education.degree} · {ABOUT_DATA.education.institution}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onDownloadResume}
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-primary-container text-on-primary-container font-mono text-[12px] font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="p-2 min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="space-y-6 text-on-surface">
          <div>
            <h4 className="font-mono text-[12px] text-secondary uppercase tracking-wider mb-2">Summary</h4>
            <p className="font-body text-[14px] leading-[22px] text-on-surface-variant">{HERO_DATA.bio}</p>
          </div>

          <div>
            <h4 className="font-mono text-[12px] text-secondary uppercase tracking-wider mb-2">Education</h4>
            <div className="p-4 rounded-lg bg-surface-container-low border border-outline-variant/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="font-display text-[16px] font-semibold text-on-surface">{ABOUT_DATA.education.degree}</p>
                <p className="font-body text-[14px] text-primary">{ABOUT_DATA.education.institution}</p>
              </div>
              <div className="font-mono text-[12px] text-on-surface-variant sm:text-right">
                <p>{ABOUT_DATA.education.status}</p>
                <p>{ABOUT_DATA.education.location}</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-[12px] text-secondary uppercase tracking-wider mb-2">Technical Skills</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat.id} className="p-3 rounded-lg bg-surface-container-low border border-outline-variant/20">
                  <p className="font-mono text-[12px] text-primary mb-1">{cat.title}</p>
                  <p className="font-body text-[14px] text-on-surface-variant">{cat.skills.join(', ')}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-mono text-[12px] text-secondary uppercase tracking-wider mb-2">Projects</h4>
            <div className="space-y-3">
              {PROJECTS.map((proj) => (
                <div key={proj.id} className="p-4 rounded-lg bg-surface-container-low border border-outline-variant/20">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <p className="font-display text-[15px] font-semibold text-on-surface">{proj.title}</p>
                    <p className="font-mono text-[11px] text-secondary">
                      {proj.tags.length > 0 ? proj.tags.join(' · ') : (proj.category ?? proj.status)}
                    </p>
                  </div>
                  <p className="font-body text-[13px] text-on-surface-variant">{proj.fullDescription}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
