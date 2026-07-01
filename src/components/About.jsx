import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          Organized work. Clean code.
        </motion.h2>
        <motion.div 
          className="glass-card" 
          style={{ maxWidth: '800px', margin: '0 auto' }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 50 }}
        >
          <p style={{ marginBottom: '1.5rem', fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
            I'm a <strong style={{color: 'var(--text-primary)'}}>Bachelor of Science in Information Technology</strong> graduate from <em style={{color: 'var(--text-primary)'}}>Bestlink College of the Philippines</em> with hands-on experience in data entry, office administration, records digitization, and web development.
          </p>
          <p style={{ marginBottom: '1.5rem', fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
            During my internship at the <strong style={{color: 'var(--text-primary)'}}>Department of Education (DepEd)</strong>, I managed employee leave records, performed accurate data encoding, digitized manual records into spreadsheets, developed a Leave Card Management System with Laravel, and maintained MySQL databases.
          </p>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
            I enjoy learning new technologies and helping businesses become more organized, efficient, and ready to grow. Seeking a Virtual Assistant role focused on data entry, admin support, and web research tasks.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
