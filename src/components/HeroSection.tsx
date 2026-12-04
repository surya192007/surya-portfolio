import { ArrowRight, Download } from 'lucide-react';
import { HERO_DATA } from '../data/portfolioData';

interface HeroSectionProps {
  onDownloadResume: () => void;
}

export function HeroSection({ onDownloadResume }: HeroSectionProps) {
  return (
    <section
      className="pt-14 pb-16 sm:pt-16 sm:pb-20 md:pt-24 md:pb-28"
      id="home"
      aria-labelledby="hero-heading"
    >
      <div className="grid grid-cols-1 gap-10 lg:gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-start sm:items-center gap-2 px-3 py-1.5 rounded-2xl sm:rounded-full bg-secondary/10 border border-secondary/20 text-secondary font-mono text-[12px] leading-[16px] tracking-[0.03em] font-medium max-w-full">
            <span className="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1 sm:mt-0" aria-hidden="true" />
            <span>{HERO_DATA.availability}</span>
          </div>

          <h1
            id="hero-heading"
            className="font-display text-[32px] leading-[40px] tracking-[-0.02em] md:text-[48px] md:leading-[56px] md:tracking-[-0.025em] font-bold text-on-surface"
          >
            {HERO_DATA.greeting}
          </h1>

          <p className="font-body text-[18px] leading-[26px] md:font-display md:text-[20px] md:leading-[28px] md:tracking-[-0.01em] font-medium md:font-semibold text-primary">
            {HERO_DATA.subtitle}
          </p>

          <p className="font-body text-[16px] leading-[26px] md:text-[18px] md:leading-[28px] text-on-surface-variant max-w-2xl">
            {HERO_DATA.bio}
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] w-full sm:w-auto rounded-lg bg-primary-container text-on-primary-container font-mono text-[14px] leading-[20px] tracking-[0.02em] font-medium hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-surface whitespace-nowrap shrink-0"
            >
              <span>View My Projects</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onDownloadResume}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] w-full sm:w-auto rounded-lg bg-transparent border border-outline-variant/40 text-on-surface font-mono text-[14px] leading-[20px] tracking-[0.02em] font-medium hover:bg-surface-container-high hover:border-secondary/40 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-surface whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download Resume</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
