import { GraduationCap, User } from 'lucide-react';
import { ABOUT_DATA } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section
      className="py-16 md:py-24 border-t border-outline-variant/20"
      id="about"
      aria-labelledby="about-heading"
    >
      <div className="mb-10">
        <span className="font-mono text-[12px] leading-[16px] font-medium text-secondary uppercase tracking-wider">
          {ABOUT_DATA.kicker}
        </span>
        <h2
          id="about-heading"
          className="font-display text-[28px] leading-[36px] md:text-[32px] md:leading-[40px] tracking-[-0.02em] font-semibold text-on-surface mt-2"
        >
          {ABOUT_DATA.heading}
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <article className="lg:col-span-7 bg-surface-container rounded-xl p-5 sm:p-6 md:p-8 border border-outline-variant/20 hover:border-secondary/40 transition-all duration-200 min-w-0">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-secondary/10 text-secondary border border-secondary/20">
              <User className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="font-display text-[20px] leading-[28px] tracking-[-0.01em] font-semibold text-on-surface">
              About Me
            </h3>
          </div>
          <p className="font-body text-[16px] leading-relaxed text-on-surface-variant mb-4">
            {ABOUT_DATA.paragraphs[0]}
          </p>
          <p className="font-body text-[16px] leading-relaxed text-on-surface-variant">
            {ABOUT_DATA.paragraphs[1]}
          </p>
        </article>

        <article className="lg:col-span-5 bg-surface-container rounded-xl p-5 sm:p-6 md:p-8 border border-outline-variant/20 hover:border-secondary/40 transition-all duration-200 flex flex-col justify-between min-w-0">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2 rounded-lg bg-secondary/10 text-secondary border border-secondary/20">
                <GraduationCap className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-[20px] leading-[28px] tracking-[-0.01em] font-semibold text-on-surface">
                Education
              </h3>
            </div>
            <div className="space-y-3">
              <p className="font-body text-[18px] leading-[26px] font-medium text-on-surface">
                {ABOUT_DATA.education.degree}
              </p>
              <p className="font-body text-[16px] leading-[26px] text-primary">
                {ABOUT_DATA.education.institution}
              </p>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high border border-outline-variant/30 font-mono text-[12px] leading-[16px] tracking-[0.03em] font-medium text-on-surface-variant">
                <span>{ABOUT_DATA.education.status}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-outline-variant/20 flex items-center justify-between gap-4 font-mono text-[12px] leading-[16px] tracking-[0.03em] font-medium text-on-surface-variant">
            <span>Location</span>
            <span className="text-on-surface">{ABOUT_DATA.education.location}</span>
          </div>
        </article>
      </div>
    </section>
  );
}
