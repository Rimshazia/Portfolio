import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Button from './Button.jsx';
import { THEME_NAMES } from '../hooks/useTheme.js';
import { links } from '../data/links.js';

const NAV = ['About', 'Work', 'Experience', 'Stack', 'CV', 'Contact'];

export default function Header({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const navLinks = NAV.map((item) => (
    <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)}>
      {item}
    </a>
  ));

  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <span className="monogram">rz</span>
          <span className="brand-name">Rimsha Zia</span>
        </a>

        <nav className="nav-desktop" aria-label="Main">
          {navLinks}
        </nav>

        <div className="header-actions">
          <Button
            className="btn-small theme-toggle"
            onClick={onToggleTheme}
            aria-label={`Theme: ${THEME_NAMES[theme]}. Switch theme`}
          >
            <span className="theme-dot" aria-hidden="true" />
            <span className="theme-name">{THEME_NAMES[theme]}</span>
          </Button>
          <Button variant="accent" className="btn-small header-cv" href={links.cv} download>
            Download CV
          </Button>
          <button
            type="button"
            className="menu-button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            className="nav-mobile"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {navLinks}
            <a className="btn btn-accent" href={links.cv} download onClick={() => setOpen(false)}>
              Download CV
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
