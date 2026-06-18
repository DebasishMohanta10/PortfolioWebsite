import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';
import { useTheme } from '../../hooks/useTheme';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import styles from './Navbar.module.css';

const LINKS = [
  { id: 'about', label: 'Origin' },
  { id: 'experience', label: 'Journey' },
  { id: 'skills', label: 'Powers' },
  { id: 'projects', label: 'Missions' },
  { id: 'education', label: 'Training' },
  { id: 'contact', label: 'Signal' },
];

const SECTION_IDS = LINKS.map((l) => l.id);

function Logo() {
  return (
    <svg viewBox="0 0 60 60" className={styles.logoSvg} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Web lines */}
      <line x1="30" y1="4" x2="4" y2="20" stroke="currentColor" strokeWidth="1.2" opacity="0.25" />
      <line x1="30" y1="4" x2="56" y2="20" stroke="currentColor" strokeWidth="1.2" opacity="0.25" />
      <line x1="30" y1="4" x2="10" y2="42" stroke="currentColor" strokeWidth="1" opacity="0.18" />
      <line x1="30" y1="4" x2="50" y2="42" stroke="currentColor" strokeWidth="1" opacity="0.18" />
      <line x1="30" y1="4" x2="30" y2="54" stroke="currentColor" strokeWidth="1.2" opacity="0.3" />
      {/* Cross arcs */}
      <path d="M4 20 Q30 10 56 20" stroke="currentColor" strokeWidth="1" opacity="0.2" fill="none" />
      <path d="M10 42 Q30 28 50 42" stroke="currentColor" strokeWidth="0.8" opacity="0.15" fill="none" />
      {/* Spider body */}
      <circle cx="30" cy="26" r="6" fill="currentColor" />
      {/* Head */}
      <circle cx="30" cy="18" r="4.5" fill="currentColor" />
      {/* Legs */}
      <path d="M24 24 L14 16 L10 20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      <path d="M25 26 L14 26 L10 30" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      <path d="M24 28 L14 36 L12 38" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      <path d="M36 24 L46 16 L50 20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      <path d="M35 26 L46 26 L50 30" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      <path d="M36 28 L46 36 L48 38" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      {/* Eyes */}
      <circle cx="26" cy="17" r="1.5" fill="white" />
      <circle cx="34" cy="17" r="1.5" fill="white" />
    </svg>
  );
}

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const active = useScrollSpy(SECTION_IDS, 80);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const cb = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', cb, { passive: true });
    return () => window.removeEventListener('scroll', cb);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setOpen(false);
  };

  return (
    <>
      <motion.header
        className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: [0.33, 1, 0.68, 1] }}
      >
        <div className={styles.inner}>
          <button className={styles.logoBtn} onClick={() => scrollTo('hero')} aria-label="Go to top">
            <div className={styles.logoWrap}>
              <Logo />
            </div>
            <span className={styles.logoText}>DM</span>
          </button>

          <nav className={styles.links}>
            {LINKS.map((l) => (
              <button
                key={l.id}
                className={`${styles.link} ${active === l.id ? styles.active : ''}`}
                onClick={() => scrollTo(l.id)}
              >
                {l.label}
              </button>
            ))}
          </nav>

          <div className={styles.actions}>
            <button className={styles.themeBtn} onClick={toggleTheme} aria-label="Toggle theme">
              <motion.div
                key={theme}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.25 }}
              >
                {theme === 'light' ? <FiMoon /> : <FiSun />}
              </motion.div>
            </button>
            <button className={styles.menuBtn} onClick={() => setOpen(!open)} aria-label="Menu">
              {open ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className={styles.overlay}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className={styles.mobile}
              initial={{ y: '-100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '-100%', opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.33, 1, 0.68, 1] }}
            >
              {LINKS.map((l, i) => (
                <motion.button
                  key={l.id}
                  className={`${styles.mobileLink} ${active === l.id ? styles.active : ''}`}
                  onClick={() => scrollTo(l.id)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.25 }}
                >
                  {l.label}
                  {active === l.id && <span className={styles.activeIndicator}>🕷️</span>}
                </motion.button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
