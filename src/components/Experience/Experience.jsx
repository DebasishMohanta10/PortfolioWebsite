import { motion } from 'framer-motion';
import { FiBriefcase, FiCalendar, FiMapPin, FiTrendingUp, FiZap, FiStar, FiClock } from 'react-icons/fi';
import { experience } from '../../data/resume';
import styles from './Experience.module.css';

const phases = [
  { number: '01', title: 'Dashboards & Reporting', icon: '📊', color: 'var(--accent)', points: ['10+ SQL-based Metabase dashboards for real-time financial reporting.', 'End-to-end data pipeline engineering for GST & financial summaries.'] },
  { number: '02', title: 'API Engineering', icon: '🔧', color: 'var(--accent-blue)', points: ['REST APIs with Django & DRF for GST data, financial parsing, web summaries.', 'Automated corporate data retrieval validating PAN, CIN, GSTIN inputs.'] },
  { number: '03', title: 'AI & Document Intelligence', icon: '🤖', color: 'var(--accent)', points: ['Financial Statement Reader using Google Gemini API for document classification.', 'LlamaIndex semantic search over uploaded financial documents.'] },
  { number: '04', title: 'Async & Scale', icon: '⚡', color: 'var(--accent-blue)', points: ['Celery async pipelines for large financial datasets without blocking APIs.', 'Stock Statement Reader parsing inventory & surfacing analytics via API.'] },
];

const highlights = [
  { icon: FiClock, value: 'Real-time', label: 'Reporting' },
  { icon: FiTrendingUp, value: '10+', label: 'Dashboards' },
  { icon: FiZap, value: '5+', label: 'APIs Deployed' },
  { icon: FiStar, value: '2023', label: 'Since' },
];

export default function Experience() {
  return (
    <section id="experience" className="section">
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
            <span className={styles.titleLabel}>CURRENT ARC</span>
            <h2 className={styles.titleMain}>
              <span className={styles.titleSmall}>THE</span>
              <span className={styles.titleBig}>JOURNEY</span>
            </h2>
          </div>
          <div className={styles.titleMeta}>
            <span className={styles.metaCompany}><FiBriefcase /> {experience[0].company}</span>
            <span className={styles.metaInfo}><FiCalendar /> {experience[0].duration} · <FiMapPin /> {experience[0].location}</span>
          </div>
        </motion.div>

        {/* Content: highlights + phases in 2 columns */}
        <div className={styles.grid}>
          {/* LEFT: highlights + banner */}
          <motion.div
            className={styles.left}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <div className={styles.highlightRow}>
              {highlights.map((h, i) => (
                <div key={i} className={styles.highlightItem}>
                  <h.icon size={18} />
                  <div>
                    <span className={styles.hlVal}>{h.value}</span>
                    <span className={styles.hlLbl}>{h.label}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.banner}>
              <span>🕷️</span>
              <p><strong>Every feature shipped.</strong> From analyst to full-stack data engineer — the mission continues.</p>
            </div>
          </motion.div>

          {/* RIGHT: phase cards */}
          <div className={styles.right}>
            <div className={styles.phasesGrid}>
              {phases.map((p, i) => (
                <motion.div
                  key={p.number}
                  className={styles.phaseCard}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.08, duration: 0.4 }}
                  whileHover={{ borderColor: p.color }}
                  style={{ '--pc': p.color }}
                >
                  <div className={styles.phaseHead}>
                    <span className={styles.phaseNum}>{p.number}</span>
                    <span className={styles.phaseEmoji}>{p.icon}</span>
                    <h3 className={styles.phaseTitle}>{p.title}</h3>
                  </div>
                  <ul className={styles.phasePoints}>
                    {p.points.map((pt, j) => (
                      <li key={j}>{pt}</li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
