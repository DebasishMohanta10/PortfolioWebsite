import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiMapPin, FiMail, FiPhone, FiArrowRight, FiStar, FiZap } from 'react-icons/fi';
import { useCountUp } from '../../hooks/useCountUp';
import { personal } from '../../data/resume';
import styles from './About.module.css';

function StatItem({ value, suffix, label, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const count = useCountUp(value, 1800, inView);

  return (
    <motion.div
      ref={ref}
      className={styles.statItem}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.4 }}
    >
      <span className={styles.statNum}>{count}{suffix}</span>
      <span className={styles.statLbl}>{label}</span>
    </motion.div>
  );
}

const abilities = [
  { emoji: '🕸️', title: 'Web of Data', text: 'I unify scattered data sources into crystal-clear dashboards and APIs that drive real decisions.' },
  { emoji: '🕷️', title: 'Spider-Sense', text: 'I anticipate edge cases before they become failures. Proactive by design, defensive by nature.' },
  { emoji: '⚡', title: 'Lightning Agility', text: 'Django to GenAI, Celery to LlamaIndex. What I don\'t know today, I ship tomorrow.' },
];

export default function About() {
  return (
    <section id="about" className="section section--alt">
      <div className={styles.sectionInner}>

        {/* Title */}
        <motion.div
          className={styles.titleStrip}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <span className={styles.titleLabel}>ISSUE #1</span>
            <h2 className={styles.titleMain}>
              <span className={styles.titleSmall}>THE</span>
              <span className={styles.titleBig}>ORIGIN</span>
              <span className={styles.titleSmall}>STORY</span>
            </h2>
          </div>
        </motion.div>

        {/* Main layout: 2 columns */}
        <div className={styles.grid}>
          {/* LEFT — character + narrative compact */}
          <motion.div
            className={styles.leftCol}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className={styles.characterRow}>
              <div className={styles.avatarWrap}>
                <img src="/assets/debasish.jpg" alt={personal.name} />
              </div>
              <div>
                <span className={styles.charName}>{personal.name}</span>
                <span className={styles.charRole}>{personal.title}</span>
              </div>
            </div>

            <p className={styles.narrative}>
              I started in <strong>data & backend engineering</strong> at LPU, then joined <strong>Stride Fintree</strong> — a fintech startup where I discovered my <span className={styles.hl}>superpower</span>: transforming raw financial data into dashboards and APIs that <strong>solve real business problems</strong>. What began as SQL evolved into production REST APIs, Celery pipelines, and AI-powered document intelligence with Gemini & LlamaIndex.
            </p>

            <div className={styles.contactRow}>
              <span><FiMail size={13} /> {personal.email}</span>
              <span><FiPhone size={13} /> {personal.phone}</span>
              <span><FiMapPin size={13} /> {personal.location}</span>
            </div>
          </motion.div>

          {/* RIGHT — abilities + stats */}
          <div className={styles.rightCol}>
            <div className={styles.abilitiesCompact}>
              {abilities.map((a, i) => (
                <motion.div
                  key={a.title}
                  className={styles.abilityItem}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.1, duration: 0.4 }}
                  whileHover={{ x: 4, borderColor: 'var(--accent)' }}
                >
                  <span className={styles.abilityEmoji}>{a.emoji}</span>
                  <div>
                    <h3 className={styles.abilityTitle}>{a.title}</h3>
                    <p className={styles.abilityText}>{a.text}</p>
                  </div>
                  <FiArrowRight size={14} className={styles.abilityArrow} />
                </motion.div>
              ))}
            </div>

            <div className={styles.statsRow}>
              {personal.stats.map((s, i) => (
                <StatItem key={s.label} {...s} delay={0.25 + i * 0.06} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
