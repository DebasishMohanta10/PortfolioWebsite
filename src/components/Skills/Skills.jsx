import { motion } from 'framer-motion';
import { FaChartBar, FaServer, FaBrain, FaCode, FaDatabase, FaTools, FaNetworkWired } from 'react-icons/fa';
import { skillCategories, networking } from '../../data/resume';
import styles from './Skills.module.css';

const iconMap = { FaChartBar, FaServer, FaBrain, FaCode, FaDatabase, FaTools };
const allTechs = skillCategories.flatMap((c) => c.skills);

export default function Skills() {
  return (
    <section id="skills" className="section section--alt">
      <div className={styles.sectionInner}>

        <motion.div
          className={styles.titleStrip}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <span className={styles.titleLabel}>ABILITIES</span>
            <h2 className={styles.titleMain}>
              <span className={styles.titleSmall}>POWERS &</span>
              <span className={styles.titleBig}>TOOLS</span>
            </h2>
          </div>
        </motion.div>

        {/* Marquee */}
        <div className={styles.marqueeWrap}>
          <div className={styles.marquee}>
            {[...allTechs, ...allTechs].map((t, i) => (
              <span key={i} className={styles.pill}>{t}</span>
            ))}
          </div>
        </div>

        {/* Skills grid - now 7 items in 4+3 layout */}
        <div className={styles.grid}>
          {skillCategories.map((cat, i) => {
            const Icon = iconMap[cat.icon];
            return (
              <motion.div
                key={cat.title}
                className={styles.card}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.35 }}
                whileHover={{ y: -2, borderColor: 'var(--accent)' }}
              >
                <div className={styles.cardHead}>
                  <Icon size={16} className={styles.cardIcon} />
                  <h3 className={styles.cardTitle}>{cat.title}</h3>
                </div>
                <div className={styles.tags}>
                  {cat.skills.map((s) => <span key={s} className={styles.tag}>{s}</span>)}
                </div>
              </motion.div>
            );
          })}
          {/* Networking */}
          <motion.div
            className={styles.card}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.35 }}
            whileHover={{ y: -2, borderColor: 'var(--accent)' }}
          >
            <div className={styles.cardHead}>
              <FaNetworkWired size={16} className={styles.cardIcon} />
              <h3 className={styles.cardTitle}>Networking</h3>
            </div>
            <div className={styles.tags}>
              {networking.map((s) => <span key={s} className={styles.tag}>{s}</span>)}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
