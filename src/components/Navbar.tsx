import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, SectionId } from '../data/portfolioData';

interface NavbarProps {
  activeSection: SectionId;
  onNavigate?: (id: SectionId) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (
        mobileOpen &&
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setMobileOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileOpen]);

  const handleLinkClick = (id: SectionId) => {
    setMobileOpen(false);
    onNavigate?.(id);
  };

  return (
    <header
      ref={headerRef}
      className="bg-surface/80 backdrop-blur-md w-full top-0 sticky z-50 border-b border-outline-variant/20 transition-all duration-200"
    >
      <div className="flex justify-between items-center w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 h-16 gap-6">
        <a
          href="#home"
          onClick={() => handleLinkClick('home')}
          className="font-display text-[20px] leading-[28px] tracking-[-0.01em] text-on-surface font-bold hover:text-primary transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-md px-1"
        >
          Surya.dev
        </a>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleLinkClick(item.id)}
                className={`font-mono text-[14px] leading-[20px] tracking-[0.02em] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-sm px-1 py-0.5 ${
                  isActive
                    ? 'text-primary'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
                aria-current={isActive ? 'location' : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <button
          id="mobile-menu-btn"
          type="button"
          aria-controls="mobile-menu"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center p-2.5 min-w-[44px] min-h-[44px] rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container-high transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary cursor-pointer"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="md:hidden bg-surface-container-low border-t border-outline-variant/20 px-4 sm:px-6 py-4"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleLinkClick(item.id)}
                  className={`min-h-[44px] flex items-center px-3 py-2.5 rounded-lg font-mono text-[14px] leading-[20px] tracking-[0.02em] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                    isActive
                      ? 'text-primary bg-surface-container'
                      : 'text-on-surface-variant hover:text-primary hover:bg-surface-container/60'
                  }`}
                  aria-current={isActive ? 'location' : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
