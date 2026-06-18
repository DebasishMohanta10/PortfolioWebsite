import { motion } from 'framer-motion';
import styles from './Skills.module.css';

export default function SkillCard({ title, Icon, skills, delay = 0 }) {
  return (
    <motion.div
      className={styles.card}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -4 }}
    >
      <div className={styles.cardIcon}>
        <Icon />
      </div>
      <h3 className={styles.cardTitle}>{title}</h3>
      <div className={styles.tags}>
        {skills.map((skill, i) => (
          <motion.span
            key={skill}
            className={styles.tag}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.2, delay: delay + i * 0.04 }}
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}
