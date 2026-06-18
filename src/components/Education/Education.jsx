import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiCalendar, FiAward, FiBookOpen, FiTarget, FiTrendingUp, FiExternalLink } from 'react-icons/fi';
import { education, resumeCertifications } from '../../data/resume';
import { allCoursera } from '../../data/coursera';
import styles from './Education.module.css';

const allCerts = [...resumeCertifications, ...allCoursera];

const currentLearning = [
  { name: 'AWS Generative AI Certification', issuer: 'Amazon Web Services', status: 'In Progress — Expected Q3 2026', icon: '☁️' },
  { name: 'Advanced System Design', issuer: 'Self-Directed', status: 'Continuous learning', icon: '🏗️' },
  { name: 'Large Language Models & RAG', issuer: 'DeepLearning.AI / OpenAI', status: 'Exploring & building', icon: '🧠' },
];

export default function Education() {
  const [showAllCerts, setShowAllCerts] = useState(false);
  const visibleCerts = showAllCerts ? allCerts : allCerts.slice(0, 10);

  return (
    <section id="education" className="section section--alt">
      <div className={styles.sectionInner}>

        <motion.div
          className={styles.titleStrip}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <span className={styles.titleLabel}>TRAINING GROUNDS</span>
            <h2 className={styles.titleMain}>
              <span className={styles.titleBig}>EDUCATION & LEARNING</span>
            </h2>
          </div>
        </motion.div>

        {/* ---- ROW 1: Education Cards (3 columns) ---- */}
        <div className={styles.eduGrid}>
          {education.map((e, i) => (
            <motion.div
              key={i}
              className={styles.eduCard}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              whileHover={{ y: -3, borderColor: 'var(--accent)' }}
            >
              <div className={styles.eduIcon}>
                <FiBookOpen size={20} />
              </div>
              <div className={styles.eduContent}>
                <span className={styles.eduDate}><FiCalendar size={11} /> {e.duration}</span>
                <h3 className={styles.eduDegree}>{e.degree}</h3>
                <p className={styles.eduSchool}>{e.institution}</p>
                <span className={styles.eduLoc}>{e.location}</span>
              </div>
              {/* Decorative web line */}
              <div className={styles.eduAccent} />
            </motion.div>
          ))}
        </div>

        {/* ---- ROW 2: Certificates + Current Learning (2 columns) ---- */}
        <div className={styles.bottomGrid}>
          {/* Certificates */}
          <motion.div
            className={styles.certCol}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className={styles.colTitle}>
              <FiAward size={16} /> Certificates & Courses
              <span className={styles.count}>({allCerts.length})</span>
            </h3>
            <div className={styles.certList}>
              {visibleCerts.map((c, i) => (
                <motion.div
                  key={i}
                  className={styles.certItem}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.02 }}
                  whileHover={{ borderColor: 'var(--accent)', x: 4 }}
                >
                  <div className={styles.certDot} />
                  <div>
                    <span className={styles.certName}>{c.name}</span>
                    <span className={styles.certMeta}>{c.issuer}{c.date ? ` · ${c.date}` : ''}</span>
                  </div>
                </motion.div>
              ))}
            </div>
            {allCerts.length > 10 && (
              <motion.button
                className={styles.showMore}
                onClick={() => setShowAllCerts(!showAllCerts)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                <FiExternalLink size={13} />
                {showAllCerts ? 'Show less' : `Show all ${allCerts.length} certificates`}
              </motion.button>
            )}
          </motion.div>

          {/* Currently Learning + Extra */}
          <motion.div
            className={styles.rightCol}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
          >
            {/* Currently Pursuing */}
            <h3 className={styles.colTitle}>
              <FiTarget size={16} /> On The Horizon
            </h3>
            <div className={styles.learningList}>
              {currentLearning.map((l, i) => (
                <motion.div
                  key={i}
                  className={styles.learningCard}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -2, borderColor: 'var(--accent)' }}
                >
                  <span className={styles.learningIcon}>{l.icon}</span>
                  <div>
                    <h4 className={styles.learningName}>{l.name}</h4>
                    <span className={styles.learningMeta}>{l.issuer}</span>
                    <span className={styles.learningStatus}>
                      <FiTrendingUp size={11} /> {l.status}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
