import { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { FiDownload, FiMail, FiArrowDown } from 'react-icons/fi';
import { personal } from '../../data/resume';
import styles from './Hero.module.css';

const TAGLINES = [
  'With great data comes great responsibility.',
  'Swinging through complex problems.',
  'Your friendly neighborhood developer.',
  'Web-slinging code since 2023.',
];

export default function Hero() {
  const [idx, setIdx] = useState(0);
  const heroRef = useRef(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 30 });

  useEffect(() => {
    const i = setInterval(() => setIdx((p) => (p + 1) % TAGLINES.length), 3200);
    return () => clearInterval(i);
  }, []);

  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  return (
    <section ref={heroRef} id="hero" className={styles.hero} onMouseMove={handleMouseMove}>
      {/* Dynamic spotlight that follows mouse */}
      <motion.div
        className={styles.spotlight}
        style={{
          '--x': springX,
          '--y': springY,
        }}
      />

      {/* Web line decoration */}
      <svg className={styles.webCornerTL} viewBox="0 0 200 200">
        <line x1="0" y1="0" x2="180" y2="160" stroke="var(--accent)" strokeWidth="1.5" opacity="0.2" />
        <line x1="0" y1="0" x2="140" y2="80" stroke="var(--accent)" strokeWidth="1" opacity="0.12" />
        <line x1="0" y1="0" x2="80" y2="170" stroke="var(--accent)" strokeWidth="1" opacity="0.1" />
        {[60, 110, 155].map((r) => (
          <ellipse key={r} cx="0" cy="0" rx={r * 0.65} ry={r * 0.4} fill="none" stroke="var(--accent)" strokeWidth="0.8" opacity="0.08" transform="rotate(-40)" />
        ))}
      </svg>

      <div className={styles.content}>
        {/* LEFT COLUMN */}
        <motion.div
          className={styles.leftCol}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          {/* Spider emblem */}
          <motion.div
            className={styles.emblem}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.15, type: 'spring' }}
          >
            <span>🕷️</span>
          </motion.div>

          <motion.p
            className={styles.greeting}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Your friendly neighborhood
          </motion.p>

          <h1 className={styles.name}>
            <motion.span
              className={styles.firstName}
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
            >
              DEBASISH
            </motion.span>
            <motion.span
              className={styles.lastName}
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.55, duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
            >
              MOHANTA
            </motion.span>
          </h1>

          {/* Rotating tagline */}
          <div className={styles.tagWrap}>
            <span className={styles.tagQuote}>&ldquo;</span>
            <motion.span
              key={idx}
              className={styles.tag}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
            >
              {TAGLINES[idx]}
            </motion.span>
            <span className={styles.tagQuote}>&rdquo;</span>
          </div>

          <motion.p
            className={styles.role}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
          >
            {personal.title}
          </motion.p>

          <motion.p
            className={styles.bio}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75 }}
          >
            {personal.profileSummary}
          </motion.p>

          <motion.div
            className={styles.ctas}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            <a href="/assets/Debasish_Mohanta_Final.pdf" download className={styles.btnRed}>
              <FiDownload size={18} /> Download CV
            </a>
            <button
              className={styles.btnBlue}
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <FiMail size={18} /> Send a Signal
            </button>
          </motion.div>

          <motion.div
            className={styles.social}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.05 }}
          >
            <a href="https://github.com/DebasishMohanta10" target="_blank" rel="noopener noreferrer">GitHub</a>
            <span className={styles.socialDot} />
            <a href="https://linkedin.com/in/debasishmohanta" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <span className={styles.socialDot} />
            <a href={`mailto:${personal.email}`}>Email</a>
          </motion.div>
        </motion.div>

        {/* RIGHT COLUMN — CV snapshot with enhanced effects */}
        <motion.div
          className={styles.rightCol}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.33, 1, 0.68, 1] }}
        >
          <div className={styles.imageContainer}>
            {/* ---- SPIDER-MAN THROWING WEB (background behind image) ---- */}
            <div className={styles.spideyScene}>
              {/* Spider-Man figure */}
              <svg className={styles.spideyFigure} viewBox="0 0 120 200" fill="none">
                {/* Web rope being thrown */}
                <motion.path
                  d="M60 30 Q 80 50 100 40 Q 130 30 170 20"
                  stroke="var(--accent)"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.7 }}
                  transition={{ duration: 1.2, delay: 1, ease: 'easeOut' }}
                />
                <motion.path
                  d="M60 30 Q 95 55 120 70 Q 150 90 190 85"
                  stroke="var(--accent)"
                  strokeWidth="1.5"
                  fill="none"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.5 }}
                  transition={{ duration: 1.2, delay: 1.3, ease: 'easeOut' }}
                />
                <motion.path
                  d="M60 30 Q 70 65 90 90 Q 110 120 160 130"
                  stroke="var(--accent)"
                  strokeWidth="1.2"
                  fill="none"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.4 }}
                  transition={{ duration: 1.2, delay: 1.6, ease: 'easeOut' }}
                />
                {/* Head */}
                <ellipse cx="60" cy="22" rx="14" ry="16" fill="var(--accent)" opacity="0.8" />
                {/* Eyes */}
                <ellipse cx="52" cy="18" rx="5" ry="7" fill="var(--bg-primary)" transform="rotate(-10 52 18)" />
                <ellipse cx="68" cy="18" rx="5" ry="7" fill="var(--bg-primary)" transform="rotate(10 68 18)" />
                {/* Body */}
                <rect x="46" y="38" width="28" height="40" rx="10" fill="var(--accent)" opacity="0.8" />
                {/* Spider emblem on chest */}
                <circle cx="60" cy="55" r="5" fill="var(--bg-primary)" opacity="0.3" />
                {/* Arms */}
                <motion.path
                  d="M46 45 L26 55 L18 45"
                  stroke="var(--accent)" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.8"
                  animate={{ rotate: [0, -5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  style={{ transformOrigin: '46px 45px' }}
                />
                <motion.path
                  d="M74 45 L94 40 L106 30"
                  stroke="var(--accent)" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.8"
                />
                {/* Legs */}
                <path d="M50 78 L35 100 L30 110" stroke="var(--accent)" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.8" />
                <path d="M55 78 L45 105 L42 115" stroke="var(--accent)" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.75" />
                <path d="M65 78 L75 105 L78 115" stroke="var(--accent)" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.75" />
                <path d="M70 78 L85 100 L90 110" stroke="var(--accent)" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.8" />
              </svg>

              {/* Web net spreading across the image area */}
              <svg className={styles.webNet} viewBox="0 0 300 400" preserveAspectRatio="none">
                {/* Horizontal web lines */}
                {[60, 120, 180, 240, 300, 360].map((y, i) => (
                  <motion.line
                    key={`h-${i}`}
                    x1="0" y1={y} x2="300" y2={y}
                    stroke="var(--accent)" strokeWidth="0.6"
                    opacity="0.12"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1, delay: 1.5 + i * 0.1 }}
                  />
                ))}
                {/* Vertical web lines */}
                {[40, 90, 140, 190, 240, 290].map((x, i) => (
                  <motion.line
                    key={`v-${i}`}
                    x1={x} y1="0" x2={x} y2="400"
                    stroke="var(--accent)" strokeWidth="0.6"
                    opacity="0.12"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.8, delay: 1.8 + i * 0.08 }}
                  />
                ))}
                {/* Diagonal web lines */}
                {[
                  [0, 0, 300, 400], [0, 80, 300, 400], [0, 160, 300, 400],
                  [0, 240, 300, 400], [0, 320, 300, 400],
                  [0, 400, 300, 0], [0, 320, 300, 0], [0, 240, 300, 0],
                ].map((coords, i) => (
                  <motion.line
                    key={`d-${i}`}
                    x1={coords[0]} y1={coords[1]} x2={coords[2]} y2={coords[3]}
                    stroke="var(--accent)" strokeWidth="0.5"
                    opacity="0.08"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.7, delay: 2 + i * 0.06 }}
                  />
                ))}
              </svg>
            </div>

            {/* Subtle red glow behind image */}
            <div className={styles.imageGlow} />

            {/* Main image frame */}
            <div className={styles.imageFrame}>
              <div className={styles.shine} />
              <div className={styles.scanLines} />
              <div className={styles.topReflection} />
              <img src="/assets/debasish-cv.png" alt="Debasish Mohanta CV" className={styles.image} />
              <div className={styles.bottomFade} />
              <div className={styles.frameBorder} />
            </div>

            {/* ---- CLEAN FLOATING ELEMENTS ---- */}

            {/* Orbit ring 1 — subtle rotating dots */}
            <div className={styles.orbitRing}>
              <motion.span
                className={styles.orbitDot}
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              />
            </div>

            {/* Stat chip — top right */}
            <motion.div
              className={styles.chip1}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3 }}
            >
              <span className={styles.chipIcon}>📊</span>
              <span>10+ Dashboards</span>
            </motion.div>

            {/* Stat chip — bottom left */}
            <motion.div
              className={styles.chip2}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
            >
              <span className={styles.chipIcon}>⚡</span>
              <span>5+ Projects</span>
            </motion.div>

            {/* Floating badge — centered below */}
            <motion.div
              className={styles.floatingBadge}
              animate={{ y: [-3, 3, -3] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className={styles.badgeDot} />
              Available for work
            </motion.div>

            {/* Subtle sparkles — just 3 */}
            <motion.span className={styles.sparkle1} animate={{ opacity: [0, 1, 0], scale: [0.6, 1.3, 0.6] }} transition={{ duration: 2, repeat: Infinity }} />
            <motion.span className={styles.sparkle2} animate={{ opacity: [0, 1, 0], scale: [0.6, 1.3, 0.6] }} transition={{ duration: 2.2, repeat: Infinity, delay: 0.7 }} />
            <motion.span className={styles.sparkle3} animate={{ opacity: [0, 1, 0], scale: [0.6, 1.3, 0.6] }} transition={{ duration: 1.8, repeat: Infinity, delay: 1.4 }} />
          </div>
        </motion.div>
      </div>

      {/* Scroll */}
      <motion.div
        className={styles.scroll}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
      >
        <span>Swing down</span>
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <FiArrowDown size={14} />
        </motion.span>
      </motion.div>
    </section>
  );
}
