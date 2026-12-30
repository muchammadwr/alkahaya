import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/studioData';
import type { Theme } from '../hooks/useTheme';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-canvas/90 backdrop-blur-md border-b border-hairline'
          : 'bg-canvas border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[88px] w-full max-w-[1180px] items-center justify-between px-6 sm:px-8">
        <a
          href="#"
          className="group flex items-baseline gap-1.5 text-[1.05rem] font-medium tracking-[-0.02em] text-ink transition-opacity hover:opacity-80"
        >
          <span>AlkaHaya</span>
          <span className="font-serif text-[1.2rem] font-normal italic text-muted transition-colors group-hover:text-ink">
            Studio
          </span>
        </a>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[0.83rem] font-normal tracking-[0.01em] text-muted transition-colors duration-200 hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle Dark/Light Theme"
            className="cursor-pointer rounded-full border border-hairline px-4 py-2 text-[0.7rem] font-medium tracking-[0.12em] text-muted uppercase transition-all duration-200 hover:border-ink hover:text-ink"
          >
            {theme === 'light' ? 'Dark' : 'Light'}
          </button>

          <a
            href="#contact"
            className="hidden rounded-full border border-ink px-5 py-2 text-[0.7rem] font-medium tracking-[0.1em] text-ink uppercase transition-all duration-300 hover:bg-ink hover:text-canvas sm:inline-flex"
          >
            Start a Project
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-hairline text-ink transition-colors hover:border-ink md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" strokeWidth={1.5} /> : <Menu className="h-4 w-4" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`grid overflow-hidden transition-all duration-300 md:hidden ${
          menuOpen ? 'grid-rows-[1fr] border-b border-hairline' : 'grid-rows-[0fr]'
        }`}
      >
        <nav className="min-h-0 bg-canvas px-6" aria-label="Mobile Navigation">
          <div className="flex flex-col gap-4 py-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-[0.95rem] font-normal text-muted transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex w-fit rounded-full border border-ink px-5 py-2.5 text-[0.72rem] font-medium tracking-[0.1em] text-ink uppercase transition-colors hover:bg-ink hover:text-canvas"
            >
              Start a Project
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
