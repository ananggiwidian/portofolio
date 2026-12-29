import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';
import { useDarkMode } from '../hooks/useDarkMode';

const navLinks = [
  { id: 'hero', label: 'Beranda' },
  { id: 'about', label: 'Tentang' },
  { id: 'skills', label: 'Keahlian' },
  { id: 'experience', label: 'Pengalaman' },
  { id: 'education', label: 'Pendidikan' },
  { id: 'portfolio', label: 'Portofolio' },
  { id: 'contact', label: 'Kontak' },
] as const;

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useDarkMode();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(link.id);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    const desktopQuery = window.matchMedia('(min-width: 768px)');
    const handleBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    desktopQuery.addEventListener('change', handleBreakpoint);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
      desktopQuery.removeEventListener('change', handleBreakpoint);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav
      ref={navRef}
      aria-label="Navigasi utama"
      className={`fixed top-0 w-full z-40 transition-all duration-300 ${
        menuOpen || scrolled
          ? `${menuOpen ? 'bg-offwhite dark:bg-charcoal shadow-sm' : 'bg-offwhite/80 dark:bg-charcoal/80 backdrop-blur-md'} py-4`
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center gap-4">
        <a
          href="#hero"
          onClick={closeMenu}
          aria-label="Azcurt — kembali ke beranda"
          className={`flex items-center gap-2 shrink-0 rounded-sm ${focusRing}`}
        >
          <img
            src="/images/azcurt-mark.png"
            alt=""
            className="h-8 lg:h-10 w-auto rounded-md"
          />
          <span className="font-display text-lg lg:text-2xl tracking-[0.15em] lg:tracking-[0.2em] text-gold whitespace-nowrap">
            AZCURT
          </span>
        </a>

        <div className="hidden md:flex md:space-x-4 lg:space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={activeSection === link.id ? 'page' : undefined}
              className={`text-xs lg:text-sm uppercase tracking-wide lg:tracking-wider whitespace-nowrap transition-colors hover:text-gold rounded-sm ${focusRing} ${
                activeSection === link.id ? 'text-gold' : ''
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label={darkMode ? 'Gunakan mode terang' : 'Gunakan mode gelap'}
            aria-pressed={darkMode}
            title={darkMode ? 'Gunakan mode terang' : 'Gunakan mode gelap'}
            className={`p-2 rounded-full border border-gold text-gold hover:bg-gold hover:text-charcoal transition ${focusRing}`}
          >
            {darkMode ? <FiSun aria-hidden="true" size={18} /> : <FiMoon aria-hidden="true" size={18} />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className={`md:hidden p-2 rounded-full border border-gold text-gold hover:bg-gold hover:text-charcoal transition ${focusRing}`}
          >
            {menuOpen ? <FiX aria-hidden="true" size={18} /> : <FiMenu aria-hidden="true" size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute left-0 right-0 top-full border-b border-gold/20 bg-offwhite dark:bg-charcoal shadow-lg"
          >
            <ul className="container mx-auto px-4 py-2">
              {navLinks.map((link) => (
                <li key={link.id} className="border-b border-gold/10 last:border-b-0">
                  <a
                    href={`#${link.id}`}
                    onClick={closeMenu}
                    aria-current={activeSection === link.id ? 'page' : undefined}
                    className={`block px-2 py-3 text-sm uppercase tracking-wider transition-colors hover:text-gold ${focusRing} ${
                      activeSection === link.id ? 'text-gold' : ''
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
