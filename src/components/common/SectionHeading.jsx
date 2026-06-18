import { motion } from 'framer-motion';
import styles from './Common.module.css';

export default function SectionHeading({ label, title }) {
  return (
    <motion.div
      className={styles.heading}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
    >
      <span className={styles.label}>{label}</span>
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.webDecor}>
        <span className={styles.webDot} />
        <span className={styles.webLine} />
        <span className={styles.webDot} />
        <span className={styles.webLine} />
        <span className={styles.webDot} />
      </div>
    </motion.div>
  );
}
