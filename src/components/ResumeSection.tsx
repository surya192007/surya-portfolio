import { Download, Eye } from 'lucide-react';

interface ResumeSectionProps {
  onDownloadResume: () => void;
  onPreviewResume: () => void;
}

export function ResumeSection({ onDownloadResume, onPreviewResume }: ResumeSectionProps) {
  return (
    <section
      className="py-16 md:py-24 border-t border-outline-variant/20"
      id="resume"
      aria-labelledby="resume-heading"
    >
      <div className="bg-surface-container rounded-xl p-6 sm:p-8 md:p-10 border border-outline-variant/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <span className="font-mono text-[12px] leading-[16px] font-medium text-secondary uppercase tracking-wider">
            04 / Curriculum Vitae
          </span>
          <h2
            id="resume-heading"
            className="font-display text-[24px] leading-[32px] md:text-[32px] md:leading-[40px] tracking-[-0.02em] font-semibold text-on-surface"
          >
            Resume
          </h2>
          <p className="font-body text-[16px] leading-[26px] text-on-surface-variant">
            Download a copy of my resume for an overview of my academic background, technical skills, and project work.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 w-full md:w-auto shrink-0">
          <button
            type="button"
            onClick={onPreviewResume}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] w-full sm:w-auto rounded-lg bg-transparent border border-outline-variant/40 text-on-surface font-mono text-[14px] leading-[20px] tracking-[0.02em] font-medium hover:bg-surface-container-high hover:border-secondary/40 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-surface whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Eye className="w-4 h-4" aria-hidden="true" />
            <span>Preview</span>
          </button>

          <button
            type="button"
            onClick={onDownloadResume}
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3 min-h-[44px] w-full sm:w-auto rounded-lg bg-primary-container text-on-primary-container font-mono text-[14px] leading-[20px] tracking-[0.02em] font-medium hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-surface whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-5 h-5" aria-hidden="true" />
            <span>Download Resume (PDF)</span>
          </button>
        </div>
      </div>
    </section>
  );
}
