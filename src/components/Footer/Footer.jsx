import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUp, FiMail, FiGithub, FiLinkedin, FiMapPin } from 'react-icons/fi';
import { SiCoursera } from 'react-icons/si';
import { personal } from '../../data/resume';
import styles from './Footer.module.css';

const footerLinks = [
  { label: 'Origin', id: 'about' },
  { label: 'Journey', id: 'experience' },
  { label: 'Powers', id: 'skills' },
  { label: 'Missions', id: 'projects' },
  { label: 'Training', id: 'education' },
  { label: 'Signal', id: 'contact' },
];

export default function Footer() {
  const [show, setShow] = useState(false);
  const year = new Date().getFullYear();

  useEffect(() => {
    const cb = () => setShow(window.scrollY > 500);
    window.addEventListener('scroll', cb, { passive: true });
    return () => window.removeEventListener('scroll', cb);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      {/* Top accent line */}
      <div className={styles.accentLine} />

      <div className={styles.inner}>
        {/* ---- Main footer grid ---- */}
        <div className={styles.grid}>
          {/* Brand column */}
          <div className={styles.brand}>
            <div className={styles.logo}>
              <span className={styles.logoEmoji}>🕷️</span>
              <span className={styles.logoName}>DM</span>
            </div>
            <p className={styles.tagline}>
              Your friendly neighborhood <span>developer</span> — turning data into decisions, one dashboard at a time.
            </p>
            <div className={styles.location}>
              <FiMapPin size={13} /> {personal.location}
            </div>
          </div>

          {/* Quick links */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Navigate</h4>
            <div className={styles.colLinks}>
              {footerLinks.map((l) => (
                <button key={l.id} onClick={() => scrollTo(l.id)}>{l.label}</button>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Connect</h4>
            <div className={styles.socialList}>
              <a href="https://github.com/DebasishMohanta10" target="_blank" rel="noopener noreferrer">
                <FiGithub size={16} /> GitHub
              </a>
              <a href="https://linkedin.com/in/debasishmohanta" target="_blank" rel="noopener noreferrer">
                <FiLinkedin size={16} /> LinkedIn
              </a>
              <a href="https://www.coursera.org/user/ff1bf6ce87edaa67538bedb7d926cc10" target="_blank" rel="noopener noreferrer">
                <SiCoursera size={16} /> Coursera
              </a>
              <a href={`mailto:${personal.email}`}>
                <FiMail size={16} /> {personal.email}
              </a>
            </div>
          </div>
        </div>

        {/* ---- Bottom bar ---- */}
        <div className={styles.bottomBar}>
          <p>&copy; {year} {personal.name}. All rights reserved.</p>
          <p className={styles.motto}>With great data comes great responsibility.</p>
        </div>
      </div>

      {/* Back to top */}
      <AnimatePresence>
        {show && (
          <motion.button
            className={styles.backToTop}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.85 }}
            aria-label="Back to top"
          >
            <FiArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Web corner SVG */}
      <svg className={styles.webCorner} viewBox="0 0 120 120">
        <line x1="120" y1="0" x2="30" y2="90" stroke="var(--accent)" strokeWidth="1" opacity="0.12" />
        <line x1="90" y1="0" x2="50" y2="70" stroke="var(--accent)" strokeWidth="0.6" opacity="0.08" />
        <line x1="120" y1="30" x2="60" y2="90" stroke="var(--accent)" strokeWidth="0.6" opacity="0.08" />
        <circle cx="115" cy="5" r="2" fill="var(--accent)" opacity="0.2" />
        <circle cx="40" cy="80" r="1.5" fill="var(--accent)" opacity="0.15" />
      </svg>
    </footer>
  );
}
