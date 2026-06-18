import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSend, FiMail, FiPhone, FiMapPin, FiCheck } from 'react-icons/fi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiCoursera } from 'react-icons/si';
import { personal } from '../../data/resume';
import styles from './Contact.module.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <section id="contact" className="section">
      <div className={styles.sectionInner}>

        <motion.div
          className={styles.titleStrip}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <span className={styles.titleLabel}>CONNECT</span>
            <h2 className={styles.titleMain}>
              <span className={styles.titleBig}>SEND A SIGNAL</span>
            </h2>
          </div>
          <p className={styles.titleSub}>Got a mission? Let&rsquo;s talk.</p>
        </motion.div>

        <div className={styles.grid}>
          {/* Info */}
          <motion.div
            className={styles.info}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <div className={styles.infoRow}><FiMail size={18} /><a href={`mailto:${personal.email}`}>{personal.email}</a></div>
            <div className={styles.infoRow}><FiPhone size={18} /><span>{personal.phone}</span></div>
            <div className={styles.infoRow}><FiMapPin size={18} /><span>{personal.location}</span></div>

            <div className={styles.socialRow}>
              <a href="https://github.com/DebasishMohanta10" target="_blank" rel="noopener noreferrer"><FaGithub size={18} /> GitHub</a>
              <a href="https://linkedin.com/in/debasishmohanta" target="_blank" rel="noopener noreferrer"><FaLinkedin size={18} /> LinkedIn</a>
              <a href="https://www.coursera.org/user/ff1bf6ce87edaa67538bedb7d926cc10" target="_blank" rel="noopener noreferrer"><SiCoursera size={18} /> Coursera</a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            className={styles.form}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.15 }}
          >
            <div className={styles.formWeb} />
            <div className={styles.field}>
              <input type="text" name="name" value={form.name} onChange={handleChange} required placeholder="Your name" />
            </div>
            <div className={styles.field}>
              <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="Your email" />
            </div>
            <div className={styles.field}>
              <textarea name="message" rows={3} value={form.message} onChange={handleChange} required placeholder="What's the mission?" />
            </div>
            <motion.button type="submit" className={styles.submit} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
              {sent ? <><FiCheck size={16} /> Signal sent!</> : <><FiSend size={14} /> Fire the signal</>}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
