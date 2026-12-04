import { NAV_ITEMS, SectionId } from '../data/portfolioData';

interface FooterProps {
  onNavigate?: (id: SectionId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-surface-container-lowest w-full border-t border-outline-variant/20">
      <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-8 gap-4">
        <p className="font-body text-[14px] leading-[22px] text-on-surface-variant text-center md:text-left">
          © {new Date().getFullYear()} Surya S. BTech CSE (AI &amp; ML) Portfolio. Built with precision.
        </p>

        <nav aria-label="Footer Navigation" className="flex flex-wrap justify-center gap-4 sm:gap-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => onNavigate?.(item.id)}
              className="text-on-surface-variant font-mono text-[12px] leading-[16px] tracking-[0.03em] font-medium hover:text-primary transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded px-1 py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
