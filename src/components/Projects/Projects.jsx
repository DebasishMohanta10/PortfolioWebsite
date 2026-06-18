import { motion } from 'framer-motion';
import { FiFolder, FiStar, FiZap } from 'react-icons/fi';
import { projects } from '../../data/resume';
import styles from './Projects.module.css';

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className={styles.sectionInner}>

        <motion.div
          className={styles.titleStrip}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <span className={styles.titleLabel}>MISSIONS</span>
            <h2 className={styles.titleMain}>
              <span className={styles.titleBig}>PROJECTS</span>
            </h2>
          </div>
          <p className={styles.subtitle}>🕸️ Every mission solved a real business problem.</p>
        </motion.div>

        <div className={styles.grid}>
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              className={styles.card}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              whileHover={{ y: -4, borderColor: 'var(--accent)' }}
            >
              <div className={styles.webTop} />
              <div className={styles.cardHead}>
                <div className={styles.folderIcon}><FiFolder size={18} /></div>
                <span className={styles.badge}><FiZap size={10} /> MISSION #{i + 1}</span>
              </div>
              <h3 className={styles.title}>{p.title}</h3>
              <div className={styles.techRow}>
                {p.tech.map((t) => <span key={t} className={styles.tech}>{t}</span>)}
              </div>
              <ul className={styles.bullets}>
                {p.bullets.map((b, j) => (
                  <li key={j}><FiStar size={10} className={styles.star} />{b}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
